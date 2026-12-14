/* Spin the sun favicon. Firefox animates favicon.svg by itself; Chrome and Edge show
   only its first frame, so this redraws the icon with the rays turned a little each tick. */
(function () {
  if (/Firefox/i.test(navigator.userAgent)) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var link = document.querySelector('link[rel="icon"][type="image/svg+xml"]');
  if (!link) return;
  var ray = '<path d="M32 1.5 36 12h-8z"/>', rays = '';
  for (var i = 0; i < 8; i++) rays += '<g transform="rotate(' + i * 45 + ' 32 32)">' + ray + '</g>';
  function frame(a) {
    return 'data:image/svg+xml,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
      '<g fill="#f59e0b" transform="rotate(' + a + ' 32 32)">' + rays + '</g>' +
      '<circle cx="32" cy="32" r="15" fill="#f97316"/>' +
      '<circle cx="32" cy="32" r="15" fill="none" stroke="#fbbf24" stroke-width="3"/></svg>');
  }
  var frames = [];
  for (var a = 0; a < 45; a += 3) frames.push(frame(a));   // rays repeat every 45°
  var n = 0;
  setInterval(function () { if (!document.hidden) link.href = frames[n = (n + 1) % frames.length]; }, 120);
})();
