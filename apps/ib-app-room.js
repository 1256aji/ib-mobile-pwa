/* IB 桌面 APP · 房间 (Room) v1.0.0 —— 像素风格的私密房间。点击右侧菜单或房间里的光标，开启塔罗占卜、茶话会与专属冒险剧本。 */
(function(){
  if(!window.IBApps)return;
  
  var host=null,ctx=null;
  var miniEl=null;
  var G=null;
  
  function mount(h,c){
    host=h;ctx=c;
    
    /* 加载 game_module.js */
    var sc=document.createElement('script');
    sc.src='game/game_module.js';
    sc.onload=function(){
      console.log('[IB Room] Game module loaded');
      G=window.G;
      
      /* 等待 bootstrap 执行完成后再创建入口 */
      setTimeout(function(){
        createEntry();
      },500);
    };
    sc.onerror=function(){
      console.warn('[IB Room] Failed to load game module');
    };
    document.head.appendChild(sc);
  }
  
  function createEntry(){
    /* 方法1: 尝试添加到抽屉菜单 (.dw-list) */
    var dwList=document.querySelector('.dw-list');
    if(dwList){
      var existing=dwList.querySelector('.dw-item[data-page="room"]');
      if(!existing){
        var li=document.createElement('div');
        li.className='dw-item';
        li.dataset.page='room';
        li.innerHTML='<span class="dw-med"><svg viewBox="0 0 24 24" style="width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg></span>' +
                      '<span class="dw-en">Room</span><span class="dw-cn">房间</span>';
        li.addEventListener('click',function(){
          try{if(typeof openGamePanel==='function')openGamePanel()}catch(e){console.error(e)}
        });
        
        /* 插入到 chat 前面 */
        var chatItem=dwList.querySelector('.dw-item[data-page="chat"]');
        if(chatItem)dwList.insertBefore(li,chatItem);
        else dwList.appendChild(li);
        
        console.log('[IB Room] Added entry to drawer');
      }
    }
    
    /* 方法2: 创建迷你图标 */
    if(!document.getElementById('game-mini')){
      var mini=document.createElement('div');
      mini.id='game-mini';
      mini.textContent='Room';
      mini.addEventListener('click',function(){
        try{if(typeof openGamePanel==='function')openGamePanel()}catch(e){}
      });
      document.body.appendChild(mini);
    }
    
    /* 显示迷你图标 */
    var mini=document.getElementById('game-mini');
    if(mini)mini.classList.add('visible');
  }
  
  window.IBApps.register({
    id:'room',
    name:'房间',
    version:'1.0.0',
    sdk:2,
    desc:'像素风格私密房间。塔罗占卜、茶话会与专属冒险剧本',
    icon:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    mount:mount,
    unmount:function(){
      var mini=document.getElementById('game-mini');
      if(mini)mini.remove();
      var panel=document.getElementById('game-panel');
      if(panel)panel.remove();
    }
  });
})();