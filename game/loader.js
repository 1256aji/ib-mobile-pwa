/* Game module loader for InternalBeyond-Mobile */
(function(){
  var sc = document.createElement('script');
  sc.src = 'game/game_module.js';
  
  /* Wait for game module to finish executing, then patch injectHTML */
  sc.onload = function() {
    console.log('[IB] Game module loaded');
    window.IBGameReady = true;
    
    /* If bootstrap ran before our patch, run it again after patching */
    setTimeout(function() {
      /* Override injectHTML to use the correct selectors for this IB version */
      if (typeof injectHTML === 'function') {
        var origInjectHTML = injectHTML;
        injectHTML = function() {
          /* Fix nav link: insert into drawer list instead of .nav-links */
          var dwList = document.querySelector('#drawer .dw-list');
          var existing = document.querySelector('.dw-item[data-page="game"]');
          if (!existing && dwList) {
            var li = document.createElement('div');
            li.className = 'dw-item';
            li.dataset.page = 'game';
            li.innerHTML = '<span class="dw-med"><svg viewBox="0 0 24 24" style="width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg></span>' +
                           '<span class="dw-en">Room</span><span class="dw-cn">房间</span>';
            li.addEventListener('click', function() {
              try { if (typeof openGamePanel === 'function') openGamePanel(); else alert('\u623f\u95f4\u52a0\u8f7d\u4e2d...'); }
              catch(e) { alert('\u623f\u95f4\u52a0\u8f7d\u9519\u8bef'); }
            });
            /* Insert before last item (Data/Setting buttons) */
            var items = dwList.querySelectorAll('.dw-item');
            if (items.length > 0) dwList.insertBefore(li, items[items.length-1]);
            else dwList.appendChild(li);
            console.log('[IB] Game entry added to drawer');
          }
          
          /* Also call original injectHTML to add mini icon / panel etc */
          try { origInjectHTML(); } catch(e) { console.warn('[IB] injectHTML error:', e); }
        };
        
        /* Run patched injectHTML now */
        try { injectHTML(); } catch(e) { console.warn('[IB] manual injectHTML error:', e); }
      }
      
      /* Ensure bootstrap has run (it may have run already, but CSS might not be injected) */
      if (typeof bootstrap === 'function') {
        try { bootstrap(); } catch(e) { console.warn('[IB] bootstrap error:', e); }
      }
      
      /* Show mini icon immediately if not already visible */
      var mini = document.getElementById('game-mini');
      if (mini) mini.classList.add('visible');
    }, 100);
  };
  
  sc.onerror = function() {
    console.warn('[IB] Failed to load game module');
  };
  document.head.appendChild(sc);
})();
