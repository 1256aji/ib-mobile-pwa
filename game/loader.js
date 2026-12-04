/* Game module loader for InternalBeyond-Mobile */
(function(){
  // Load game_module.js dynamically
  var sc = document.createElement('script');
  sc.src = 'game/game_module.js';
  sc.onload = function() {
    console.log('[IB] Game module loaded');
    window.IBGameReady = true;
  };
  sc.onerror = function() {
    console.warn('[IB] Failed to load game module');
  };
  document.head.appendChild(sc);
  
  // Add game entry button to nav if not exists
  setTimeout(function() {
    var btn = document.getElementById('ib-game-btn');
    if (!btn) {
      var nav = document.querySelector('#drawer') || document.querySelector('.nav-actions');
      if (nav) {
        var b = document.createElement('button');
        b.id = 'ib-game-btn';
        b.className = 'nav-btn';
        b.textContent = '房间';
        b.onclick = function() {
          if (window.G && typeof window.G.open === 'function') {
            window.G.open();
          } else {
            alert('房间入口加载中…');
          }
        };
        nav.appendChild(b);
      }
    }
  }, 500);
})();