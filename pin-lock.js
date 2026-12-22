/* PIN lock on/off setting. Stored separately (ml_pin_lock) so the existing PIN, data and bookings are never touched. Default: on. */
(function () {
  var K = 'ml_pin_lock';
  function off() { try { return localStorage.getItem(K) === 'off'; } catch (e) { return false; } }
  function skip() {
    if (!off()) return;
    var l = document.getElementById('lock');
    if (l) l.style.display = 'none';
    if (window.mlUnlock) window.mlUnlock();
  }
  if (off()) {
    var n = 0;
    var t = setInterval(function () {
      skip();
      if (!document.getElementById('lock') || ++n > 100) clearInterval(t);
    }, 50);
    document.addEventListener('DOMContentLoaded', skip);
  }
  function inject() {
    var s = document.getElementById('set');
    if (!s || document.getElementById('mlPinLockRow')) return;
    var h = s.querySelector('.ms-h');
    if (!h || h.textContent.trim() !== 'Settings') return;
    var row = document.createElement('div');
    row.id = 'mlPinLockRow';
    row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:14px;padding:14px 16px;margin:10px 0;background:var(--card,#fff);border:1.5px solid var(--line,#eee);border-radius:16px';
    row.innerHTML = '<div><div style="font-weight:800">PIN lock</div><div style="font-size:13px;opacity:.7">Ask for PIN when the portal opens</div></div>';
    var b = document.createElement('button');
    b.type = 'button';
    b.id = 'mlPinLockToggle';
    b.setAttribute('role', 'switch');
    b.setAttribute('aria-label', 'PIN lock');
    function paint() {
      var on = !off();
      b.textContent = on ? 'On' : 'Off';
      b.setAttribute('aria-checked', on ? 'true' : 'false');
      b.style.cssText = 'min-width:64px;height:36px;border-radius:999px;border:0;font-weight:800;cursor:pointer;color:#fff;background:' + (on ? '#2f7a43' : '#9aa0a6');
    }
    b.onclick = function () {
      try { localStorage.setItem(K, off() ? 'on' : 'off'); } catch (e) {}
      paint();
    };
    paint();
    row.appendChild(b);
    h.parentNode.insertBefore(row, h.nextSibling);
  }
  new MutationObserver(inject).observe(document.documentElement, { childList: true, subtree: true });
  inject();
})();
