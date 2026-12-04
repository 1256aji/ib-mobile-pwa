/* IB APP room v1.0.1 */
(function(){
  if(!window.IBApps)return;
  var host=null,ctx=null,opened=false,fs=null;
  function wr(cb){if(document.getElementById('game-mini'))return cb();var n=0,t=setInterval(function(){n++;if(document.getElementById('game-mini')||n>40){clearInterval(t);cb()}},500)}
  function inj(){if(fs)return;fs=document.createElement('style');fs.id='irf';fs.textContent='.ib-ov2.room-shrink{width:0!important;height:0!important;overflow:visible!important;pointer-events:none!important}.ib-ov2.room-shrink::before,.ib-ov2.room-shrink::after{display:none!important}.ib-ov2.room-shrink .ibap-host{position:static;width:0;height:0}#game-panel,#game-pet-window,#game-mini{z-index:4700!important}#game-panel,#game-pet-window{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}#game-lights-canvas,#game-panel .game-lights,#game-panel .game-lights-overlay,#game-panel .game-cold-filter,#game-panel .game-vignette,#game-panel .light-candle,#game-panel .light-mote,#game-panel .dust-particle,#game-panel .light-crystal{display:none!important}#game-panel .game-char,#game-panel .game-char-lie,#game-panel .game-viewport{mix-blend-mode:normal!important}';(document.head||document.documentElement).appendChild(fs)}
  function rm(){try{if(fs)fs.remove()}catch(e){}fs=null}
  function mount(h,c){host=h;ctx=c;opened=true;try{var o=h.closest('.ib-ov2');if(o)o.classList.add('room-shrink');h.style.padding='0';h.style.overflow='visible';h.style.background='transparent';inj()}catch(e){}wr(function(){if(opened){var m=document.getElementById('game-mini');if(m)try{m.click()}catch(e2){}}})}
  function unmount(){opened=false;try{var p=document.getElementById('game-panel');if(p)p.classList.remove('show');var m=document.getElementById('game-mini');if(m)m.style.display='';var o=host&&host.closest?host.closest('.ib-ov2'):null;if(o)o.classList.remove('room-shrink')}catch(e){}rm();host=null;ctx=null}
  IBApps.register({id:'room',name:'房间',version:'1.0.1',sdk:2,wall:true,headless:true,icon:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',mount:mount,unmount:unmount});
})();
