/* Shows the repository's license on every page. Edit license.md, not this file. */
(function () {
  var SOURCE = 'https://raw.githubusercontent.com/athharvnm/unboring-stem/main/license.md';
  var VIEW = 'https://github.com/athharvnm/unboring-stem/blob/main/license.md';
  // Used only if GitHub cannot be reached.
  var FALLBACK = 'MIT License · Copyright (c) 2026 Unboring STEM and its creators';

  // Short notice: a strip in normal flow, so it does not float over lab controls.
  var notice = document.createElement('div');
  notice.id = 'license-notice';
  notice.style.cssText = 'flex:0 0 auto;width:100%;box-sizing:border-box;padding:6px 12px;text-align:center;font:12px/1.5 system-ui,sans-serif;';
  var link = document.createElement('a');
  link.href = VIEW;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.style.cssText = 'color:inherit;text-decoration:underline;';
  link.textContent = FALLBACK;
  notice.appendChild(link);
  (document.querySelector('body > footer:last-of-type') || document.body).appendChild(notice);

  // Labs built entirely from fixed layers leave the strip at the top of the screen,
  // behind their headers. Pin a slimmer one to the bottom edge instead.
  window.addEventListener('load', function () { setTimeout(function () {
    var scrolls = document.documentElement.scrollHeight > window.innerHeight + 1;
    if (!scrolls && notice.getBoundingClientRect().top < window.innerHeight / 2) {
      notice.style.cssText += 'position:fixed;left:0;bottom:0;padding:0 12px;z-index:20;font-size:10px;line-height:13px;pointer-events:none;';
      link.style.pointerEvents = 'auto';
    }
  }, 800); });

  var full = document.querySelector('[data-license-full]');

  fetch(SOURCE)
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.text();
    })
    .then(function (text) {
      text = text.replace(/\r/g, '').trim();
      var lines = text.split('\n').map(function (l) { return l.replace(/^[#\s]+/, '').trim(); });
      var holder = lines.filter(function (l) { return /^copyright\s*(\(c\)|©|\d)/i.test(l); })[0];
      if (holder) link.textContent = lines[0] + ' · ' + holder;

      if (!full) return;
      full.textContent = '';
      text.split(/\n\s*\n/).forEach(function (block) {
        var p = document.createElement('p');
        p.textContent = block.replace(/^#+\s*/, '').replace(/\n/g, ' ');
        full.appendChild(p);
      });
    })
    .catch(function (err) {
      console.warn('Could not load license.md:', err);
      if (full) full.textContent = 'The license text could not be loaded. Use the link below to read it on GitHub.';
    });
})();
