(function(){
if(!window.IBApps)return;
var host=null,ov=null,fs=null,timer=null;
function show(m,c){
if(!ov){ov=document.createElement('div');ov.id='irov';ov.style.cssText='position:fixed;top:40%;left:50%;transform:translate(-50%,-50%);z-index:999999;background:#000;padding:14px 20px;border-radius:10px;font:17px/1.4 monospace;text-align:center;max-width:92%';document.body.appendChild(ov)}
ov.style.color=c||'#ff0';ov.textContent=m;
}
function inj(){if(fs)return;fs=document.createElement('style');fs.id='irf';fs.textContent='.ib-ov2.rrs{width:0!important;height:0!important;overflow:visible!important;pointer-events:none!important}.ib-ov2.rrs::before,.ib-ov2.rrs::after{display:none!important}#game-panel,#game-mini{z-index:4700!important}#game-mini.visible{opacity:1!important}';document.head.appendChild(fs)}
function openPanel(){
var p=document.getElementById('game-panel');
if(p){p.classList.add('show');p.style.cssText='display:flex;left:50%;top:50%;transform:translate(-50%,-50%);width:320px;height:200px;position:fixed;z-index:4700'}
}
function mount(h){
host=h;inj();
try{var o=h.closest('.ib-ov2');if(o)o.classList.add('rrs')}catch(e){}
show('room open, waiting G...');
if(window.G){show('G already ready. opening panel');openPanel();setTimeout(function(){show('panel open, init='+(!!(window.G&&window.G.initialized)),'#0f0')},1500);return}
var n=0;
timer=setInterval(function(){
n++;
if(window.G){
clearInterval(timer);timer=null;
show('G ready now. opening panel','#0f0');
openPanel();
setTimeout(function(){show('panel open, init='+(!!(window.G&&window.G.initialized)),'#0f0')},1500);
return;
}
if(n>=3){
clearInterval(timer);timer=null;
show('G not ready after 6s. force-loading game_module.js...','#ff0');
var ex=document.querySelector('script[src*="game_module"]');
if(ex){show('module script present but G undefined. It likely threw during init. Clear cache & reload.','#f00');return}
var s=document.createElement('script');
s.src='game/game_module.js?r='+Date.now();
s.onload=function(){
show('force-load OK. G='+(!!window.G),'#0f0');
if(window.G){setTimeout(function(){openPanel();show('panel open, init='+(!!(window.G&&window.G.initialized)),'#0f0')},800)}
else{show('loaded but G still undefined: module init crashed','#f00')}
};
s.onerror=function(){
show('force-load FAILED (network or SW blocked game_module.js). The 9s SW timeout likely cut it.','#f00');
};
document.head.appendChild(s);
}
else show('waiting G... '+n+'/3','#ff0');
},2000);
}
function unmount(){
try{if(timer){clearInterval(timer);timer=null}if(ov)ov.remove();var p=document.getElementById('game-panel');if(p)p.classList.remove('show');var m=document.getElementById('game-mini');if(m)m.style.display='';var o=host&&host.closest?host.closest('.ib-ov2'):null;if(o)o.classList.remove('rrs');if(fs)fs.remove()}catch(e){}
ov=null;fs=null;host=null;timer=null;
}
IBApps.register({id:'room',name:'Room',version:'1.5',sdk:2,wall:true,headless:true,icon:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',mount:mount,unmount:unmount});
})();
