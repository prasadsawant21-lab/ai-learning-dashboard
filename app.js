(() => {
const L = window.LESSONS, X = window.EXTRAS, C = window.COURSE;
const KEY = "ai-leader-academy-v1";
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

// ---------- state ----------
const blank = () => ({ done:{}, quiz:{}, videos:{}, boss:{}, unlocked:{}, badges:{}, days:[], xp:0 });
let S = blank();
try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch(e) {}
function order(seed, n){ let h = 2166136261; for (const ch of seed) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  const a = [...Array(n).keys()]; for (let i = n-1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; const j = h % (i+1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e) {} };

const today = () => { const d = new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
function touchDay(){ const t = today(); if (!S.days.includes(t)) { S.days.push(t); S.days = S.days.slice(-400); } }
function streak(){
  const set = new Set(S.days); let n = 0; const d = new Date();
  if (!set.has(today())) d.setDate(d.getDate()-1);
  while (true) { const k = d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); if (set.has(k)) { n++; d.setDate(d.getDate()-1); } else break; }
  return n;
}
const levelOf = xp => { let i = 0; LEVELS.forEach((l,j) => { if (xp >= l.xp) i = j; }); return i; };

function award(n, why){
  const before = levelOf(S.xp);
  S.xp += n; touchDay(); checkBadges(); save(); hdr();
  toast(`+${n} XP · ${why}`);
  const after = levelOf(S.xp);
  if (after > before) setTimeout(() => popup("⬆️", "Level up!", `You're now <b>Level ${after+1}: ${LEVELS[after].name}</b>`), 700);
}

// ---------- step helpers ----------
const stepKey = (c, i) => c.id + ":" + i;
const isLesson = s => !!s.lesson;
const stepTitle = s => isLesson(s) ? L[s.lesson].title : s.t;
function stepXP(s){ return isLesson(s) ? XP.lesson : s.kind === "Mission" ? XP.mission : XP.course; }
function chapterStats(c){
  const total = c.steps.length; const d = c.steps.filter((s,i) => S.done[stepKey(c,i)]).length;
  return { total, d, pct: Math.round(d/total*100) };
}
function chapterUnlocked(c){
  if (c.always || c.n === 1 || S.unlocked[c.id]) return true;
  const prev = C.filter(x => !x.always && x.n < c.n).pop();
  return !prev || S.boss[prev.id] || chapterStats(prev).pct >= 50;
}
function allSteps(){ const a = []; C.forEach(c => c.steps.forEach((s,i) => a.push({c, s, i}))); return a; }
function nextUp(){
  for (const c of C) { if (!chapterUnlocked(c)) continue; for (let i = 0; i < c.steps.length; i++) if (!S.done[stepKey(c,i)]) return {c, s:c.steps[i], i}; }
  return null;
}
function lessonChapter(id){ for (const c of C) { const i = c.steps.findIndex(s => s.lesson === id); if (i > -1) return {c, i}; } return null; }
function lessonNumber(id){ return id[0] === "t" ? "T" + id.slice(1) : id.slice(1); }
function lessonLabel(id){ return (id[0] === "t" ? "Theory " : "Lesson ") + lessonNumber(id); }

// ---------- badges ----------
function checkBadges(){
  const got = [];
  const grant = (id) => { if (!S.badges[id]) { S.badges[id] = today(); got.push(id); } };
  const correct = Object.values(S.quiz).filter(v => v === 1).length;
  const vids = Object.keys(S.videos).length;
  const all = allSteps(); const doneN = all.filter(x => S.done[stepKey(x.c,x.i)]).length;
  if (Object.keys(S.done).some(k => { const [cid, i] = k.split(":"); const c = C.find(x => x.id === cid); return c && c.steps[+i] && c.steps[+i].lesson; })) grant("first");
  if (correct >= 20) grant("quiz20"); if (correct >= 60) grant("quiz60");
  if (vids >= 5) grant("video5");
  const st = streak(); if (st >= 3) grant("streak3"); if (st >= 7) grant("streak7");
  if (doneN >= all.length/2) grant("half"); if (doneN === all.length) grant("all");
  C.forEach(c => { if (S.boss[c.id]) grant(c.id); });
  if (got.length) setTimeout(() => {
    const id = got[got.length-1]; const b = badgeInfo(id);
    popup(b.icon, "Badge unlocked!", `<b>${b.name}</b><br><span class="muted">${b.desc}</span>`);
  }, 900);
}
function badgeInfo(id){
  const c = C.find(x => x.id === id);
  if (c) return { icon:c.badge.icon, name:c.badge.name, desc:`Pass the Chapter ${c.n} boss quiz` };
  return EXTRA_BADGES.find(b => b.id === id);
}

// ---------- UI bits ----------
let tT; function toast(m){ const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(tT); tT = setTimeout(() => t.classList.remove("show"), 1800); }
function popup(icon, title, body){
  $("#pop").innerHTML = `<div class="big">${icon}</div><h3 style="font-size:20px;margin:8px 0">${title}</h3><p>${body}</p><button class="btn wide" id="popok">Nice!</button>`;
  $("#overlay").classList.add("show"); $("#popok").onclick = () => $("#overlay").classList.remove("show");
}
function hdr(){ $("#xp").textContent = "⭐ " + S.xp; $("#streak").textContent = "🔥 " + streak(); }
const costPill = c => c ? `<span class="pill ${c==="Paid"?"paid":c==="Free"?"free":"audit"}">${c}</span>` : "";

// ---------- views ----------
function viewHome(){
  const li = levelOf(S.xp), lv = LEVELS[li], nx = LEVELS[li+1];
  const prog = nx ? Math.round((S.xp - lv.xp) / (nx.xp - lv.xp) * 100) : 100;
  const n = nextUp();
  let h = `<div class="card hero"><div class="lvl"><div><div class="sub">Level ${li+1}</div><div class="name">${lv.name}</div></div><div class="sub">${nx ? `${nx.xp - S.xp} XP to ${nx.name}` : "Max level!"}</div></div><div class="bar"><i style="width:${prog}%"></i></div></div>`;
  if (n) h += `<a class="card next" href="${n.s.lesson ? "#lesson/"+n.s.lesson : "#ch/"+n.c.id}"><span class="ico">${n.s.lesson ? "📖" : n.s.kind==="Mission" ? "🎯" : "🎓"}</span><span><span class="muted">Next up · Chapter ${n.c.n}</span><b>${esc(stepTitle(n.s))}</b></span><span class="go" style="margin-left:auto">›</span></a>`;
  h += `<h2>Your path</h2><div class="map">`;
  C.forEach(c => {
    const st = chapterStats(c), un = chapterUnlocked(c), done = !!S.boss[c.id];
    h += `<a class="node ${done?"done":""} ${un?"":"locked"}" href="#ch/${c.id}"><span class="disc">${un ? c.icon : "🔒"}</span><span class="meta"><span class="muted">Chapter ${c.n} · ${c.weeks}</span><h3>${esc(c.title)}</h3><div class="bar thin"><i style="width:${st.pct}%"></i></div></span><span class="pct">${done?"🏅":st.pct+"%"}</span></a>`;
  });
  h += `</div><p class="muted" style="text-align:center">Lessons are written by Claude · videos from YouTube · courses link to their providers.</p>`;
  return h;
}

function viewChapter(id){
  const c = C.find(x => x.id === id); if (!c) return viewHome();
  const st = chapterStats(c), un = chapterUnlocked(c);
  let h = `<div class="card hero"><div class="muted" style="color:#cfd3ff">Chapter ${c.n} · ${c.weeks}</div><h3 style="font-size:20px">${c.icon} ${esc(c.title)}</h3><p style="margin:6px 0 0;color:#dfe2ff">${esc(c.goal)}</p><div class="bar"><i style="width:${st.pct}%"></i></div><div class="sub" style="margin-top:6px;color:#cfd3ff">${st.d} of ${st.total} steps · milestone: ${c.badge.icon} ${c.badge.name}</div></div>`;
  if (!un) {
    h += `<div class="card"><b>🔒 Locked</b><p class="muted">Finish half of the previous chapter or pass its boss quiz to unlock this one.</p><button class="btn ghost" id="unlock">Unlock anyway</button></div>`;
  }
  c.steps.forEach((s,i) => {
    const k = stepKey(c,i), d = !!S.done[k];
    if (isLesson(s)) {
      const Lz = L[s.lesson], q = (X[s.lesson]||{}).quiz||[], v = (X[s.lesson]||{}).videos||[];
      h += `<a class="step ${d?"done":""}" href="#lesson/${s.lesson}"><span class="chk">${d?"✓":""}</span><span class="info"><span class="t">${lessonLabel(s.lesson)} · ${esc(Lz.title)}</span><br><span class="muted">${Lz.mins} min${v.length?` · ${v.length} video${v.length>1?"s":""}`:""} · ${q.length} questions</span> <span class="pill lesson">${s.lesson[0]==="t"?"Theory":"Lesson"}</span><span class="pill xp">+${XP.lesson} XP</span></span><span class="go">›</span></a>`;
    } else {
      const title = s.u ? `<a href="${s.u}" target="_blank" rel="noopener">${esc(s.t)} ↗</a>` : esc(s.t);
      h += `<div class="step ${d?"done":""}"><button class="chk" data-k="${k}" aria-label="Mark done">${d?"✓":""}</button><span class="info"><span class="t">${title}</span><br><span class="muted">${esc(s.n||"")}</span> <span class="pill">${s.kind}</span>${costPill(s.cost)}<span class="pill xp">+${stepXP(s)} XP</span></span></div>`;
    }
  });
  const pool = bossPool(c);
  if (pool.length >= 5) h += `<div class="card" style="margin-top:14px"><b>⚔️ Boss quiz</b><p class="muted">5 mixed questions from this chapter. Score 4 or more to earn the ${c.badge.name} and +${XP.boss} XP.${S.boss[c.id]?" <b>Passed ✓</b>":""}</p><a class="btn wide" href="#boss/${c.id}">${S.boss[c.id]?"Retake":"Start"} boss quiz</a></div>`;
  setTimeout(() => {
    document.querySelectorAll(".chk[data-k]").forEach(b => b.onclick = e => {
      e.preventDefault(); const k = b.dataset.k; const [cid, i] = k.split(":"); const s = C.find(x => x.id === cid).steps[+i];
      if (S.done[k]) { delete S.done[k]; save(); render(); }
      else { S.done[k] = today(); render(); award(stepXP(s), s.kind === "Mission" ? "Mission complete" : "Course done"); }
    });
    const u = $("#unlock"); if (u) u.onclick = () => { S.unlocked[c.id] = true; save(); render(); };
  });
  return h;
}

function bossPool(c){ const p = []; c.steps.forEach(s => { if (s.lesson) ((X[s.lesson]||{}).quiz||[]).forEach((q,j) => p.push({id:s.lesson, j, q})); }); return p; }

function videoBlock(lid, v, idx){
  const k = lid+":"+idx, seen = !!S.videos[k];
  return `<div class="video" data-yt="${v.id}"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg"><button aria-label="Play ${esc(v.t)}"></button></div>
  <div class="vmeta"><span><b>${esc(v.t)}</b><br><span class="muted">${esc(v.by)} · ${v.m} min · <a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">Open in YouTube ↗</a></span></span><button class="btn ghost" data-v="${k}" ${seen?"disabled":""}>${seen?"Watched ✓":`Mark watched +${XP.video}`}</button></div>`;
}

function viewLesson(id){
  const Lz = L[id]; if (!Lz) return viewHome();
  const loc = lessonChapter(id), ex = X[id] || {}, k = stepKey(loc.c, loc.i), done = !!S.done[k];
  let h = `<div class="muted">Chapter ${loc.c.n} · ${lessonLabel(id)} · ${Lz.mins} min read</div><h3 style="font-size:22px;margin:4px 0 12px">${esc(Lz.title)}</h3>`;
  h += `<div class="card lesson">${Lz.html}</div>`;
  if ((ex.videos||[]).length || (ex.links||[]).length) {
    h += `<h2>🎬 Watch for the broader picture</h2>`;
    (ex.videos||[]).forEach((v,i) => h += videoBlock(id, v, i));
    (ex.links||[]).forEach(l => h += `<a class="step" href="${l.u}" target="_blank" rel="noopener"><span class="chk">🔗</span><span class="info"><span class="t">${esc(l.t)}</span></span><span class="go">↗</span></a>`);
  }
  if ((Lz.check||[]).length) {
    h += `<h2>🃏 Flashcards <span class="muted">tap to flip</span></h2>`;
    Lz.check.forEach(([q,a]) => h += `<div class="flash"><div class="in"><div class="f">${esc(q)}</div><div class="b">${esc(a)}</div></div></div>`);
  }
  const quiz = ex.quiz || [];
  if (quiz.length) {
    h += `<h2>🎯 Practice <span class="muted">+${XP.quiz} XP per first-try correct answer</span></h2>`;
    quiz.forEach((q,j) => {
      const qk = id+":"+j, st = S.quiz[qk];
      h += `<div class="q card" data-q="${qk}"><div class="qt">${j+1}. ${esc(q[0])}</div>${order(qk, q[1].length).map(oi => `<button class="opt ${st!==undefined && oi===q[2]?"right":""}" data-o="${oi}" ${st!==undefined?"disabled":""}>${esc(q[1][oi])}</button>`).join("")}<div class="why">${st!==undefined?(st===1?"✅ ":"❌ ")+esc(q[3]):""}</div></div>`;
    });
  }
  const nxt = loc.c.steps.slice(loc.i+1).find(s => s.lesson);
  h += `<div class="row" style="margin-top:10px"><button class="btn wide" id="complete" ${done?"disabled":""}>${done?"Lesson complete ✓":`Complete lesson +${XP.lesson} XP`}</button>${nxt?`<a class="btn ghost wide" href="#lesson/${nxt.lesson}">Next: ${esc(L[nxt.lesson].title)} ›</a>`:`<a class="btn ghost wide" href="#ch/${loc.c.id}">Back to chapter ›</a>`}</div>`;
  setTimeout(() => {
    document.querySelectorAll(".video").forEach(el => el.querySelector("button").onclick = () => {
      el.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${el.dataset.yt}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="YouTube video"></iframe>`;
    });
    document.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { S.videos[b.dataset.v] = today(); b.disabled = true; b.textContent = "Watched ✓"; award(XP.video, "Video watched"); });
    document.querySelectorAll(".flash").forEach(f => f.onclick = () => f.classList.toggle("flip"));
    document.querySelectorAll(".q").forEach(box => box.querySelectorAll(".opt").forEach(b => b.onclick = () => {
      const qk = box.dataset.q, [lid, j] = qk.split(":"), q = X[lid].quiz[+j], pick = +b.dataset.o, ok = pick === q[2];
      S.quiz[qk] = ok ? 1 : 0;
      box.querySelectorAll(".opt").forEach(o => { const oi = +o.dataset.o; o.disabled = true; if (oi === q[2]) o.classList.add("right"); else if (oi === pick) o.classList.add("wrong"); });
      box.querySelector(".why").textContent = (ok ? "✅ " : "❌ ") + q[3];
      if (ok) award(XP.quiz, "Correct!"); else { touchDay(); save(); toast("Not quite — read why below"); }
      checkBadges(); save();
    }));
    const cb = $("#complete"); if (cb && !done) cb.onclick = () => { S.done[k] = today(); cb.disabled = true; cb.textContent = "Lesson complete ✓"; award(XP.lesson, "Lesson complete"); };
  });
  return h;
}

let boss = null;
function viewBoss(id){
  const c = C.find(x => x.id === id); if (!c) return viewHome();
  const pool = bossPool(c);
  if (!boss || boss.id !== id) { boss = { id, qs: pool.sort(() => Math.random() - .5).slice(0,5), i:0, score:0, answered:false }; }
  if (boss.i >= boss.qs.length) {
    const pass = boss.score >= 4, first = pass && !S.boss[c.id];
    let h = `<div class="card" style="text-align:center"><div style="font-size:56px">${pass?"🏆":"💪"}</div><h3 style="font-size:22px">${boss.score} / ${boss.qs.length}</h3><p>${pass?`You beat the Chapter ${c.n} boss!`:"Score 4 or more to pass. Review the lessons and try again."}</p><div class="row"><a class="btn ghost wide" href="#ch/${c.id}">Back to chapter</a><button class="btn wide" id="again">Try again</button></div></div>`;
    setTimeout(() => {
      $("#again").onclick = () => { boss = null; render(); };
      if (first) { S.boss[c.id] = today(); award(XP.boss, c.badge.name); }
    });
    return h;
  }
  const it = boss.qs[boss.i], q = it.q;
  let h = `<div class="muted">⚔️ Chapter ${c.n} boss · question ${boss.i+1} of ${boss.qs.length} · score ${boss.score}</div><div class="bar thin" style="margin:8px 0 16px"><i style="width:${boss.i/boss.qs.length*100}%"></i></div>`;
  h += `<div class="q card"><div class="qt">${esc(q[0])}</div>${order(it.id+":"+it.j+":"+Date.now(), q[1].length).map(oi => `<button class="opt" data-o="${oi}">${esc(q[1][oi])}</button>`).join("")}<div class="why"></div></div><button class="btn wide" id="bnext" hidden>Next ›</button>`;
  setTimeout(() => {
    document.querySelectorAll(".opt").forEach(b => b.onclick = () => {
      const pick = +b.dataset.o, ok = pick === q[2]; if (ok) boss.score++;
      document.querySelectorAll(".opt").forEach(o => { const oi = +o.dataset.o; o.disabled = true; if (oi === q[2]) o.classList.add("right"); else if (oi === pick) o.classList.add("wrong"); });
      $(".why").textContent = (ok ? "✅ " : "❌ ") + q[3]; $("#bnext").hidden = false;
    });
    $("#bnext").onclick = () => { boss.i++; render(); };
  });
  return h;
}

function viewBadges(){
  const ids = C.map(c => c.id).concat(EXTRA_BADGES.map(b => b.id));
  const got = ids.filter(i => S.badges[i]).length;
  let h = `<div class="card hero"><h3 style="font-size:20px">🏅 Milestones</h3><p style="margin:4px 0 0;color:#dfe2ff">${got} of ${ids.length} badges earned</p></div><div class="badges">`;
  ids.forEach(i => { const b = badgeInfo(i), g = !!S.badges[i]; h += `<div class="badge ${g?"got":""}"><div class="i">${b.icon}</div><b>${esc(b.name)}</b><span class="muted">${esc(b.desc)}</span>${g?`<div class="muted">Earned ${S.badges[i]}</div>`:""}</div>`; });
  h += `</div><h2>Levels</h2><div class="card">${LEVELS.map((l,i) => `<div class="row" style="justify-content:space-between;padding:6px 0;${S.xp>=l.xp?"":"opacity:.5"}"><span>${S.xp>=l.xp?"✅":"⬜"} Level ${i+1} · ${l.name}</span><span class="muted">${l.xp} XP</span></div>`).join("")}</div>`;
  return h;
}

function viewMe(){
  const all = allSteps(), doneN = all.filter(x => S.done[stepKey(x.c,x.i)]).length;
  const correct = Object.values(S.quiz).filter(v => v === 1).length, answered = Object.keys(S.quiz).length;
  let h = `<div class="card"><h3>Your stats</h3><div class="kpis" style="margin-top:10px"><div class="kpi"><b>${S.xp}</b><span class="muted">XP</span></div><div class="kpi"><b>${doneN}/${all.length}</b><span class="muted">Steps</span></div><div class="kpi"><b>${streak()}</b><span class="muted">Day streak</span></div><div class="kpi"><b>${correct}/${answered}</b><span class="muted">Correct</span></div><div class="kpi"><b>${Object.keys(S.videos).length}</b><span class="muted">Videos</span></div><div class="kpi"><b>${S.days.length}</b><span class="muted">Active days</span></div></div></div>`;
  h += `<div class="card"><h3>📲 Install as an app</h3><p class="muted">On Android Chrome: tap ⋮ then <b>Add to Home screen</b> or <b>Install app</b>. It opens full-screen and works offline (videos need internet).</p><button class="btn" id="install" hidden>Install now</button></div>`;
  h += `<div class="card"><h3>🔄 Move progress to another device</h3><p class="muted">Progress is saved on this device only. Copy this code, then paste it on your other device.</p><textarea id="code" readonly>${btoa(unescape(encodeURIComponent(JSON.stringify(S))))}</textarea><div class="row" style="margin-top:8px"><button class="btn ghost" id="copy">Copy code</button></div><textarea id="paste" placeholder="Paste a code here to load progress" style="margin-top:12px"></textarea><div class="row" style="margin-top:8px"><button class="btn ghost" id="load">Load progress</button><button class="btn ghost" id="reset" style="color:var(--bad)">Reset all</button></div></div>`;
  h += `<p class="muted" style="text-align:center">Lessons and quizzes written by Claude. Videos belong to their YouTube creators; courses belong to their providers. Prices as listed at time of writing — check each provider before paying.</p>`;
  setTimeout(() => {
    $("#copy").onclick = () => { const t = $("#code"); t.select(); try { navigator.clipboard.writeText(t.value); } catch(e) { document.execCommand("copy"); } toast("Code copied"); };
    $("#load").onclick = () => { try { S = Object.assign(blank(), JSON.parse(decodeURIComponent(escape(atob($("#paste").value.trim()))))); save(); hdr(); toast("Progress loaded"); render(); } catch(e) { toast("That code didn't work"); } };
    $("#reset").onclick = () => { if (confirm("Reset all progress on this device?")) { S = blank(); save(); hdr(); render(); } };
    if (deferred) { const b = $("#install"); b.hidden = false; b.onclick = async () => { deferred.prompt(); deferred = null; b.hidden = true; }; }
  });
  return h;
}

// ---------- router ----------
function render(){
  const [r, a] = (location.hash.slice(1) || "home").split("/");
  let html, title = "AI Leader Academy", back = false;
  if (r === "ch") { html = viewChapter(a); const c = C.find(x => x.id === a); title = c ? `Chapter ${c.n}` : title; back = "#home"; }
  else if (r === "lesson") { html = viewLesson(a); const loc = lessonChapter(a); title = loc ? `Chapter ${loc.c.n} · Lesson` : title; back = loc ? "#ch/"+loc.c.id : "#home"; }
  else if (r === "boss") { html = viewBoss(a); title = "Boss quiz"; back = "#ch/"+a; }
  else if (r === "badges") html = viewBadges();
  else if (r === "me") html = viewMe();
  else html = viewHome();
  if (r !== "boss") boss = null;
  $("#view").innerHTML = html; $("#brand").textContent = title;
  const b = $("#back"); b.hidden = !back; b.onclick = () => { location.hash = back; };
  document.querySelectorAll(".tabs a").forEach(t => t.classList.toggle("on", t.dataset.tab === (["badges","me"].includes(r) ? r : "home")));
  hdr();
}
window.addEventListener("hashchange", () => { render(); window.scrollTo(0,0); });
let deferred = null;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferred = e; });
if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
checkBadges(); save(); render();
})();
