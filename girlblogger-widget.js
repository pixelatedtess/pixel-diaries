// ♡ girlblogger webring widget: no need to edit this ♡
(function () {
  var box = document.getElementById("girlblogger-ring");
  if (!box || typeof ringMembers === "undefined") return;

  var picture = ringFiles + "girlblogger-widget.gif";

  if (!document.getElementById("gbrw-style")) {
    var css = document.createElement("style");
    css.id = "gbrw-style";
    css.textContent =
      ".gbrw{position:relative !important;display:block;width:100%;max-width:460px;margin:0 auto;" +
        "aspect-ratio:912/510;overflow:hidden;line-height:0}" +
      ".gbrw img{position:absolute !important;display:block !important;" +
        "width:131.58% !important;max-width:none !important;height:auto !important;" +
        "left:-15.79% !important;top:-11.11% !important;" +
        "margin:0 !important;padding:0 !important;border:0 !important;" +
        "box-shadow:none !important;background:none !important;border-radius:0 !important}" +
      ".gbrw a{position:absolute !important;display:block;border-radius:10px;transition:background .2s;text-decoration:none !important}" +
      ".gbrw a:hover{background:rgba(247,184,204,.35)}" +
      ".gbrw-hub{left:19.7%;top:0;width:60.6%;height:85%}" +
      ".gbrw-prev{left:0;top:35.8%;width:19.7%;height:29.6%}" +
      ".gbrw-next{left:80.3%;top:35.8%;width:19.7%;height:29.6%}" +
      ".gbrw-rand{left:34.2%;top:85.2%;width:31.6%;height:14.8%}" +
      ".gbrw-note{display:block;margin-top:2px;font:11px/1.4 Tahoma,Verdana,sans-serif;color:#6b4a55;text-align:center}";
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
  function link(cls, href, label) {
    return '<a class="' + cls + '" href="' + href + '" title="' + label + '" aria-label="' + label + '"></a>';
  }

  var html = '<div class="gbrw"><img src="' + picture + '" alt="' + ringName + '">' +
    link("gbrw-hub", ringHub, ringName);

  if (me !== -1 && n > 1) {
    var r = me;
    while (r === me) r = Math.floor(Math.random() * n);
    html += link("gbrw-prev", url(me - 1), "previous blog") +
            link("gbrw-next", url(me + 1), "next blog") +
            link("gbrw-rand", url(r), "random blog");
  }
  html += '</div>';

  if (me === -1) html += '<span class="gbrw-note">this blog isn\'t in the ring yet!</span>';
  else if (n < 2) html += '<span class="gbrw-note">more members coming soon!</span>';

  box.innerHTML = html;
})();
