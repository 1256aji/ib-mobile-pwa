(function(){
if(!window.IBApps)return;
var host=null,ov=null,fs=null,timer=null;
function show(m,c){
if(!ov){ov=document.createElement('div');ov.id='irov';ov.style.cssText='position:fixed;top:40%;left:50%;transform:translate(-50%,-50%);z-index:999999;background:#000;padding:14px 20px;border-radius:10px;font:17px/1.4 monospace;text-align:center;max-width:92%';document.body.appendChild(ov)}
ov.style.color=c||'#ff0';ov.textContent=m;
}
function inj(){if(fs)return;fs=document.createElement('style');fs.id='irf';fs.textContent='.ib-ov2.rrs{width:0!important;height:0!important;overflow:visible!important;pointer-events:none!important}.ib-ov2.rrs::before,.ib-ov2.rrs::after{display:none!important}#game-panel,#game-mini{z-index:4700!important}#game-mini.visible{opacity:1!important}';document.head.appendChild(fs)}
function clickMini(){
var mini=document.getElementById('game-mini');
if(!mini){show('mini missing, no entry to click','#f00');return}
mini.classList.add('visible');
try{mini.click()}catch(e){show('click err:'+e.message,'#f00');return}
show('launched game. waiting to render...','#0f0');
setTimeout(function(){
var p=document.getElementById('game-panel');
var ok=p&&p.classList.contains('show');
show(ok?'panel open, loading scene... (init='+(!!(window.G&&window.G.initialized))+')':'panel did not open','#0f0');
},2000);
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
if(ex){show('module present but G undefined. init crashed. Clear cache & reload.','#f00');return}
var s=document.createElement('script');
s.src='game/game_module.js?r='+Date.now();
s.onload=function(){
if(window.G){clickMini()}else{show('loaded but G undefined: init crashed','#f00')}
};
s.onerror=function(){show('force-load FAILED (network or SW cut the 295KB file)','#f00')};
document.head.appendChild(s);
}
else show('waiting G... '+n+'/3','#ff0');
},2000);
}
function unmount(){
try{if(timer){clearInterval(timer);timer=null}if(ov)ov.remove();var p=document.getElementById('game-panel');if(p)p.classList.remove('show');var m=document.getElementById('game-mini');if(m)m.classList.remove('visible');var o=host&&host.closest?host.closest('.ib-ov2'):null;if(o)o.classList.remove('rrs');if(fs)fs.remove()}catch(e){}
ov=null;fs=null;host=null;timer=null;
}
IBApps.register({id:'room',name:'Room',version:'1.6',sdk:2,wall:true,headless:true,icon:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',mount:mount,unmount:unmount});
})();
