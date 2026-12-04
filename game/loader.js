/* Game module loader for InternalBeyond-Mobile */
(function(){
  var sc = document.createElement('script');
  sc.src = 'game/game_module.js';
  sc.onload = function() {
    console.log('[IB] Game module loaded');
    window.IBGameReady = true;
    try { injectCSS(); } catch(e) {}
    try { injectHTML(); } catch(e) {}
    // Fallback: if .nav-links or #app not found, inject manually
    setTimeout(function(){
      var navLinks = document.querySelector('.nav-links');
      var appEl = document.getElementById('app');
      var dwList = document.querySelector('#drawer .dw-list');
      if (!navLinks && !appEl && dwList) {
        var existing = dwList.querySelector('.dw-item[data-page="game"]');
        if (!existing) {
          var li = document.createElement('div');
          li.className = 'dw-item';
          li.dataset.page = 'game';
          li.innerHTML = '<span class="dw-med"><svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg></span>' +
                         '<span class="dw-en">Room</span><span class="dw-cn">房间</span>';
          li.addEventListener('click', function() {
            try { openGamePanel(); } catch(e) { alert('房间加载中…'); }
          });
          var lastItem = dwList.querySelectorAll('.dw-item').pop();
          if (lastItem) dwList.insertBefore(li, lastItem);
          else dwList.appendChild(li);
        }
      }
    }, 600);
  };
  sc.onerror = function() {
    console.warn('[IB] Failed to load game module');
  };
  document.head.appendChild(sc);
})();