// The main menu's Touchline tile. Touchline is its own site: this opens it, or shows a link to it
// where the page isn't allowed to open windows. done() wakes the main game up again.
(function () {
	var me = document.currentScript, url = me.getAttribute('data-url') || me.src.replace(/loader\.js.*$/, ''), box = null;
	window.openTouchline = function (done) {
		if (box) return;
		var close = function () { if (box) box.remove(); box = null; var c = document.getElementById('canvas'); if (c) c.focus(); if (done) done(1); };
		box = document.createElement('div');
		box.style.cssText = 'position:fixed;inset:0;z-index:99999;display:grid;place-content:center;justify-items:center;gap:18px;background:#070b18ee;color:#fff;font:600 18px/1.4 system-ui,sans-serif;text-align:center;padding:20px';
		var t = document.createElement('div'); t.textContent = 'Touchline is its own game now, on its own site.';
		var a = document.createElement('a'); a.textContent = 'Open Touchline'; a.href = url; a.target = '_blank'; a.rel = 'noopener';
		a.style.cssText = 'background:#ff5a36;color:#0a0f1e;padding:14px 30px;text-decoration:none;font-size:22px;font-weight:800';
		var b = document.createElement('button'); b.textContent = 'Back'; b.style.cssText = 'background:none;border:1px solid #8893b5;color:#fff;padding:10px 26px;font:inherit;cursor:pointer';
		a.onclick = function () { setTimeout(close, 300); }; b.onclick = close;
		box.append(t, a, b); document.body.append(box); a.focus();
	};
})();
