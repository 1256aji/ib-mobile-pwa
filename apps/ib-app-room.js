(function(){
if(!window.IBApps)return;
var host=null,ov=null,fs=null,timer=null;
function show(m,c){
if(!ov){ov=document.createElement('div');ov.id='irov';ov.style.cssText='position:fixed;top:0;left:0;right:0;z-index:999999;background:rgba(0,0,0,.85);color:#ff0;font:14px/1.4 monospace;padding:5px 10px;text-align:center';document.body.appendChild(ov)}
ov.style.color=c||'#ff0';ov.textContent=m;
}
function inj(){
if(fs)return;
fs=document.createElement('style');fs.id='irf';
fs.textContent='\n'+
'.ib-ov2.rrs{width:0!important;height:0!important;overflow:visible!important;pointer-events:none!important}\n'+
'.ib-ov2.rrs::before,.ib-ov2.rrs::after{display:none!important}\n'+
'#game-panel.show{position:fixed!important;top:70px!important;left:0!important;right:0!important;bottom:0!important;width:100vw!important;z-index:4700!important;transform:none!important;overflow:hidden!important;height:calc(100dvh - 70px)!important}\n'+
'#game-panel.show .game-panel-header{display:none!important}\n'+
'#game-panel.show > div{flex:1 1 auto!important;min-height:0!important;min-width:0!important}\n'+
'#game-panel.show #game-panel-viewport-container{flex:1 1 auto!important;height:100%!important;overflow:hidden!important;display:flex!important;align-items:center!important;justify-content:center!important}\n'+
'#game-panel.show #game-panel-viewport-container > div{transform-origin:center center!important}\n'+
'#game-panel.show .game-sidebar{width:auto!important;flex-shrink:0!important}\n'+
'#game-mini.visible{opacity:1!important}';
document.head.appendChild(fs);
}
function goFull(){
try{document.documentElement.requestFullscreen()}catch(e){try{document.documentElement.webkitRequestFullscreen()}catch(e2){}}
setTimeout(function(){try{if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(function(){})}catch(e){}},200);
}
function fitScale(){
try{
if(window.G){
G.userScale=1;
if(typeof updateScale==='function')updateScale();
else window.dispatchEvent(new Event('resize'));
}
}catch(e){show('fit err:'+e.message,'#ff0')}
}
function clickMini(){
var mini=document.getElementById('game-mini');
if(!mini){show('mini missing (G not ready). waiting...','#ff0');return}
mini.classList.add('visible');
try{mini.click()}catch(e){show('click err:'+e.message,'#f00');return}
goFull();
show('launched fullscreen + landscape...','#0f0');
setTimeout(function(){
fitScale();
var p=document.getElementById('game-panel');
show(p&&p.classList.contains('show')?'room fullscreen (init='+(!!(window.G&&window.G.initialized))+')':'panel not show','#0f0');
},2500);
}
function mount(h){
host=h;inj();
try{var o=h.closest('.ib-ov2');if(o)o.classList.add('rrs')}catch(e){}
show('room open, waiting G...');
if(window.G){clickMini();return}
var n=0;
timer=setInterval(function(){
n++;
if(window.G){clearInterval(timer);timer=null;clickMini();return}
if(n>=3){
clearInterval(timer);timer=null;
show('force-loading game_module.js...','#ff0');
var ex=document.querySelector('script[src*="game_module"]');
if(ex){show('module present, G undefined. wait & retry.','#f00');return}
var s=document.createElement('script');
s.src='game/game_module.js?r='+Date.now();
s.onload=function(){if(window.G){clickMini()}else{show('loaded, G undefined','#f00')}};
s.onerror=function(){show('force-load FAILED (SW/network cut 295KB)','#f00')};
document.head.appendChild(s);
}
else show('waiting G... '+n+'/3','#ff0');
},2000);
}
function unmount(){
try{if(timer){clearInterval(timer);timer=null}if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen();if(ov)ov.remove();var p=document.getElementById('game-panel');if(p)p.classList.remove('show');var m=document.getElementById('game-mini');if(m)m.classList.remove('visible');var o=host&&host.closest?host.closest('.ib-ov2'):null;if(o)o.classList.remove('rrs');if(fs)fs.remove()}catch(e){}
ov=null;fs=null;host=null;timer=null;
}
IBApps.register({id:'room',name:'Room',version:'1.10',sdk:2,wall:true,headless:true,icon:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',mount:mount,unmount:unmount});
})();
