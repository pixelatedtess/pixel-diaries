// ♡ girlblogger webring checker: runs on github, not on your blog ♡
const fs = require("fs");
const vm = require("vm");

const MEMBERS_FILE = "girlblogger-members.js";
const STATUS_FILE  = "girlblogger-status.js";
const WIDGET       = /girlblogger-widget\.js/i;
const GRACE_HOURS  = 20;             // how long a working site can be down before it's hidden
const PAUSE        = 4000;           // wait between blogs (4 seconds)
const RETRY_WAITS  = [30000, 60000]; // wait before the 2nd and 3rd try

function load(file) {
  const box = {};
  vm.runInNewContext(fs.readFileSync(file, "utf8"), box);
  return box;
}

const wait = ms => new Promise(r => setTimeout(r, ms));

// returns "ok", "no-widget", "down" or "blocked"
async function check(m) {
  if (m.alwaysShow) return "ok";
  const page = new URL(m.widgetPage || m.url);
  page.searchParams.delete("m"); // blogger's mobile version can hide gadgets

  let result = "down";
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(page, {
        signal: AbortSignal.timeout(20000),
        headers: { "User-Agent": "Mozilla/5.0 (compatible; girlblogger-webring-checker)" }
      });
      if (res.ok) return WIDGET.test(await res.text()) ? "ok" : "no-widget";
      // 429 = "too many requests", which doesn't mean the blog is offline
      result = res.status === 429 ? "blocked" : "down";
      console.log(`${m.name}: error ${res.status}, try ${attempt}`);
    } catch (e) {
      result = "down";
      console.log(`${m.name}: ${e.message}, try ${attempt}`);
    }
    if (attempt < 3) await wait(RETRY_WAITS[attempt - 1]);
  }
  return result;
}

(async () => {
  const { ringMembers } = load(MEMBERS_FILE);
  let old = {};
  if (fs.existsSync(STATUS_FILE)) {
    old = (load(STATUS_FILE).ringStatus || {}).members || {};
  }

  // one blog at a time, so blogger doesn't block us
  const results = [];
  for (const m of ringMembers) {
    if (results.length) await wait(PAUSE);
    results.push(await check(m));
  }

  if (results.length && results.every(r => r === "down" || r === "blocked")) {
    console.log("couldn't reach any site, so it's probably our connection. nothing changed.");
    return;
  }

  const now = new Date();
  const members = {};

  ringMembers.forEach((m, i) => {
    const before = old[m.url];
    let entry = { status: results[i] };

    if (results[i] === "blocked") {
      // we learned nothing, so don't call the blog offline
      const noWidget = before && before.status === "no-widget";
      entry = { status: noWidget ? "no-widget" : "ok" };
    } else if (results[i] === "down") {
      const since = (before && before.downSince) || now.toISOString();
      const hours = (now - new Date(since)) / 36e5;
      const inGrace = before && before.status !== "offline" && hours < GRACE_HOURS;
      entry = { status: inGrace ? before.status : "offline", downSince: since };
    }

    members[m.url] = entry;
    const note = results[i] === "blocked" ? " (blocked, couldn't check)" : "";
    console.log(`${entry.status.padEnd(10)} ${m.name}${note}`);
  });

  const status = { checked: now.toISOString().slice(0, 10), members };
  fs.writeFileSync(STATUS_FILE,
    "// ♡ made automatically, no need to edit this ♡\n" +
    "var ringStatus = " + JSON.stringify(status, null, 2) + ";\n");
})();
