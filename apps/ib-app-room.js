(function(){
if(!window.IBApps)return;
var host=null,ov=null,fs=null,timer=null,watch=null,fetched=false,lastClick=0,initOk=false;
function show(m,c){
if(!ov){ov=document.createElement('div');ov.id='irov';ov.style.cssText='position:fixed;bottom:0;left:0;right:0;z-index:999999;background:rgba(0,0,0,.85);color:#ff0;font:12px/1.4 monospace;padding:5px 8px;text-align:center;white-space:pre-line';document.body.appendChild(ov)}
ov.style.color=c||'#ff0';ov.textContent=m;
}
function inj(){
if(fs)return;
fs=document.createElement('style');fs.id='irf';
var css=
'#game-panel.show{position:fixed!important;inset:0!important;left:0!important;top:0!important;width:100vw!important;height:100dvh!important;transform:none!important;z-index:4700!important;border-radius:0!important;border:0!important;background:rgba(10,15,30,.98)!important}\n'+
'#game-panel.show .game-panel-header{min-height:0!important;padding:4px 10px!important;background:rgba(0,0,0,.55)!important}\n'+
'#game-panel.show #game-panel-viewport-container{flex:1!important;min-height:0!important;width:auto!important;height:auto!important;overflow:visible!important;display:flex!important;align-items:center!important;justify-content:center!important}\n'+
'#game-panel.show .game-viewport{transform-origin:center center!important}\n'+
'#game-panel.show #game-sidebar{overflow-y:auto!important;flex-shrink:0!important}\n'+
'#game-mini.visible{opacity:1!important}';
fs.textContent=css;
document.head.appendChild(fs);
}
function startWatch(){
if(watch)return;
watch=setInterval(function(){
try{
var fp=document.getElementById('game-panel');
if(fp&&!fp.classList.contains('show')){
fp.classList.add('show');
}
}catch(e){}
},2000);
}
function goFull(){
try{document.documentElement.requestFullscreen()}catch(e){try{document.documentElement.webkitRequestFullscreen()}catch(e2){}}
setTimeout(function(){try{if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(function(){})}catch(e){}},200);
}
function ensurePanelOpen(){
try{
var m=document.getElementById('game-mini');
if(m){
if(!m.classList.contains('visible'))m.classList.add('visible');
m.click();
lastClick=Date.now();
}
var fp=document.getElementById('game-panel');
if(fp)fp.classList.add('show');
}catch(e){}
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
function probe(){
var mini=!!document.getElementById('game-mini');
var hasG=!!window.G;
var init=hasG?!!window.G.initialized:false;
return {mini:mini,hasG:hasG,init:init};
}
function mount(h){
host=h;inj();
show('boot...');
ensurePanelOpen();
goFull();
var t=0;
timer=setInterval(function(){
t++;
var p=probe();
if(p.hasG&&!p.init&&(Date.now()-lastClick)>=5000){ensurePanelOpen()}
if(t===10&&!p.hasG){fetchModule()}
if(t%10===0){show('t'+t+'s mini='+(p.mini?1:0)+' G='+(p.hasG?1:0)+' init='+(p.init?1:0)+(fetched?' [fb]':''),'#ff0')}
if(p.init&&!initOk){
initOk=true;
clearInterval(timer);timer=null;
startWatch();
show('FLOAT OK fullscreen','#0f0');
return;
}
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
if(watch){clearInterval(watch);watch=null}
if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen();
if(ov)ov.remove();
var fp=document.getElementById('game-panel');if(fp)fp.classList.remove('show');
var m=document.getElementById('game-mini');if(m)m.classList.remove('visible');
if(fs)fs.remove();
}catch(e){}
ov=null;fs=null;host=null;timer=null;watch=null;fetched=false;lastClick=0;initOk=false;
}
IBApps.register({id:'room',name:'Room',version:'1.24',sdk:2,wall:true,headless:true,icon:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',mount:mount,unmount:unmount});
})();
