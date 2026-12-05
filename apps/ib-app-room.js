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
var css=
'.ib-ov2.rrs{width:0!important;height:0!important;overflow:visible!important;pointer-events:none!important}\n'+
'.ib-ov2.rrs::before,.ib-ov2.rrs::after{display:none!important}\n'+
'#page-game.active{position:fixed!important;top:0!important;left:0!important;right:0!important;bottom:0!important;width:100vw!important;height:100dvh!important;z-index:4700!important;padding:0!important;overflow:hidden!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important}\n'+
'#game-fullpage-wrap{width:100%!important;max-width:none!important;border-radius:0!important}\n'+
'#game-fullpage-container{flex:1!important;min-height:0!important}\n'+
'#game-mini.visible{opacity:1!important}';
fs.textContent=css;
document.head.appendChild(fs);
}
function goFull(){
try{document.documentElement.requestFullscreen()}catch(e){try{document.documentElement.webkitRequestFullscreen()}catch(e2){}}
setTimeout(function(){try{if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(function(){})}catch(e){}},200);
}
function doPageMode(){
try{
var G=window.G;if(!G)return;
G.mode='page';
var c=document.getElementById('game-fullpage-container');
if(c&&G.viewport){c.appendChild(G.viewport)}
var pg=document.getElementById('page-game');if(pg)pg.classList.add('active');
var fp=document.getElementById('game-panel');if(fp)fp.classList.remove('show');
window.dispatchEvent(new Event('resize'));
setTimeout(function(){window.dispatchEvent(new Event('resize'))},500);
goFull();
show('page fullscreen manual','#0f0');
}catch(e){show('pageMode err:'+e.message,'#f00')}
}
function enterPage(){
if(typeof openGamePage==='function'){
try{
openGamePage();
setTimeout(function(){
var pg=document.getElementById('page-game');
if(!pg||!pg.classList.contains('active')){doPageMode();return}
goFull();show('page fullscreen official','#0f0');
},900);
return;
}catch(e){}
}
doPageMode();
}
function mount(h){
host=h;inj();
try{var o=h.closest('.ib-ov2');if(o)o.classList.add('rrs')}catch(e){}
show('init game...');
var mini=document.getElementById('game-mini');
if(mini){mini.classList.add('visible');try{mini.click()}catch(e){}}
var t=0;
timer=setInterval(function(){
t++;
if(window.G&&window.G.initialized){clearInterval(timer);timer=null;enterPage();return}
if(t>=60){clearInterval(timer);timer=null;show('init timeout 60s. staying float.','#f00');return}
if(t%5===0)show('waiting init '+t+'/60s (assets downloading)...','#ff0');
},1000);
}
function unmount(){
try{
if(timer){clearInterval(timer);timer=null}
if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen();
if(ov)ov.remove();
var pg=document.getElementById('page-game');if(pg)pg.classList.remove('active');
var p=document.getElementById('game-panel');if(p)p.classList.remove('show');
var m=document.getElementById('game-mini');if(m)m.classList.remove('visible');
var o=host&&host.closest?host.closest('.ib-ov2'):null;if(o)o.classList.remove('rrs');
if(fs)fs.remove();
}catch(e){}
ov=null;fs=null;host=null;timer=null;
}
IBApps.register({id:'room',name:'Room',version:'1.16',sdk:2,wall:true,headless:true,icon:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',mount:mount,unmount:unmount});
})();
