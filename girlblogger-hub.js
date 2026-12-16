// ♡ girlblogger webring hub page helper: no need to edit this ♡
(function () {
  var members = window.ringMembers || [];
  var status  = window.ringStatus || {};
  var checks  = status.members || {};
  var reasons = { "no-widget": "no widget found", "offline": "site unavailable" };

  function statusOf(m) { return checks[m.url] ? checks[m.url].status : "ok"; }

  var active = members.filter(function (m) { return statusOf(m) === "ok"; });
  var away   = members.filter(function (m) { return statusOf(m) !== "ok"; });

  function badge(m) {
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
    return a;
  }

  var count = document.getElementById("gbr-count");
  if (count) count.textContent = active.length;

  var checked = document.getElementById("gbr-checked");
  if (checked) checked.textContent = status.checked || "not yet";

  var list = document.getElementById("gbr-list");
  if (list) {
    list.innerHTML = "";
    if (!active.length) list.textContent = "no members yet ♡";
    active.forEach(function (m) { list.appendChild(badge(m)); });
  }

  var awayBox  = document.getElementById("gbr-away-box");
  var awayList = document.getElementById("gbr-away-list");
  if (awayBox && awayList) {
    awayBox.style.display = away.length ? "" : "none";
    awayList.innerHTML = "";
    away.forEach(function (m) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = m.url; a.target = "_blank"; a.rel = "noopener";
      a.textContent = m.name;
      var why = document.createElement("small");
      why.textContent = reasons[statusOf(m)] || "";
      li.appendChild(a);
      li.appendChild(why);
      awayList.appendChild(li);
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
