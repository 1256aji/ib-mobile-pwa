(function(){
if(!window.IBApps)return;
var host=null,ov=null,fs=null,timer=null;
function show(m,c){
if(!ov){ov=document.createElement('div');ov.id='irov';ov.style.cssText='position:fixed;top:40%;left:50%;transform:translate(-50%,-50%);z-index:999999;background:#000;padding:14px 20px;border-radius:10px;font:18px/1.4 monospace;text-align:center;max-width:90%';document.body.appendChild(ov)}
ov.style.color=c||'#ff0';ov.textContent=m;
}
function inj(){if(fs)return;fs=document.createElement('style');fs.id='irf';fs.textContent='.ib-ov2.rrs{width:0!important;height:0!important;overflow:visible!important;pointer-events:none!important}.ib-ov2.rrs::before,.ib-ov2.rrs::after{display:none!important}#game-panel,#game-mini{z-index:4700!important}#game-mini.visible{opacity:1!important}';document.head.appendChild(fs)}
function mount(h){
host=h;inj();
try{var o=h.closest('.ib-ov2');if(o)o.classList.add('rrs')}catch(e){}
show('waiting for game_module...');
var n=0;
timer=setInterval(function(){
n++;
var G=!!window.G;
var ready=!!window.IBGameReady;
if(G){
clearInterval(timer);timer=null;
show('G ready. opening...','#0f0');
var mini=document.getElementById('game-mini');
if(mini)mini.classList.add('visible');
setTimeout(function(){
try{
var p=document.getElementById('game-panel');
if(p){p.classList.add('show');p.style.cssText='display:flex;left:50%;top:50%;transform:translate(-50%,-50%);width:320px;height:200px;position:fixed;z-index:4700'}
}catch(e){}
show('panel open. G='+(!!window.G)+' init='+(!!(window.G&&window.G.initialized)),'#0f0');
},1500);
return;
}
if(n>=15){
clearInterval(timer);timer=null;
show('game_module still not loaded after 30s. loader_ready='+ready,'#f00');
return;
}
show('waiting... '+n+'/15s G=0 ready='+ready,'#ff0');
},2000);
}
function unmount(){
try{if(timer){clearInterval(timer);timer=null}if(ov)ov.remove();var p=document.getElementById('game-panel');if(p)p.classList.remove('show');var m=document.getElementById('game-mini');if(m)m.style.display='';var o=host&&host.closest?host.closest('.ib-ov2'):null;if(o)o.classList.remove('rrs');if(fs)fs.remove()}catch(e){}
ov=null;fs=null;host=null;timer=null;
}
IBApps.register({id:'room',name:'Room',version:'1.4',sdk:2,wall:true,headless:true,icon:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',mount:mount,unmount:unmount});
})();
