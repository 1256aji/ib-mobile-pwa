(function(){
if(!window.IBApps)return;
var host=null,ov=null,fs=null,timer=null;
function show(m,c){
if(!ov){ov=document.createElement('div');ov.id='irov';ov.style.cssText='position:fixed;bottom:0;left:0;right:0;z-index:999999;background:rgba(0,0,0,.85);color:#ff0;font:14px/1.4 monospace;padding:5px 10px;text-align:center';document.body.appendChild(ov)}
ov.style.color=c||'#ff0';ov.textContent=m;
}
function inj(){
if(fs)return;
fs=document.createElement('style');fs.id='irf';
fs.textContent='\n'+
'.ib-ov2.rrs{width:0!important;height:0!important;overflow:visible!important;pointer-events:none!important}\n'+
'.ib-ov2.rrs::before,.ib-ov2.rrs::after{display:none!important}\n'+
'#page-game.active{position:fixed!important;top:70px!important;left:0!important;right:0!important;bottom:0!important;width:100vw!important;height:calc(100dvh - 70px)!important;z-index:4700!important;padding:0!important;overflow:auto!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:flex-start!important}\n'+
'#game-mini.visible{opacity:1!important}';
document.head.appendChild(fs);
}
function goFull(){
try{document.documentElement.requestFullscreen()}catch(e){try{document.documentElement.webkitRequestFullscreen()}catch(e2){}}
setTimeout(function(){try{if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(function(){})}catch(e){}},200);
}
function launchPage(){
if(window.navTo){
try{window.navTo('game')}catch(e){show('navTo err:'+e.message,'#f00');return}
}
else{show('navTo not found. try mini.click instead','#f00');
var mini=document.getElementById('game-mini');
if(mini){mini.classList.add('visible');try{mini.click()}catch(e){show('click err:'+e.message,'#f00')}}}
goFull();
show('launched page-mode fullscreen + landscape...','#0f0');
setTimeout(function(){
var pg=document.getElementById('page-game');
show(pg&&pg.classList.contains('active')?'page-mode fullscreen (init='+(!!(window.G&&window.G.initialized))+')':'page not active, checking float panel...','#0f0');
if(!(pg&&pg.classList.contains('active'))){var p=document.getElementById('game-panel');if(p&&p.classList.contains('show'))show('fallback: float panel is open instead','#ff0')}
},3000);
}
function mount(h){
host=h;inj();
try{var o=h.closest('.ib-ov2');if(o)o.classList.add('rrs')}catch(e){}
show('room open, waiting G...');
if(window.G){launchPage();return}
var n=0;
timer=setInterval(function(){
n++;
if(window.G){clearInterval(timer);timer=null;launchPage();return}
if(n>=3){
clearInterval(timer);timer=null;
show('force-loading game_module.js...','#ff0');
var ex=document.querySelector('script[src*="game_module"]');
if(ex){show('module present, G undefined. wait & retry.','#f00');return}
var s=document.createElement('script');
s.src='game/game_module.js?r='+Date.now();
s.onload=function(){if(window.G){launchPage()}else{show('loaded, G undefined','#f00')}};
s.onerror=function(){show('force-load FAILED (SW/network cut 295KB)','#f00')};
document.head.appendChild(s);
}
else show('waiting G... '+n+'/3','#ff0');
},2000);
}
function unmount(){
try{if(timer){clearInterval(timer);timer=null}if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen();if(ov)ov.remove();var pg=document.getElementById('page-game');if(pg)pg.classList.remove('active');var p=document.getElementById('game-panel');if(p)p.classList.remove('show');var m=document.getElementById('game-mini');if(m)m.classList.remove('visible');var o=host&&host.closest?host.closest('.ib-ov2'):null;if(o)o.classList.remove('rrs');if(fs)fs.remove()}catch(e){}
ov=null;fs=null;host=null;timer=null;
}
IBApps.register({id:'room',name:'Room',version:'1.12',sdk:2,wall:true,headless:true,icon:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',mount:mount,unmount:unmount});
})();
