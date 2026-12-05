(function(){
if(!window.IBApps)return;
var host=null,fs=null;
function inj(){if(fs)return;fs=document.createElement('style');fs.id='irf';fs.textContent='.ib-ov2.rrs{width:0!important;height:0!important;overflow:visible!important;pointer-events:none!important}.ib-ov2.rrs::before,.ib-ov2.rrs::after{display:none!important}#game-panel,#game-mini{z-index:4700!important}#game-mini.visible{opacity:1!important}';document.head.appendChild(fs)}
function mount(h){host=h;inj();try{var o=h.closest('.ib-ov2');if(o)o.classList.add('rrs')}catch(e){}
setTimeout(function(){
var m=document.getElementById('game-mini');
if(!m){document.title='[room] no-mini';return}
m.classList.add('visible');m.style.opacity='1';
try{m.click()}catch(e){}
setTimeout(function(){
var p=document.getElementById('game-panel');
if(p&&!p.classList.contains('show')){try{p.classList.add('show');p.style.cssText='display:flex;left:50%;top:50%;transform:translate(-50%,-50%);width:300px;height:180px;position:fixed;z-index:4700'}catch(e){}}
if(p)document.title='[room] panel='+p.classList.contains('show')+' G='+(!!window.G);
else document.title='[room] no-panel G='+(!!window.G);
},3000);
},2000);
}
function unmount(){try{var p=document.getElementById('game-panel');if(p)p.classList.remove('show');var m=document.getElementById('game-mini');if(m)m.classList.remove('visible');var o=host&&host.closest?host.closest('.ib-ov2'):null;if(o)o.classList.remove('rrs');if(fs)fs.remove()}catch(e){}fs=null;host=null}
IBApps.register({id:'room',name:'Room',version:'1.2',sdk:2,wall:true,headless:true,icon:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',mount:mount,unmount:unmount});
})();