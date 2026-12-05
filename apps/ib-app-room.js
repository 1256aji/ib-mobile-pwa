(function(){
if(!window.IBApps)return;
var host=null,ov=null,fs=null,timer=null,fetched=false,lastClick=0,entered=false,rsBound=false;
var GAME_W=1672,GAME_H=941;
function show(m,c){
if(!ov){ov=document.createElement('div');ov.id='irov';ov.style.cssText='position:fixed;bottom:0;left:0;right:0;z-index:999999;background:rgba(0,0,0,.85);color:#ff0;font:12px/1.4 monospace;padding:5px 8px;text-align:center;white-space:pre-line';document.body.appendChild(ov)}
ov.style.color=c||'#ff0';ov.textContent=m;
}
function inj(){
if(fs)return;
fs=document.createElement('style');fs.id='irf';
var css=
'#page-game.active{position:fixed!important;inset:0!important;width:100vw!important;height:100dvh!important;z-index:4700!important;padding:0!important;overflow:hidden!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important}\n'+
'#page-game.active .game-cine{display:none!important}\n'+
'#game-fullpage-wrap{width:100%!important;max-width:none!important;border-radius:0!important;flex:1!important;min-height:0!important}\n'+
'#game-mini.visible{opacity:1!important}';
fs.textContent=css;
document.head.appendChild(fs);
}
function goFull(){
try{document.documentElement.requestFullscreen()}catch(e){try{document.documentElement.webkitRequestFullscreen()}catch(e2){}}
setTimeout(function(){try{if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(function(){})}catch(e){}},200);
}
function manualScale(){
try{
var G=window.G;if(!G||!G.viewport)return;
var sp=document.getElementById('game-sidebar-page');
var sidebarW=(sp&&sp.offsetWidth)||0;
var maxW=window.innerWidth-64-sidebarW;if(maxW<100)maxW=window.innerWidth;
var maxH=window.innerHeight-140;if(maxH<100)maxH=window.innerHeight;
var s=Math.min(maxW/GAME_W,maxH/GAME_H,1);
if(!(s>0))s=0.1;
G.scale=s;
G.viewport.style.transform='scale('+s+')';
G.viewport.style.transformOrigin='top left';
var vw=Math.floor(GAME_W*s),vh=Math.floor(GAME_H*s);
var pc=document.getElementById('game-fullpage-container');
if(pc){pc.style.width=vw+'px';pc.style.height=vh+'px';pc.style.overflow='hidden';pc.style.flex='0 0 auto';pc.style.display='block'}
var wrap=document.getElementById('game-fullpage-wrap');
if(wrap){wrap.style.height=vh+'px'}
}catch(e){}
}
function doPageFallback(){
try{
var G=window.G;if(!G)return;
G.mode='page';
var c=document.getElementById('game-fullpage-container');
if(c&&G.viewport){c.appendChild(G.viewport)}
var pg=document.getElementById('page-game');if(pg)pg.classList.add('active');
var fp=document.getElementById('game-panel');if(fp)fp.classList.remove('show');
manualScale();
setTimeout(function(){manualScale()},300);
setTimeout(function(){manualScale()},1000);
if(!rsBound){rsBound=true;window.addEventListener('resize',function(){if(entered)manualScale()})}
show('PAGE OK manual-fallback','#0f0');
}catch(e){show('PAGE ERR:'+e.message,'#f00')}
}
function enterPage(){
if(entered)return;entered=true;
var usedNav=false;
try{
if(typeof window.navTo==='function'){
window.navTo('game');
usedNav=true;
}
}catch(e){}
if(!usedNav){
doPageFallback();
setTimeout(function(){goFull()},300);
return;
}
var pg=document.getElementById('page-game');
if(pg&&!pg.classList.contains('active')){pg.classList.add('active')}
setTimeout(function(){goFull()},300);
setTimeout(function(){window.dispatchEvent(new Event('resize'));manualScale()},800);
show('PAGE OK engine nav','#0f0');
}
function fetchModule(){
if(fetched)return;fetched=true;
show('fallback: fetching game_module.js direct...','#f80');
fetch('game/game_module.js',{cache:'no-store'}).then(function(r){
if(!r.ok)throw new Error('http '+r.status);
return r.text();
}).then(function(code){
var s=document.createElement('script');
s.textContent=code;
document.head.appendChild(s);
show('fallback: injected. waiting init...','#f80');
}).catch(function(e){
show('fallback FAILED: '+e.message,'#f00');
});
}
function tryClickMini(){
try{
var m=document.getElementById('game-mini');
if(m){
if(!m.classList.contains('visible'))m.classList.add('visible');
m.click();
lastClick=Date.now();
}
}catch(e){}
}
function probe(){
var mini=!!document.getElementById('game-mini');
var hasG=!!window.G;
var init=hasG?!!window.G.initialized:false;
return {mini:mini,hasG:hasG,init:init};
}
function mount(h){
host=h;inj();
show('boot...');
tryClickMini();
var t=0;
timer=setInterval(function(){
t++;
var p=probe();
if(p.init){clearInterval(timer);timer=null;enterPage();return}
if(t===10&&!p.hasG){fetchModule()}
if(p.hasG&&!p.init&&(Date.now()-lastClick)>=5000){tryClickMini()}
if(t%10===0){show('t'+t+'s mini='+(p.mini?1:0)+' G='+(p.hasG?1:0)+' init='+(p.init?1:0)+(fetched?' [fb]':''),'#ff0')}
if(t>=120){
clearInterval(timer);timer=null;
show('timeout 120s. mini='+(p.mini?1:0)+' G='+(p.hasG?1:0)+' init='+(p.init?1:0)+(fetched?' [fb]':''),'#f00');
return;
}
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
if(fs)fs.remove();
}catch(e){}
ov=null;fs=null;host=null;timer=null;fetched=false;lastClick=0;entered=false;rsBound=false;
}
IBApps.register({id:'room',name:'Room',version:'1.21',sdk:2,wall:true,headless:true,icon:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',mount:mount,unmount:unmount});
})();