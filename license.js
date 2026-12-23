/* Shows the site's license on every page. Edit license.md, not this file. */
(function () {
  var SOURCE = new URL('license.md', document.currentScript.src).href;
  // Used only if license.md cannot be loaded.
  var FALLBACK = 'MIT License · Copyright (c) 2026 Unboring STEM and its creators';

  // Home page has its own License card; other pages get an overlay.
  var card = document.getElementById('license-details');
  var full = document.querySelector('[data-license-full]');
  var dialog;

  // Short notice: a strip in normal flow, so it does not float over lab controls.
  var notice = document.createElement('div');
  notice.id = 'license-notice';
  notice.style.cssText = 'flex:0 0 auto;width:100%;box-sizing:border-box;padding:6px 12px;text-align:center;font:12px/1.5 system-ui,sans-serif;';
  var opener = document.createElement('button');
  opener.type = 'button';
  opener.style.cssText = 'background:none;border:0;padding:0;font:inherit;color:inherit;text-decoration:underline;cursor:pointer;';
  opener.textContent = FALLBACK;
  notice.appendChild(opener);
  (document.querySelector('body > footer:last-of-type') || document.body).appendChild(notice);

  if (!card) {
    dialog = document.createElement('dialog');
    dialog.setAttribute('aria-label', 'License');
    dialog.style.cssText = 'margin:auto;padding:0;width:min(640px,calc(100vw - 24px));max-height:85vh;border:1px solid #cbd5e1;border-radius:16px;background:#fff;color:#334155;text-align:left;font:14px/1.6 system-ui,sans-serif;';
    if (window.CSS && CSS.supports('height', '1dvh')) dialog.style.maxHeight = '85dvh';
    dialog.innerHTML =
      '<div style="position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;padding:12px 20px;background:#fff;border-bottom:1px solid #e2e8f0">' +
      '<strong style="color:#0f172a">License</strong>' +
      '<button type="button" style="padding:6px 14px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;color:#0f172a;font:inherit;cursor:pointer">Close</button>' +
      '</div><div style="padding:4px 20px 12px;user-select:text;-webkit-user-select:text"></div>';
    document.body.appendChild(dialog);
    full = dialog.lastChild;
    dialog.querySelector('button').addEventListener('click', function () { dialog.close(); });
    // A click on the dimmed area outside the box closes it.
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
  }

  opener.addEventListener('click', function () {
    if (card) {
      card.open = true;
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      dialog.showModal();
    }
  });

  function render(text) {
    if (!full) return;
    full.textContent = '';
    text.split(/\n\s*\n/).forEach(function (block) {
      var p = document.createElement('p');
      p.style.margin = '12px 0';
      p.textContent = block.replace(/^#+\s*/, '').replace(/\n/g, ' ');
      full.appendChild(p);
    });
  }

  // Labs built entirely from fixed layers leave the strip at the top of the screen,
  // behind their headers. Pin a slimmer one to the bottom edge instead.
  window.addEventListener('load', function () { setTimeout(function () {
    var scrolls = document.documentElement.scrollHeight > window.innerHeight + 1;
    if (!scrolls && notice.getBoundingClientRect().top < window.innerHeight / 2) {
      notice.style.cssText += 'position:fixed;left:0;bottom:0;padding:0 12px;z-index:20;font-size:10px;line-height:13px;pointer-events:none;';
      opener.style.pointerEvents = 'auto';
    }
  }, 800); });

  render(FALLBACK);
  fetch(SOURCE)
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.text();
    })
    .then(function (text) {
      text = text.replace(/\r/g, '').trim();
      var lines = text.split('\n').map(function (l) { return l.replace(/^[#\s]+/, '').trim(); });
      var holder = lines.filter(function (l) { return /^copyright\s*(\(c\)|©|\d)/i.test(l); })[0];
      if (holder) opener.textContent = lines[0] + ' · ' + holder;
      render(text);
    })
    .catch(function (err) {
      console.warn('Could not load license.md:', err);
      render(FALLBACK + '\n\nThe full text could not be loaded. Please reload the page.');
    });
})();
