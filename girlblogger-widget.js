// ♡ girlblogger webring widget: no need to edit this ♡
(function () {
  var box = document.getElementById("girlblogger-ring");
  if (!box || typeof ringMembers === "undefined") return;

  if (!document.getElementById("gbrw-style")) {
    var css = document.createElement("style");
    css.id = "gbrw-style";
    css.textContent =
      ".gbrw{display:inline-block;max-width:100%;text-align:center;font:12px/1.6 Tahoma,Verdana,sans-serif;" +
      "color:#6b4a55;background:#fff9fb;border:2px solid #f2a7bf;border-radius:12px;" +
      "padding:8px 14px;box-shadow:3px 3px 0 #f6c9d7}" +
      ".gbrw a{color:#d4577f;font-weight:bold;text-decoration:none}" +
      ".gbrw a:hover{color:#a8325a;text-decoration:underline}" +
      ".gbrw-title{display:block;font-size:13px;letter-spacing:1px;margin-bottom:2px}" +
      ".gbrw-small{font-size:11px}";
    document.head.appendChild(css);
  }

  function clean(u) {
    return String(u).toLowerCase()
      .replace(/^https?:\/\//, "").replace(/^www\./, "")
      .replace(/[?#].*$/, "").replace(/\/+$/, "");
  }

  var here = clean(location.href);
  var me = -1, best = 0;
  ringMembers.forEach(function (m, i) {
    var u = clean(m.url);
    if ((here === u || here.indexOf(u + "/") === 0) && u.length > best) { me = i; best = u.length; }
  });

  var n = ringMembers.length;
  function url(i) { return ringMembers[(i + n) % n].url; }

  var html = '<div class="gbrw"><a class="gbrw-title" href="' + ringHub + '">♡ ' + ringName + ' ♡</a>';
  if (me === -1) {
    html += '<span class="gbrw-small">this blog isn\'t in the ring yet!</span>';
  } else if (n < 2) {
    html += '<span class="gbrw-small">more members coming soon!</span>';
  } else {
    var r = me;
    while (r === me) r = Math.floor(Math.random() * n);
    html += '<a href="' + url(me - 1) + '">« prev</a> · <a href="' + url(r) + '">random</a> · <a href="' + url(me + 1) + '">next »</a>';
  }
  box.innerHTML = html + '</div>';
})();
