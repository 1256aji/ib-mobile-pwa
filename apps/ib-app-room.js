(function(){
if(!window.IBApps)return;
var host=null,ov=null,fs=null,timer=null,fetched=false;
function show(m,c){
if(!ov){ov=document.createElement('div');ov.id='irov';ov.style.cssText='position:fixed;bottom:0;left:0;right:0;z-index:999999;background:rgba(0,0,0,.85);color:#ff0;font:12px/1.4 monospace;padding:5px 8px;text-align:center;white-space:pre-line';document.body.appendChild(ov)}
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
show('PAGE OK manual','#0f0');
}catch(e){show('PAGE ERR:'+e.message,'#f00')}
}
function enterPage(){
if(typeof openGamePage==='function'){
try{
openGamePage();
setTimeout(function(){
var pg=document.getElementById('page-game');
if(!pg||!pg.classList.contains('active')){doPageMode();return}
goFull();show('PAGE OK official','#0f0');
},900);
return;
}catch(e){}
}
doPageMode();
}
function fetchModule(){
if(fetched)return;fetched=true;
show('fallback: fetching game_module.js direct (bypass SW)...','#f80');
fetch('game/game_module.js',{cache:'no-store'}).then(function(r){
if(!r.ok)throw new Error('http '+r.status);
return r.text();
}).then(function(code){
var s=document.createElement('script');
s.textContent=code;
document.head.appendChild(s);
show('fallback: injected. waiting G init...','#f80');
}).catch(function(e){
show('fallback FAILED: '+e.message+' (SW may still be old. clear PWA data fully)','#f00');
});
}
function probe(){
var mini=!!document.getElementById('game-mini');
var hasG=!!window.G;
var init=hasG?!!window.G.initialized:false;
var ogp=(typeof openGamePage==='function')?'yes':'no';
return {mini:mini,hasG:hasG,init:init,ogp:ogp};
}
function fmt(p,t){
return 't'+t+'s mini='+(p.mini?1:0)+' G='+(p.hasG?1:0)+' init='+(p.init?1:0)+' oGP='+(p.ogp);
}
function mount(h){
host=h;inj();
show('boot probe: oGP='+(probe().ogp));
var mini=document.getElementById('game-mini');
if(mini){mini.classList.add('visible');try{mini.click()}catch(e){}}
var t=0;
timer=setInterval(function(){
t++;
var p=probe();
if(p.init){clearInterval(timer);timer=null;enterPage();return}
if(t===10&&!p.hasG){fetchModule()}
if(t%10===0){show(fmt(p,t)+(fetched?' [fb]':''),'#ff0')}
if(t>=90){
clearInterval(timer);timer=null;
var d='定位结果\n';
d+=fmt(p,90)+(fetched?' [fallback fired]':'')+'\n';
if(p.hasG&&p.init)d+='(引擎其实好了,重进一次 Room)';
else if(p.hasG)d+='(G在但init没完→图片资源慢)';
else if(fetched)d+='(兜底fetch也失败→网络真拉不下295KB)';
else d+='(G没挂→game_module.js没执行)';
show(d,'#f80');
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
var o=host&&host.closest?host.closest('.ib-ov2'):null;if(o)o.classList.remove('rrs');
if(fs)fs.remove();
}catch(e){}
ov=null;fs=null;host=null;timer=null;fetched=false;
}
IBApps.register({id:'room',name:'Room',version:'1.18',sdk:2,wall:true,headless:true,icon:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',mount:mount,unmount:unmount});
})();
