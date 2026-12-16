// ♡ girlblogger webring checker: runs on github, not on your blog ♡
const fs = require("fs");
const vm = require("vm");

const MEMBERS_FILE = "girlblogger-members.js";
const STATUS_FILE  = "girlblogger-status.js";
const WIDGET       = /girlblogger-widget\.js/i;
const GRACE_HOURS  = 20; // how long a working site can be down before it's hidden

function load(file) {
  const box = {};
  vm.runInNewContext(fs.readFileSync(file, "utf8"), box);
  return box;
}

const wait = ms => new Promise(r => setTimeout(r, ms));

// returns "ok", "no-widget" or "down"
async function check(m) {
  if (m.alwaysShow) return "ok";
  const page = new URL(m.widgetPage || m.url);
  page.searchParams.delete("m"); // blogger's mobile version can hide gadgets

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(page, {
        signal: AbortSignal.timeout(20000),
        headers: { "User-Agent": "Mozilla/5.0 (compatible; girlblogger-webring-checker)" }
      });
      if (res.ok) return WIDGET.test(await res.text()) ? "ok" : "no-widget";
      console.log(`${m.name}: error ${res.status}, try ${attempt}`);
    } catch (e) {
      console.log(`${m.name}: ${e.message}, try ${attempt}`);
    }
    if (attempt < 3) await wait(5000);
  }
  return "down";
}

(async () => {
  const { ringMembers } = load(MEMBERS_FILE);
  let old = {};
  if (fs.existsSync(STATUS_FILE)) {
    old = (load(STATUS_FILE).ringStatus || {}).members || {};
  }

  const results = await Promise.all(ringMembers.map(check));

  if (results.length && results.every(r => r === "down")) {
    console.log("every site failed, so it's probably our connection. nothing changed.");
    return;
  }

  const now = new Date();
  const members = {};

  ringMembers.forEach((m, i) => {
    const before = old[m.url];
    let entry = { status: results[i] };

    if (results[i] === "down") {
      const since = (before && before.downSince) || now.toISOString();
      const hours = (now - new Date(since)) / 36e5;
      const inGrace = before && before.status !== "offline" && hours < GRACE_HOURS;
      entry = { status: inGrace ? before.status : "offline", downSince: since };
    }

    members[m.url] = entry;
    console.log(`${entry.status.padEnd(10)} ${m.name}`);
  });

  const status = { checked: now.toISOString().slice(0, 10), members };
  fs.writeFileSync(STATUS_FILE,
    "// ♡ made automatically, no need to edit this ♡\n" +
    "var ringStatus = " + JSON.stringify(status, null, 2) + ";\n");
})();
