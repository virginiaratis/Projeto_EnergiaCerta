const $ = (id) => document.getElementById(id);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---------- mascote Faísca (SVG com 4 humores) ---------- */
const FACE = {
  happy: `<path d="M38 54q8-11 16 0M66 54q8-11 16 0" class="ln"/><path d="M44 68q16 24 32 0z" fill="#9b2335" stroke="#073b4c" stroke-width="3" stroke-linejoin="round"/>`,
  normal: `<circle cx="46" cy="54" r="6" fill="#073b4c"/><circle cx="74" cy="54" r="6" fill="#073b4c"/><path d="M46 70q14 12 28 0" class="ln"/>`,
  worried: `<circle cx="46" cy="56" r="6" fill="#073b4c"/><circle cx="74" cy="56" r="6" fill="#073b4c"/><path d="M36 44l20 5M84 44l-20 5" class="ln"/><path d="M48 78q12-10 24 0" class="ln"/>`,
  tired: `<path d="M36 56h20M64 56h20" class="ln"/><path d="M46 78q7-7 14 0t14 0" class="ln"/><path class="sweat" d="M94 34q-9 13 0 17q9-4 0-17z" fill="#4cc9f0" stroke="#073b4c" stroke-width="2.5"/>`,
};
const spark = (m = "happy") => `<svg viewBox="0 0 120 120" role="img" aria-label="Faísca, a mascote">
  <circle class="rays" cx="60" cy="60" r="44" fill="none" stroke="#F77F00" stroke-width="16" stroke-dasharray="11 11.6"/>
  <circle cx="60" cy="60" r="36" fill="#FFD166" stroke="#F77F00" stroke-width="4"/>
  <circle cx="36" cy="68" r="6" fill="#EF476F" opacity=".35"/><circle cx="84" cy="68" r="6" fill="#EF476F" opacity=".35"/>${FACE[m]}</svg>`;
$$("[data-spark]").forEach((e) => (e.innerHTML = spark(e.dataset.spark)));

function burst(host) {
  const em = ["⭐", "✨", "🎉", "💡", "🎈"];
  for (let i = 0; i < 16; i++) {
    const s = document.createElement("span");
    s.className = "confetti"; s.textContent = em[i % 5];
    s.style.setProperty("--dx", Math.random() * 500 - 250 + "px");
    s.style.setProperty("--dy", Math.random() * -300 - 30 + "px");
    host.appendChild(s); setTimeout(() => s.remove(), 1400);
  }
}

/* ---------- navegação por etapas ---------- */
const TABS = ["Boas-vindas", "Da luz à casa", "Painel da casa", "Desafio"];
$("tabs").innerHTML = TABS.map((t, i) => `<button data-go="${i}" aria-selected="${i === 0}">${i + 1}. ${t}</button>`).join("");
function go(n) {
  $$(".step").forEach((s, i) => s.classList.toggle("on", i === n));
  $$("#tabs button").forEach((b, i) => b.setAttribute("aria-selected", i === n));
  try { speechSynthesis.cancel(); } catch (e) {}
  scrollTo({ top: 0, behavior: "smooth" });
}
document.addEventListener("click", (e) => { const b = e.target.closest("[data-go]"); if (b) go(+b.dataset.go); });

/* ---------- etapa 2: fluxo da luz ---------- */
const MODES = {
  day: { msg: "Dia de sol! O Sol manda MUITAS bolinhas de luz. A bateria enche! 🔋", prod: 100, label: "muita luz", n: [6, 6, 6], dur: 3, bat: 1, mood: "happy" },
  cloudy: { msg: "Dia nublado! As nuvens seguram o Sol. Chegam POUCAS bolinhas de luz.", prod: 30, label: "pouca luz", n: [2, 2, 2], dur: 5, bat: 0.55, mood: "normal" },
  night: { msg: "Noite! Sem Sol, não nascem bolinhas novas. A casa usa a luz guardada na bateria.", prod: 0, label: "nenhuma (usando a bateria)", n: [0, 0, 3], dur: 4, bat: 0.25, mood: "worried" },
};
function setMode(k) {
  const m = MODES[k];
  $("scene").setAttribute("class", "scene " + k);
  $("balls").innerHTML = m.n.map((c, t) => Array.from({ length: c }, (_, i) =>
    `<circle class="ball" r="9"><animateMotion dur="${m.dur}s" begin="-${((i * m.dur) / c).toFixed(2)}s" repeatCount="indefinite"><mpath href="#t${t + 1}"/></animateMotion></circle>`).join("")).join("");
  const h = 70 * m.bat;
  $("batfill").setAttribute("y", 114 - h); $("batfill").setAttribute("height", h);
  $("batfill").style.fill = m.bat < 0.3 ? "#EF476F" : "#06D6A0";
  $("flow-msg").textContent = m.msg;
  $("flow-spark").innerHTML = spark(m.mood);
  $("prod").style.width = m.prod + "%";
  $("prod-txt").textContent = m.label;
  $$("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.mode === k));
}
$$("[data-mode]").forEach((b) => (b.onclick = () => setMode(b.dataset.mode)));
setMode("day");

/* ---------- etapa 3: painel de controle ---------- */
// [id, nome, gasto de energia]  — mude os números para deixar mais fácil ou mais difícil
const AP = [["ac", "Ar-condicionado", 30], ["shower", "Chuveiro", 35], ["tv", "TV da sala", 8],
  ["game", "Videogame", 12], ["fridge", "Geladeira", 10], ["light", "Luz da sala", 5]];
const IC = {
  ac: `<rect x="6" y="12" width="52" height="22" rx="7" fill="#fff" stroke="#073b4c" stroke-width="3.5"/><path d="M14 26h36" stroke="#118AB2" stroke-width="3.5" stroke-linecap="round"/><circle cx="48" cy="19" r="2.5" fill="#06D6A0"/><path d="M16 42q4 4 0 8M30 42q4 4 0 8M44 42q4 4 0 8" fill="none" stroke="#118AB2" stroke-width="3.5" stroke-linecap="round"/>`,
  shower: `<path d="M12 24Q32 2 52 24Z" fill="#118AB2" stroke="#073b4c" stroke-width="3.5" stroke-linejoin="round"/><path d="M32 8V3" stroke="#073b4c" stroke-width="3.5"/><path d="M18 34v6M28 36v10M38 34v8M48 36v6M22 48v6M42 48v8" stroke="#4cc9f0" stroke-width="3.5" stroke-linecap="round"/>`,
  tv: `<rect x="5" y="12" width="54" height="36" rx="7" fill="#118AB2" stroke="#073b4c" stroke-width="3.5"/><rect x="11" y="18" width="42" height="24" rx="4" fill="#bfe9ff"/><path d="M20 56h24M32 48v8" stroke="#073b4c" stroke-width="3.5" stroke-linecap="round"/><path d="M24 6l8 6 8-6" fill="none" stroke="#073b4c" stroke-width="3" stroke-linecap="round"/>`,
  game: `<rect x="4" y="18" width="56" height="30" rx="15" fill="#EF476F" stroke="#073b4c" stroke-width="3.5"/><path d="M18 26v14M11 33h14" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="43" cy="30" r="3.5" fill="#FFD166"/><circle cx="51" cy="36" r="3.5" fill="#06D6A0"/>`,
  fridge: `<rect x="16" y="4" width="32" height="56" rx="8" fill="#fff" stroke="#073b4c" stroke-width="3.5"/><path d="M16 26h32" stroke="#073b4c" stroke-width="3.5"/><path d="M22 14v6M22 33v10" stroke="#118AB2" stroke-width="3.5" stroke-linecap="round"/>`,
  light: `<path d="M32 4a18 18 0 0 0-9 33v7h18v-7A18 18 0 0 0 32 4z" fill="#FFD166" stroke="#073b4c" stroke-width="3.5" stroke-linejoin="round"/><path d="M25 50h14M27 57h10" stroke="#073b4c" stroke-width="3.5" stroke-linecap="round"/>`,
};
const S = { on: new Set(["fridge", "light"]), night: false, people: true };
$("ap").innerHTML = AP.map(([k, n, c]) =>
  `<button class="ap" data-k="${k}" aria-pressed="${S.on.has(k)}"><svg viewBox="0 0 64 64" aria-hidden="true">${IC[k]}</svg><b>${n}</b><span>${"⚡".repeat(Math.ceil(c / 12))}</span></button>`).join("");

let prevMood = "";
function upd(user) {
  const cap = S.night ? 45 : 80;                        // dia: energia do Sol; noite: só a bateria
  const load = [...S.on].reduce((s, k) => s + AP.find((a) => a[0] === k)[2], 0);
  const lvl = clamp(Math.round((1 - load / cap) * 100), 0, 100);
  const waste = S.people ? [] : AP.filter((a) => ["tv", "game", "light"].includes(a[0]) && S.on.has(a[0])).map((a) => a[1]);
  const mood = lvl < 30 ? "tired" : waste.length ? "worried" : lvl >= 60 ? "happy" : "normal";

  $("fill").style.width = lvl + "%";
  $("fill").style.background = lvl > 60 ? "#06D6A0" : lvl >= 30 ? "#FFD166" : "#EF476F";
  $("pct").textContent = lvl + "%";
  $("panel").classList.toggle("dark", S.night);
  $("crew").innerHTML = [0, 150, 260].map((h) => `<div class="spark sm" style="filter:hue-rotate(${h}deg)">${spark(mood)}</div>`).join("");

  let tip;
  if (waste.length) tip = `👀 Ninguém está na sala! Desligue: ${waste.join(", ")}. Aparelho ligado sem uso gasta energia à toa.`;
  else if (lvl === 0) tip = "😰 A energia acabou! Desligue primeiro o chuveiro ou o ar-condicionado: eles gastam MUITO.";
  else if (lvl < 30) tip = "😓 Está quase acabando! Desligue o que gasta muito, como o chuveiro e o ar-condicionado.";
  else if (S.night && lvl < 60) tip = "🌙 De noite a bateria é pequena. Use só o que precisa!";
  else if (lvl < 60) tip = "🙂 Está indo bem, mas dá para economizar mais. Que tal desligar algum aparelho?";
  else tip = load === 0 ? "🎉 Tudo desligado! Os trabalhadores estão de folga!" : "🎉 Uhuu! Energia de sobra e todo mundo feliz!";
  $("hint").textContent = tip;

  if (user && mood === "happy" && prevMood !== "happy") burst($("panel"));
  prevMood = mood;
}
$("ap").onclick = (e) => {
  const b = e.target.closest(".ap"); if (!b) return;
  const k = b.dataset.k;
  S.on.has(k) ? S.on.delete(k) : S.on.add(k);
  b.setAttribute("aria-pressed", S.on.has(k));
  upd(true);
};
$$("[data-t]").forEach((b) => (b.onclick = () => { S.night = b.dataset.t === "night"; $$("[data-t]").forEach((x) => x.setAttribute("aria-pressed", x === b)); upd(true); }));
$$("[data-p]").forEach((b) => (b.onclick = () => { S.people = b.dataset.p === "1"; $$("[data-p]").forEach((x) => x.setAttribute("aria-pressed", x === b)); upd(true); }));
upd(false);

/* ---------- etapa 4: quiz + medalha ---------- */
// a primeira resposta de cada lista é a certa (a ordem é embaralhada na tela)
const Q = [
  { e: "💡", q: "Você sai do quarto e deixa a luz acesa. O que acontece?", a: [["Gasta energia à toa", "💸"], ["Economiza energia", "🌿"], ["Nada acontece", "😴"]], f: "Apagar a luz ao sair economiza energia e dinheiro!" },
  { e: "📺", q: "A TV está desligada, mas ainda tem uma luzinha acesa. Ela está...", a: [["Gastando um pouquinho de energia", "🔴"], ["Gastando zero energia", "0️⃣"], ["Dormindo gostoso", "😴"]], f: "Isso se chama standby: o aparelho fica de olho, esperando você ligar." },
  { e: "☀️", q: "De onde vem a energia dos painéis solares?", a: [["Do Sol", "☀️"], ["Da Lua", "🌙"], ["Do chão", "🟤"]], f: "Os painéis pegam a luz do Sol e transformam em energia." },
  { e: "🔌", q: "Para que serve uma tomada inteligente?", a: [["Ajuda a desligar aparelhos esquecidos", "🔌"], ["Faz a comida", "🍳"], ["Toca música", "🎵"]], f: "Ela pode desligar sozinha o que ninguém está usando." },
  { e: "🌱", q: "Qual destas é uma energia limpa?", a: [["A energia do Sol", "🌞"], ["A fumaça do carro", "🚗"], ["O lixo queimado", "🔥"]], f: "A energia do Sol não suja o ar e nunca acaba!" },
  { e: "🔋", q: "Onde uma casa pode guardar a energia do Sol?", a: [["Na bateria", "🔋"], ["Na mochila", "🎒"], ["Na geladeira", "🧊"]], f: "A bateria guarda energia para usar de noite." },
];
const PRAISE = ["Muito bem! 🎉", "Acertou! 🌟", "Isso aí, craque! 🚀", "Você é demais! 🥳"];
const box = $("quiz-in");
let qi = 0, score = 0;
const shuffle = (a) => a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
const say = (t) => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = "pt-BR"; speechSynthesis.speak(u); } catch (e) {} };

function medal(color) {
  return `<svg viewBox="0 0 120 150" role="img" aria-label="Medalha de Inspetor Solar">
    <path d="M30 4h24l12 48H42z" fill="#EF476F" stroke="#073b4c" stroke-width="4" stroke-linejoin="round"/>
    <path d="M90 4H66l-12 48h24z" fill="#118AB2" stroke="#073b4c" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="60" cy="92" r="46" fill="${color}" stroke="#073b4c" stroke-width="5"/>
    <circle cx="60" cy="92" r="36" fill="none" stroke="#073b4c" stroke-width="3" stroke-dasharray="4 6"/>
    <polygon points="60,68 67,86 86,87 71,99 76,117 60,107 44,117 49,99 34,87 53,86" fill="#fff" stroke="#073b4c" stroke-width="3.5" stroke-linejoin="round"/></svg>`;
}
function draw() {
  if (qi >= Q.length) {
    const tier = score === Q.length ? ["Ouro", "#FFD166"] : score >= 4 ? ["Prata", "#dfe6ea"] : ["Bronze", "#e0985f"];
    box.innerHTML = `<div class="cert">${medal(tier[1])}
      <h3 class="kq-q">Medalha de Inspetor Solar — ${tier[0]}</h3>
      <p class="kq-msg">Você ganhou ${score} de ${Q.length} estrelas ${"⭐".repeat(score)}</p>
      <div class="name" id="nm">Inspetor(a) Solar</div>
      <input id="name" maxlength="22" placeholder="Digite seu nome aqui" aria-label="Seu nome">
      <button class="btn" id="again">Jogar de novo 🔁</button></div>`;
    $("name").oninput = (e) => ($("nm").textContent = e.target.value.trim() || "Inspetor(a) Solar");
    $("again").onclick = () => { qi = 0; score = 0; draw(); };
    if (score >= 4) burst($("quiz"));
    return;
  }
  const it = Q[qi], opts = shuffle(it.a.map(([t, ic], i) => ({ t, ic, ok: i === 0 })));
  box.innerHTML = `<div class="kq-top"><span>Pergunta ${qi + 1} de ${Q.length}</span><span>${"⭐".repeat(score)}</span></div>
    <div class="kq-main"><div class="spark sm" id="qs">${spark("normal")}</div>
      <div class="bubble"><span class="kq-emoji">${it.e}</span><p class="kq-q">${it.q}</p><button class="kq-listen" id="listen">🔊 Ouvir</button></div></div>
    <div class="kq-opts">${opts.map((o, i) => `<button class="kq-opt c${i}" data-ok="${o.ok}"><i>${o.ic}</i>${o.t}</button>`).join("")}</div>
    <div id="kq-fb" aria-live="polite"></div>`;
  $("listen").onclick = () => say(it.q + ". " + opts.map((o) => o.t).join(". Ou. "));
  $$(".kq-opt", box).forEach((b) => (b.onclick = () => {
    $$(".kq-opt", box).forEach((x) => { x.disabled = true; if (x.dataset.ok === "true") x.classList.add("right"); });
    const ok = b.dataset.ok === "true";
    if (ok) { score++; burst($("quiz")); } else b.classList.add("oops");
    $("qs").innerHTML = spark(ok ? "happy" : "worried");
    $("kq-fb").innerHTML = `<p class="kq-msg">${ok ? PRAISE[Math.floor(Math.random() * PRAISE.length)] : "Quase! A resposta certa está em verde 💚"}</p>
      <p class="kq-fact">💡 Você sabia? ${it.f}</p>
      <button class="btn" id="kq-next">${qi + 1 < Q.length ? "Próxima ➜" : "Ver minha medalha 🏅"}</button>`;
    $("kq-next").onclick = () => { try { speechSynthesis.cancel(); } catch (e) {} qi++; draw(); };
  }));
}
draw();