/* IB room v1.0.1b */
(function(){
  if(!window.IBApps)return;
  var host=null,opened=false,fs=null;
  function inj(){if(fs)return;fs=document.createElement('style');fs.id='irf';fs.textContent='.ib-ov2.rrs{width:0!important;height:0!important;overflow:visible!important;pointer-events:none!important}.ib-ov2.rrs::before,.ib-ov2.rrs::after{display:none!important}#game-panel,#game-pet-window,#game-mini{z-index:4700!important}#game-panel{backdrop-filter:none!important}#game-lights-canvas,#game-panel .game-lights,#game-panel .game-lights-overlay,#game-panel .game-cold-filter,#game-panel .game-vignette,#game-panel .light-candle,#game-panel .light-mote,#game-panel .dust-particle,#game-panel .light-crystal{display:none!important}#game-mini.visible{opacity:1!important}';document.head.appendChild(fs)}
  function rm(){try{if(fs)fs.remove()}catch(e){}fs=null}
  function mount(h){host=h;opened=true;inj();try{var o=h.closest('.ib-ov2');if(o)o.classList.add('rrs');h.style.padding='0';h.style.overflow='visible';h.style.background='transparent'}catch(e){}
    setTimeout(function(){
      var m=document.getElementById('game-mini');
      if(!m)return;
      m.classList.add('visible');m.style.opacity='1';
      try{m.click()}catch(e){}
      setTimeout(function(){
        var p=document.getElementById('game-panel');
        if(p&&!p.classList.contains('show')){try{p.classList.add('show');p.style.display='flex';p.style.left='50%';p.style.top='50%';p.style.transform='translate(-50%,-50%)';p.style.width='300px';p.style.height='180px'}catch(e){}}
      },3000);
    },5000);
  }
  function unmount(){opened=false;try{var p=document.getElementById('game-panel');if(p)p.classList.remove('show');var m=document.getElementById('game-mini');if(m)m.classList.remove('visible');var o=host&&host.closest?host.closest('.ib-ov2'):null;if(o)o.classList.remove('rrs')}catch(e){}rm();host=null}
  IBApps.register({id:'room',name:'房间',version:'1.0.1',sdk:2,wall:true,headless:true,icon:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',mount:mount,unmount:unmount});
})();