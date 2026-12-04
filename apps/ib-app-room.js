/ * IB 桌面 APP · 房间 (Room) v1.0.0 —— 像素风格私密房间。
   走 IBApps SDK 2 注册（与观影室同一套 apps/catalog + 挂载机制）。
   游戏本体由 index.html 底座经 game/loader.js 自举 game_module.js，
   往 document.body 挂浮动 #game-panel / #game-mini，只暴露 window.G。
   本挂载脚本不重画界面，只做「唤起游戏浮窗」：wall 铺壁纸、headless 去默认顶栏，
   等 #game-mini 出现后点它触发内部 openGamePanel；关闭时收起浮窗、还原小窗。 *
(function(){
  if(!window.IBApps)return;
  var host=null,ctx=null,opened=false;

  function whenMiniReady(cb){
    if(document.getElementById('game-mini'))return cb();
    var n=0,t=setInterval(function(){
      n++;
      if(document.getElementById('game-mini')){clearInterval(t);return cb()}
      if(n>40){clearInterval(t);cb()}/* 等 20s 兜底 *
    },500);
  }
  function openPanel(){
    var m=document.getElementById('game-mini');
    if(m){try{m.click()}catch(e){}}
  }
  function mount(h,c){
    host=h;ctx=c;opened=true;
    try{
      host.style.padding='0';host.style.overflow='hidden';host.style.background='transparent';
      /* IBApps 面板根 .ib-ov2 z-index:4600 盖住游戏浮窗(z92)，必须把整个面板背景打透 */
      var ov=h.closest('.ib-ov2');
      if(ov){ov.style.background='transparent';ov.style.backgroundColor='transparent';ov.style.backdropFilter='none';ov.style.webkitBackdropFilter='none'}
    }catch(e){}
    whenMiniReady(function(){if(opened)openPanel()});
  }
  function unmount(){
    opened=false;
    try{
      var p=document.getElementById('game-panel');if(p)p.classList.remove('show');
      var m=document.getElementById('game-mini');if(m)m.style.display='';
    }catch(e){}
    host=null;ctx=null;
  }
  IBApps.register({
    id:'room',name:'房间',version:'1.0.0',sdk:2,wall:true,headless:true,
    icon:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    mount:mount,
    unmount:unmount
  });
})();