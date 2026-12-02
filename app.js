// Shared helpers: read the page's link, ask the script, show errors in plain words.
var JKN = {
  q: function (k) { return new URLSearchParams(location.search).get(k) || ''; },
  get: function (params) {
    var u = window.JKN_EXEC + '?' + new URLSearchParams(params).toString();
    return fetch(u).then(function (r) { return r.json(); });
  },
  post: function (body) {
    // text/plain keeps this a "simple" request, so no CORS preflight is needed.
    return fetch(window.JKN_EXEC, { method: 'POST', body: JSON.stringify(body) }).then(function (r) { return r.json(); });
  },
  esc: function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); },
  $: function (id) { return document.getElementById(id); },
  fail: function (el, msg) { el.innerHTML = '<div class="err">' + JKN.esc(msg || 'Could not connect. Check the internet and try again.') + '</div>'; },
};
