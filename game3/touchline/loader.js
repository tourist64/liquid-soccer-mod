// Opens Touchline (source/touchline) over the main game, only when asked for.
(function () {
	var base = document.currentScript.src.replace(/loader\.js.*$/, ''), loading = false;
	window.openTouchline = function (done) {
		if (window.TL || loading) return;
		var start = function () {
			loading = false;
			window.TouchlineStart(base, function () { var c = document.getElementById('canvas'); if (c) c.focus(); if (done) done(1); });
		};
		if (window.TouchlineStart) return start();
		loading = true;
		var s = document.createElement('script');
		s.src = base + 'touchline.js?v=1';
		s.onload = start;
		s.onerror = function () { loading = false; s.remove(); if (done) done(0); };
		document.head.appendChild(s);
	};
})();
