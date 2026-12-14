// ♡ girlblogger webring widget: no need to edit this ♡
(function () {
  var box = document.getElementById("girlblogger-ring");
  if (!box || typeof ringMembers === "undefined") return;

  var picture = ringFiles + "girlblogger-widget.gif";

  if (!document.getElementById("gbrw-style")) {
    var css = document.createElement("style");
    css.id = "gbrw-style";
    css.textContent =
      ".gbrw{position:relative !important;display:inline-block;width:100%;max-width:420px;line-height:0;vertical-align:top;margin:0 auto}" +
      ".gbrw img{display:block !important;width:100% !important;height:auto !important;margin:0 !important;padding:0 !important;" +
        "border:0 !important;box-shadow:none !important;background:none !important;border-radius:0 !important}" +
      ".gbrw a{position:absolute !important;display:block;border-radius:12px;transition:background .2s;text-decoration:none !important}" +
      ".gbrw a:hover{background:rgba(247,184,204,.35)}" +
      ".gbrw-hub{left:27%;top:8%;width:46%;height:70%}" +
      ".gbrw-prev{left:12%;top:38%;width:15%;height:24%}" +
      ".gbrw-next{left:73%;top:38%;width:15%;height:24%}" +
      ".gbrw-rand{left:38%;top:78%;width:24%;height:12%}" +
      ".gbrw-note{display:block;font:11px/1.5 Tahoma,Verdana,sans-serif;color:#6b4a55;text-align:center}";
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
