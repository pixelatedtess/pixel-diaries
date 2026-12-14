// ♡ girlblogger webring hub page helper: no need to edit this ♡
(function () {
  var members = window.ringMembers || [];

  var count = document.getElementById("gbr-count");
  if (count) count.textContent = members.length;

  var list = document.getElementById("gbr-list");
  if (list) {
    list.innerHTML = "";
    if (!members.length) list.textContent = "no members yet ♡";
    members.forEach(function (m) {
      var a = document.createElement("a");
      a.className = "gbr-member";
      a.href = m.url;
      a.target = "_blank";
      a.rel = "noopener";
      if (m.button) {
        var img = document.createElement("img");
        img.src = m.button; img.alt = m.name; img.title = m.name;
        a.appendChild(img);
      } else {
        a.textContent = "♡ " + m.name;
      }
      list.appendChild(a);
    });
  }

  var ta = document.getElementById("gbr-code");
  var btn = document.getElementById("gbr-copy");
  if (ta) {
    ta.value =
      '<div id="girlblogger-ring"></div>\n' +
      '<script src="' + ringFiles + 'girlblogger-members.js"></script>\n' +
      '<script src="' + ringFiles + 'girlblogger-widget.js"></script>';
  }
  if (ta && btn) {
    btn.addEventListener("click", function () {
      ta.select();
      try { navigator.clipboard.writeText(ta.value); } catch (e) { document.execCommand("copy"); }
      btn.textContent = "copied! ♡";
      setTimeout(function () { btn.textContent = "copy the code"; }, 1500);
    });
  }
})();
