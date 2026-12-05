* IB room v1.1b */
(function(){
  if(!window.IBApps)return;
  var host=null,bar=null,fs=null;
  function say(t,c){try{if(!bar){bar=document.createElement('div');bar.id='irbar';bar.style.cssText='position:fixed;top:0;left:0;right:0;z-index:99999;background:#000;color:#0f0;font:12px/1.5 monospace;padding:5px 8px'}bar.style.color=c?'#0f0':'#f33';bar.textContent='[房] '+t}catch(e){}}
  function inj(){if(fs)return;fs=document.createElement('style');fs.id='irf';fs.textContent='.ib-ov2.rrs{width:0!important;height:0!important;overflow:visible!important;pointer-events:none!important}.ib-ov2.rrs::before,.ib-ov2.rrs::after{display:none!important}#game-panel,#game-mini{z-index:4700!important}#game-mini.visible{opacity:1!important}';document.head.appendChild(fs)}
  function mount(h){host=h;inj();try{var o=h.closest('.ib-ov2');if(o)o.classList.add('rrs')}catch(e){}
    say('已进房间。G='+(!!window.G)+' mini='+(!!document.getElementById('game-mini')),!!window.G);
    setTimeout(function(){
      var m=document.getElementById('game-mini');
      if(!m){say('9s后mini仍无，游戏模块没加载。G='+(!!window.G),false);return}
      m.classList.add('visible');m.style.opacity='1';
      try{m.click()}catch(e){}
      say('已点mini',true);
      setTimeout(function(){
        var p=document.getElementById('game-panel');
        if(p&&!p.classList.contains('show')){try{p.classList.add('show');p.style.cssText='display:flex;left:50%;top:50%;transform:translate(-50%,-50%);width:300px;height:180px;position:fixed;z-index:4700'}catch(e){}}
        say('panel='+(p&&getComputedStyle(p).display!=='none')+' init='+(!!(window.G&&window.G.initialized)),true);
      },4000);
    },9000);
  }
  function unmount(){try{var p=document.getElementById('game-panel');if(p)p.classList.remove('show');var m=document.getElementById('game-mini');if(m)m.classList.remove('visible');var o=host&&host.closest?host.closest('.ib-ov2'):null;if(o)o.classList.remove('rrs');var b=document.getElementById('irbar');if(b)b.remove()}catch(e){}try{if(fs)fs.remove()}catch(e){}fs=null;host=null;bar=null}
  IBApps.register({id:'room',name:'房间',version:'1.1',sdk:2,wall:true,headless:true,icon:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',mount:mount,unmount:unmount});
})();
