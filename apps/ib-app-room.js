/* IB 桌面 APP · 房间 (Room) v1.0.0 —— 像素风格私密房间。
   走 IBApps SDK 2 注册（与观影室同一套 apps/catalog + 挂载机制）。
   游戏本体由 index.html 底座经 game/loader.js 自举 game_module.js，
   往 document.body 挂浮动 #game-panel / #game-mini，只暴露 window.G。
   本挂载脚本不重画界面，只做「唤起游戏浮窗」：wall 铺壁纸、headless 去默认顶栏，
   等 #game-mini 出现后点它触发内部 openGamePanel；关闭时收起浮窗、还原小窗。 */
(function(){
  if(!window.IBApps)return;
  var host=null,ctx=null,opened=false;

  function whenMiniReady(cb){
    if(document.getElementById('game-mini'))return cb();
    var n=0,t=setInterval(function(){
      n++;
      if(document.getElementById('game-mini')){clearInterval(t);return cb()}
      if(n>40){clearInterval(t);cb()}/* 等 20s 兜底 */
    },500);
  }
  function openPanel(){
    var m=document.getElementById('game-mini');
    if(m){try{m.click()}catch(e){}}
  }
  var zstyle=null;
  function liftGameZ(){
    /* IBApps 面板 .ib-ov2 z-index:4600（壁纸是 ::before/::after 伪元素铺的），
       游戏浮窗默认 z92 被整个盖住 → 这里把游戏元素提到 4700，盖过面板 */
    if(zstyle)return;
    zstyle=document.createElement('style');zstyle.id='ibap-room-zfix';
    zstyle.textContent='#game-panel,#game-pet-window,#game-mini{z-index:4700!important}'+
      '.ibap-wall::before,.ibap-wall::after{display:none}'+
      /* 移动端降载：关掉烧 GPU 的特效层和模糊，只留角色+背景 */
      '.ibap-ov{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}'+
      '#game-panel,#game-pet-window,#game-mini{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}'+
      '#game-lights-canvas,#game-panel .game-lights,#game-panel .game-lights-overlay,#game-panel .game-cold-filter,#game-panel .game-vignette{display:none!important}'+
      '#game-panel .light-candle,#game-panel .light-mote,#game-panel .dust-particle,#game-panel .light-crystal{display:none!important}'+
      '#game-panel .game-char,#game-panel .game-char-lie,#game-panel .game-viewport{mix-blend-mode:normal!important}';
    (document.head||document.documentElement).appendChild(zstyle);
  }
  function dropGameZ(){
    try{if(zstyle)zstyle.remove()}catch(e){}zstyle=null;
  }
  function mount(h,c){
    host=h;ctx=c;opened=true;
    try{
      host.style.padding='0';host.style.overflow='hidden';host.style.background='transparent';
      var ov=h.closest('.ib-ov2');
      if(ov){ov.style.background='transparent';ov.style.backgroundColor='transparent'}
      liftGameZ();
    }catch(e){}
    whenMiniReady(function(){if(opened)openPanel()});
  }
  function unmount(){
    opened=false;
    try{
      var p=document.getElementById('game-panel');if(p)p.classList.remove('show');
      var m=document.getElementById('game-mini');if(m)m.style.display='';
    }catch(e){}
    dropGameZ();
    host=null;ctx=null;
  }
  IBApps.register({
    id:'room',name:'房间',version:'1.0.0',sdk:2,wall:true,headless:true,
    icon:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    mount:mount,
    unmount:unmount
  });
})();