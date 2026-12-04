/* Game module loader for InternalBeyond-Mobile */
(function(){
  // Load game_module.js dynamically
  var sc = document.createElement('script');
  sc.src = 'game/game_module.js';
  sc.onload = function() {
    console.log('[IB] Game module loaded');
    window.IBGameReady = true;
    try { injectCSS(); } catch(e) {}
    try { injectHTML(); } catch(e) { fallbackInject(); }
  };
  sc.onerror = function() {
    console.warn('[IB] Failed to load game module');
  };
  document.head.appendChild(sc);

  function fallbackInject() {
    // Fallback: add a "Room" entry to the drawer list if .nav-links not found
    var dwList = document.querySelector('.dw-list');
    if (!dwList) return;
    var existing = dwList.querySelector('.dw-item[data-page="game"]');
    if (existing) return;
    var li = document.createElement('div');
    li.className = 'dw-item';
    li.dataset.page = 'game';
    li.innerHTML = '<span class="dw-med"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M17.5 17.5h3v3h-3z"/></svg></span>' +
                   '<span class="dw-en">Room</span><span class="dw-cn">房间</span>';
    li.addEventListener('click', function() {
      if (typeof openGame === 'function') openGame();
      else alert('房间加载中…');
    });
    // Insert before the last item (Data/Setting)
    var lastItem = dwList.querySelectorAll('.dw-item').pop();
    if (lastItem) dwList.insertBefore(li, lastItem);
    else dwList.appendChild(li);
  }
})();