(function(){
if(!window.IBApps)return;
var host=null,ov=null,fs=null;
function show(m,c){
if(!ov){ov=document.createElement('div');ov.id='irov';ov.style.cssText='position:fixed;top:40%;left:50%;transform:translate(-50%,-50%);z-index:999999;background:#000;padding:14px 20px;border-radius:10px;font:18px/1.4 monospace;text-align:center;max-width:90%';document.body.appendChild(ov)}
ov.style.color=c||'#ff0';ov.textContent=m;
}
function inj(){if(fs)return;fs=document.createElement('style');fs.id='irf';fs.textContent='.ib-ov2.rrs{width:0!important;height:0!important;overflow:visible!important;pointer-events:none!important}.ib-ov2.rrs::before,.ib-ov2.rrs::after{display:none!important}#game-panel,#game-mini{z-index:4700!important}#game-mini.visible{opacity:1!important}';document.head.appendChild(fs)}
function mount(h){
host=h;inj();
try{var o=h.closest('.ib-ov2');if(o)o.classList.add('rrs')}catch(e){}
show('room open');
setTimeout(function(){
var G=!!window.G,mi=!!document.getElementById('game-mini'),pa=!!document.getElementById('game-panel');
show('G='+G+' mi='+mi+' pa='+pa,G&&mi?'#0f0':'#f00');
if(!G){show('game_module NOT loaded. Clear PWA cache & reload','#f00');return}
if(!mi){show('bootstrap crashed (no mini)','#f00');return}
try{openGamePanel();show('openGamePanel ok','#0f0')}catch(e){show('openGamePanel err:'+e.message,'#f00');return}
setTimeout(function(){
var p=document.getElementById('game-panel');
var s=p&&p.classList.contains('show'),w=p&&p.offsetWidth>0;
show('show='+s+' w='+(w?p.offsetWidth:0),s?'#0f0':'#f00');
},3000);
},2000);
}
function unmount(){try{if(ov)ov.remove();var p=document.getElementById('game-panel');if(p)p.classList.remove('show');var m=document.getElementById('game-mini');if(m)m.style.display='';var o=host&&host.closest?host.closest('.ib-ov2'):null;if(o)o.classList.remove('rrs');if(fs)fs.remove()}catch(e){}ov=null;fs=null;host=null}
IBApps.register({id:'room',name:'Room',version:'1.3',sdk:2,wall:true,headless:true,icon:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',mount:mount,unmount:unmount});
})();
