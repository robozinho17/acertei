/* acertei. | o jogo
   Telas: abertura > perguntas > abrir o pacote > resultado
   Modos: outro (presente pra alguém) | eu (sobre mim) | desafio (amigo adivinha) | quiz (qualquer arquivo de quizzes/)
   Endereços diretos, bons pra bio e stories:
     #pra-mae  #pra-pai ... começa direto naquela pessoa     #eu   #slug-do-quiz
     #d-...  desafio que alguém mandou                       #i-...  indireta que alguém mandou      */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const palco = $("#palco"), voo = $("#voo");
  const calmo = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const espera = (ms) => new Promise((ok) => setTimeout(ok, calmo() ? 0 : ms));
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const Mai = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  const CHAVES = Object.keys(PERFIS);

  let E = novo();
  function novo(x = {}) { return { modo: "outro", rel: null, nome: "", i: 0, resp: [], alvo: null, vez: 0, quiz: null, ...x }; }
  let tela = "abertura", preso = false;

  /* ---------- texto ---------- */
  function trocar(t) {
    const p = PESSOAS[E.rel] || PESSOAS.colega, n = E.nome.trim(), des = E.modo === "desafio" || E.modo === "indireta";
    const nome = n || (E.modo === "eu" ? "você" : p.nome);
    const denome = n ? "de " + n : { f: "da ", m: "do " }[p.g] ? { f: "da ", m: "do " }[p.g] + p.nome : "dessa pessoa";
    const v = {
      nome, Nome: Mai(nome), denome,
      ela: des ? nome : { f: "ela", m: "ele", n: "essa pessoa" }[p.g],
      dela: des ? denome : { f: "dela", m: "dele", n: "dessa pessoa" }[p.g],
      voc: n || p.voc
    };
    return t.replace(/\{(\w+)\}/g, (m, k) => v[k] ?? m);
  }
  const Q = () => QUIZZES.find((q) => q.slug === E.quiz);
  const perguntas = () => ({ outro: [...CENAS, PERTO, SENTIR, BOLSO], eu: CENAS, desafio: CENAS }[E.modo] || Q().perguntas);
  const enunciado = (q) => trocar(q.q || (E.modo === "eu" && q.eu) || q.outro);

  /* ---------- conta: respostas viram perfil ---------- */
  function ordem(cenas, resp) {
    const t = {}, ult = {};
    cenas.forEach((q, k) => {
      const o = q.op[resp[k]]; if (!o || !o.p) return;
      for (const a in o.p) { t[a] = (t[a] || 0) + o.p[a]; if (o.p[a] > 1) ult[a] = k; }
    });
    return Object.keys(t).sort((a, b) => t[b] - t[a] || (ult[b] ?? -1) - (ult[a] ?? -1));
  }
  const LONGE = ["colega", "sogra", "sogro"];
  /* as três respostas sobre "vocês dois" vêm depois das cenas */
  const nosDois = (resp) => { const n = CENAS.length; return { perto: PERTO.op[resp[n]]?.v || 2, sentir: SENTIR.op[resp[n + 1]], faixa: BOLSO.op[resp[n + 2]]?.v || 2 }; };
  const frase = (o, perto) => perto < 3 ? o.l : o.t;
  function escolher(resp, { faixa = 0, sentir = null, perto = 0, rel = "" } = {}) {
    const [a1, a2, a3] = ordem(CENAS, resp), g = PESSOAS[rel]?.g;
    const longe = perto === 1 || (LONGE.includes(rel) && perto < 3);
    const clima = (x) => !sentir ? 0 : x.r.reduce((s, k) => s + (sentir.r[k] || 0), 0) + Object.keys(sentir.p).reduce((s, k) => s + (x.p[k] ? sentir.p[k] : 0), 0)
      + (perto === 4 && x.intimo ? 4 : 0) + (perto < 3 && x.r.includes("util") ? 3 : 0);   // sem intimidade, útil erra menos
    const pts = (x) => (x.p[a1] || 0) * 12 + (x.p[a2] || 0) * 5 + (x.p[a3] || 0) * 2 + clima(x)
      + (faixa ? (x.f === faixa ? 20 : x.f === faixa - 1 ? 8 : -4 * (faixa - x.f)) : 0);
    const pode = PRESENTES.filter((x) => !(faixa && x.f > faixa) && !(longe && x.intimo) && !(x.so && g && g !== x.so))
      .map((x) => ({ ...x, s: pts(x) })).sort((a, b) => b.s - a.s);
    // o que você quer que a pessoa sinta desempata, mas o nº 1 tem que ter a cara dela
    const um = pode.findIndex((x) => (x.p[a1] || 0) >= 2 && (!faixa || x.f >= faixa - 1)); if (faixa && um > 0) pode.unshift(...pode.splice(um, 1));
    let quatro;
    if (faixa) quatro = pode.slice(0, 4);
    else quatro = [3, 1, 2, 4].map((f) => pode.find((x) => x.f === f));           // do barato ao sonho
    const resto = pode.filter((x) => !quatro.includes(x));
    // a surpresa vem de outro lado da pessoa, não do perfil principal
    const surpresa = resto.find((x) => (x.p[a2] || 0) >= 2 && (x.p[a1] || 0) < 2 && x.r.includes("surpresa"))
      || resto.find((x) => (x.p[a2] || 0) >= 2) || resto[0];
    return [...quatro, { ...surpresa, surpresa: 1 }];
  }
  /* a disputa: quantos presentes ainda podem ser "o" presente, com o que já foi respondido.
     Conta de verdade, testando as respostas que faltam (no começo, uma amostra bem espalhada delas) */
  function naDisputa(resp) {
    if (!resp.length) return PRESENTES.length;
    const falta = perguntas().slice(resp.length).map((q) => q.op.length), tot = falta.reduce((a, b) => a * b, 1), s = new Set();
    let salto = Math.ceil(tot / 1700); while (salto > 1 && [2, 3, 5].some((d) => salto % d === 0)) salto++;
    for (let i = 0; i < tot; i += salto) { let x = i; const r = [...resp]; falta.forEach((n) => { r.push(x % n); x = Math.floor(x / n); }); s.add(escolher(r, { rel: E.rel, ...nosDois(r) })[0].id); }
    return s.size;
  }
  /* por que esse presente: só com o que a pessoa respondeu */
  function porque(x) {
    const { sentir, perto } = nosDois(E.resp);
    const a = CENAS.map((q, k) => q.op[E.resp[k]]).filter(Boolean).map((o) => ({ o, v: Object.keys(o.p).reduce((s, z) => s + o.p[z] * (x.p[z] || 0), 0) }))
      .filter((c) => c.v >= 3).sort((m, n) => n.v - m.v).slice(0, 2).map((c) => c.o.prova);
    if (sentir && x.r.some((r) => sentir.r[r] >= 18)) a.splice(1, 1, `Passa o recado: “${frase(sentir, perto)}”.`);
    return a.length ? a : ["Sai do óbvio e mostra que você pensou no assunto."];
  }
  /* ---------- lojas: link do produto quando existe, busca quando não ---------- */
  const comTag = (u) => { if (!CONFIG.tagAmazon) return u; try { const x = new URL(u); x.searchParams.set("tag", CONFIG.tagAmazon); return x.href; } catch { return u; } };
  const mais1 = (t) => encodeURIComponent(t).replace(/%20/g, "+");
  const LOJAS = [
    { id: "amazon", nome: "Amazon",        link: (u) => comTag(u), busca: (b) => comTag("https://www.amazon.com.br/s?k=" + mais1(b)), paga: () => !!CONFIG.tagAmazon },
    { id: "ml",     nome: "Mercado Livre", link: (u) => u, busca: (b) => "https://lista.mercadolivre.com.br/" + encodeURIComponent(b.replace(/ /g, "-")), paga: (u) => /meli\.la/.test(u || "") },
    { id: "shopee", nome: "Shopee",        link: (u) => u, busca: (b) => "https://shopee.com.br/search?keyword=" + encodeURIComponent(b), paga: (u) => /\/\/s\.shopee/.test(u || "") }
  ];
  /* primeiro as lojas com o produto escolhido a dedo, depois as que só têm busca */
  const genero = () => PESSOAS[E.rel]?.g || "", dele = (v) => v && typeof v === "object" ? v[genero()] || "" : v || "";   // produto que muda pra ela e pra ele
  function lojas(x) {
    const c = LINKS[x.id] || {}, l = { amazon: dele(c.amazon), ml: dele(c.ml), shopee: dele(c.shopee) }, b = x.b + (x.fm ? { f: " feminino", m: " masculino" }[genero()] || "" : ""), t = LOJAS.map((j) => ({ id: j.id, nome: j.nome, certo: !!l[j.id], paga: j.paga(l[j.id]), url: l[j.id] ? j.link(l[j.id]) : j.busca(b) }));
    const ok = CONFIG.soComComissao ? t.filter((j) => j.paga) : t;
    return (ok.length ? ok : t.slice(0, 1)).sort((p, q) => q.certo * 2 + q.paga - p.certo * 2 - p.paga);
  }
  const temComissao = () => LOJAS.some((j) => PRESENTES.some((x) => [LINKS[x.id]?.[j.id]].flatMap((v) => v && typeof v === "object" ? Object.values(v) : v).some((u) => j.paga(u))));
  const avisoAfiliado = () => "Links de afiliado: se você comprar por eles, o acertei. ganha uma comissão e o preço não muda pra você." + (CONFIG.tagAmazon ? " Como participante do Programa de Associados da Amazon, somos remunerados pelas compras qualificadas efetuadas." : "");
  const aLoja = (x, j, classe, dentro) => `<a class="${classe}" draggable="false" data-loja="${j.id}-${x.id}" href="${esc(j.url)}" target="_blank" rel="noopener${j.paga ? " sponsored" : ""}">${dentro}</a>`;
  function botoesLoja(x, forte = "") {
    const [p, ...r] = lojas(x);
    return aLoja(x, p, "bt" + forte, `Ver ${p.id === "ml" ? "no" : "na"} ${p.nome}`) + (r.length ? `<p class="outras">Tem parecido ${r.map((j) => aLoja(x, j, "", "na " + j.nome)).join(" ou ")}</p>` : "");
  }
  const PRECO = ["", "até R$ 60", "de R$ 60 a R$ 120", "de R$ 120 a R$ 250", "de R$ 250 a R$ 500", "mais de R$ 500"];

  /* ---------- medir: explicação e lista em MEDIR.md. Sem código no CONFIG, nada sai do aparelho ---------- */
  const noAr = () => { try { return !!CONFIG.endereco && location.protocol === "https:" && new URL(CONFIG.endereco).host === location.host; } catch { return false; } };   // teste e prévia não contam
  let naFila = []; const medido = window.MEDIDO = [];   // MEDIDO: digitar no console mostra o que foi contado nesta visita
  function medir(ev) {
    medido.push(ev); if (!CONFIG.goatcounter || !noAr()) return;
    if (!window.goatcounter?.count) return naFila.push(ev);   // o contador ainda está carregando: guarda e manda depois
    try { window.goatcounter.count({ path: ev, title: ev, event: true }); } catch { /* segue o jogo */ }
  }
  /* funil do presente: cada passo conta uma vez por jogo. O 4 é o nosso lead: clicou pra ver o presente na loja */
  let passos = new Set();
  const passo = (n) => { if ((!["outro", "eu"].includes(E.modo) && n !== PASSO.loja) || passos.has(n)) return; passos.add(n); medir("funil/" + n); };
  const PASSO = { comecou: "1-comecou", fim: "2-respondeu-tudo", viu: "3-viu-o-presente", loja: "4-clicou-na-loja" };
  const foiPraLoja = (id) => { medir("loja/" + id); pixel("Lead", { content_name: id }); passo(PASSO.loja); };
  if (CONFIG.goatcounter && noAr()) {
    window.goatcounter = { path: location.pathname };
    const s = document.createElement("script");
    s.async = true; s.src = "https://gc.zgo.at/count.js"; s.dataset.goatcounter = `https://${CONFIG.goatcounter}.goatcounter.com/count`;
    s.onload = () => { const f = naFila; naFila = []; f.forEach((ev) => { medido.splice(medido.indexOf(ev), 1); medir(ev); }); };
    document.head.append(s);
  }

  /* pixel da Meta: só no endereço de verdade (CONFIG.endereco) e só se a pessoa não desligou.
     Link de desafio e de indireta traz nome e respostas depois do #, e o pixel lê o endereço: nesses ele só entra depois de limpar. */
  const semPixel = () => { try { return localStorage.getItem("acertei_sempixel") === "1"; } catch { return false; } };
  const temPixel = () => !!CONFIG.pixelMeta && noAr();
  function pixel(ev, dados) { if (window.fbq && !semPixel() && !location.hash) window.fbq("track", ev, dados); }
  function ligaPixel() {
    if (window.fbq || !temPixel() || semPixel() || location.hash) return;
    const n = window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    window._fbq = n; n.push = n; n.loaded = true; n.version = "2.0"; n.queue = []; n.disablePushState = true;
    const s = document.createElement("script"); s.async = true; s.src = "https://connect.facebook.net/en_US/fbevents.js"; document.head.append(s);
    n("set", "autoConfig", false, CONFIG.pixelMeta);   // sem evento automático de clique: o Lead vai manual, uma vez só
    n("init", CONFIG.pixelMeta); n("track", "PageView");
  }
  ligaPixel();
  const avisoPixel = () => !temPixel() ? "" : `<p class="aviso-pixel">${semPixel() ? "Cookies de anúncio desligados." : `Usamos cookies da Meta pra medir anúncios. Suas respostas não vão junto. <button type="button" data-sempixel>Desligar</button>`}</p>`;
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-sempixel]"); if (!b) return; try { localStorage.setItem("acertei_sempixel", "1"); } catch { /* ok */ } b.parentNode.textContent = "Cookies de anúncio desligados."; });

  /* ---------- som e toque ---------- */
  let audio = null, chiado = null, comSom = false;
  try { comSom = localStorage.getItem("acertei_som") === "1"; } catch { /* sem armazenamento */ }
  const liga = () => { audio ||= new (window.AudioContext || window.webkitAudioContext)(); if (audio.state !== "running") audio.resume().catch(() => {}); return audio; };
  /* saiu do site (abriu o WhatsApp, a loja, atendeu ligação): o celular pausa o som e às vezes não devolve.
     Então joga fora o som antigo ao sair e monta outro no primeiro toque da volta */
  const soltaSom = () => { const a = audio; audio = chiado = null; a?.close().catch(() => {}); };
  document.addEventListener("visibilitychange", () => { if (document.hidden) soltaSom(); });
  addEventListener("pagehide", soltaSom);
  ["pointerdown", "pointerup", "click", "keydown"].forEach((t) => addEventListener(t, () => { if (comSom) liga(); }, { capture: true, passive: true }));
  function nota(f, t = 0, d = .12, v = .07, tipo = "triangle", ate = 1.5) {
    if (!comSom) return; liga();
    const o = audio.createOscillator(), g = audio.createGain(), i = audio.currentTime + t;
    o.type = tipo; o.frequency.setValueAtTime(f, i); o.frequency.exponentialRampToValueAtTime(f * ate, i + d * .6);
    g.gain.setValueAtTime(v, i); g.gain.exponentialRampToValueAtTime(.0001, i + d);
    o.connect(g).connect(audio.destination); o.start(i); o.stop(i + d);
  }
  /* sopro, papel, chiado: ruído passando por um filtro que vai de f até f * ate */
  function sopro(f, t = 0, d = .2, v = .08, ate = 1) {
    if (!comSom) return; liga();
    if (!chiado) { chiado = audio.createBuffer(1, audio.sampleRate, audio.sampleRate); const x = chiado.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; }
    const o = audio.createBufferSource(), q = audio.createBiquadFilter(), g = audio.createGain(), i = audio.currentTime + t;
    o.buffer = chiado; q.type = "bandpass"; q.Q.value = .9; q.frequency.setValueAtTime(f, i); q.frequency.exponentialRampToValueAtTime(f * ate, i + d);
    g.gain.setValueAtTime(.0001, i); g.gain.exponentialRampToValueAtTime(v, i + d * .25); g.gain.exponentialRampToValueAtTime(.0001, i + d);
    o.connect(q).connect(g).connect(audio.destination); o.start(i, Math.random() * .3, d + .05);
  }
  /* cada jeito de ser tem o seu barulhinho, tocado na hora de responder */
  const JEITO = {
    cuida:      () => { sopro(2200, 0, .16, .09, .6); sopro(2200, .2, .16, .09, .6); nota(784, .36, .3, .05, "sine", 1); },   // vassoura e pronto
    aconchego:  () => { nota(392, 0, .4, .07, "sine", .72); nota(262, .2, .5, .06, "sine", .72); },                       // bocejo
    chef:       () => { sopro(5200, 0, .5, .09, .8); nota(1318, .3, .45, .04, "sine", 1); },                              // panela e sininho
    pratico:    () => [0, .13].forEach((t) => { nota(210, t, .08, .13, "square", .5); sopro(1400, t, .05, .1); }),        // toc toc
    cafe:       () => [0, .09, .18, .27].forEach((t, k) => nota(230 + k * 45, t, .1, .1, "sine", 1.9)),                   // café caindo na xícara
    estilo:     () => [1568, 2093, 2637, 3136].forEach((f, k) => nota(f, k * .06, .3, .03, "sine", 1)),                   // brilho
    explorador: () => { sopro(400, 0, .5, .13, 6); nota(523, .25, .25, .05, "triangle", 1.5); },                          // vento
    humor:      () => [0, .12, .24].forEach((t, k) => nota(330 + k * 60, t, .13, .08, "triangle", 1.9)),                  // mola
    cultura:    () => { sopro(3200, 0, .13, .1, .5); sopro(2600, .15, .2, .1, 1.7); }                                     // página virando
  };
  const barulho = (o) => { const k = Object.keys(o.p || {}).sort((x, y) => o.p[y] - o.p[x])[0]; if (JEITO[k]) JEITO[k](); else sopro(900, 0, .16, .08, 2); };
  const plop = () => { nota(300 + E.i * 45); navigator.vibrate?.(8); };
  const passa = () => sopro(700, 0, .22, .12, 3.2);
  const clique = () => { nota(150, 0, .06, .14, "square", .5); sopro(2600, 0, .04, .1); };
  const festa = () => { [523, 659, 784, 1046].forEach((f, k) => nota(f, k * .08, .3, .06)); navigator.vibrate?.([12, 40, 18]); };
  const estouro = () => { sopro(500, 0, .3, .2, 5); for (let k = 0; k < 7; k++) sopro(2400 + k * 350, .12 + k * .07 + Math.random() * .04, .05, .07); };
  const btSom = $("#som");
  const semEscolha = () => { try { return localStorage.getItem("acertei_som") === null; } catch { return false; } };
  const pintaSom = () => { btSom.classList.toggle("convida", tela === "abertura" && semEscolha()); btSom.setAttribute("aria-pressed", comSom); btSom.setAttribute("aria-label", comSom ? "Desligar os sons" : "Ligar os sons"); };
  btSom.onclick = () => { comSom = !comSom; try { localStorage.setItem("acertei_som", comSom ? "1" : "0"); } catch { /* ok */ } pintaSom(); if (comSom) festa(); };
  pintaSom();

  /* ---------- pacote vivo: os olhos seguem o dedo ---------- */
  let alvoX = 0, alvoY = 0, ox = 0, oy = 0, girando = false;
  addEventListener("pointermove", olhar, { passive: true });
  addEventListener("pointerdown", olhar, { passive: true });
  function olhar(e) { alvoX = e.clientX; alvoY = e.clientY; if (!girando && !calmo()) { girando = true; requestAnimationFrame(mexeOlhos); } }
  function mexeOlhos() {
    const vis = $$(".pacote.vivo");
    let falta = 0;
    const caixas = vis.map((s) => s.getBoundingClientRect());
    vis.forEach((s, k) => {
      const b = caixas[k], dx = alvoX - (b.left + b.width / 2), dy = alvoY - (b.top + b.height * .56), d = Math.hypot(dx, dy) || 1, f = Math.min(1, d / 160) * 5;
      const tx = dx / d * f, ty = dy / d * f;
      if (k === 0) { ox += (tx - ox) * .18; oy += (ty - oy) * .18; falta = Math.abs(tx - ox) + Math.abs(ty - oy); }
      $$(".pupila", s).forEach((p) => p.setAttribute("transform", `translate(${ox.toFixed(2)} ${oy.toFixed(2)})`));
    });
    if (vis.length && falta > .05) requestAnimationFrame(mexeOlhos); else girando = false;
  }
  const engole = (el) => { if (!calmo()) el?.animate([{ transform: "scale(1,1)" }, { transform: "scale(1.13,.84)", offset: .3 }, { transform: "scale(.94,1.09)", offset: .6 }, { transform: "scale(1,1)" }], { duration: 420, easing: "ease-out" }); };

  /* ---------- telas ---------- */
  function fundo(c, escuro = false) {
    document.body.style.setProperty("--fundo", c);
    document.body.classList.toggle("apagado", escuro);
    $('meta[name="theme-color"]').content = c;
  }
  function mostrar(nome, html, foco = true) {
    tela = nome; palco.innerHTML = html;
    const jogo = nome === "jogo"; pintaSom();
    $("#voltar").hidden = !jogo; $("#contagem").hidden = !jogo;
    scrollTo(0, 0);
    if (foco) palco.focus({ preventScroll: true });
  }
  function avisar(t) { const a = $("#aviso"); a.textContent = t; a.classList.add("on"); clearTimeout(avisar.t); avisar.t = setTimeout(() => a.classList.remove("on"), 2600); }
  /* coleção: o que a pessoa já descobriu neste aparelho */
  function colecao() { try { return JSON.parse(localStorage.getItem("acertei_colecao") || "{}"); } catch { return {}; } }
  function colecionar(slug, chave) { const c = colecao(); c[slug] = chave; try { localStorage.setItem("acertei_colecao", JSON.stringify(c)); } catch { /* ok */ } }
  const capas = () => [
    ...QUIZZES.map((q) => ({ ir: "quiz:" + q.slug, slug: q.slug, titulo: q.titulo, chamada: q.chamada, fundo: q.fundo, capa: q.capa, res: q.resultados })),
    { ir: "eu", slug: "eu", titulo: "Que presente é a sua cara?", chamada: "No fim dá pra mandar a indireta.", fundo: "#CDBEFA", capa: { jeito: "estilo", cor: "rosa" }, res: PERFIS },
    { ir: "desafiar", slug: "desafio", titulo: "Quem te conhece de verdade?", chamada: "Você responde, manda o link e o grupo tenta adivinhar.", fundo: "#A8D8F8", capa: { jeito: "humor", olhos: "riso", boca: "aberto", cor: "azul" } }];
  function capaHTML(k) {
    const feito = colecao()[k.slug], r = k.res?.[feito];
    const arte = r ? boneco(feito, r, "") : pacote({ ...k.capa, cor: COR[k.capa.cor], fita: k.capa.cor === "amarelo" ? COR.coral : COR.amarelo });
    return `<button type="button" class="quiz" data-ir="${k.ir}" style="--c:${k.fundo}"><span><h3>${esc(k.titulo)}</h3><p>${r ? `Você é <b>${esc(r.titulo)}</b>. Quer refazer?` : esc(k.chamada)}</p></span>${arte}</button>`;
  }
  /* o joguinho é extra: fica depois dos quizzes e nunca antes do presente */
  const JOGO = noAr() ? "jogo/" : "jogo/index.html";
  const jogoHTML = () => `<a class="quiz jogar" href="${JOGO}" style="--c:#FFD66B"><span><h3>Cabe Mais Um</h3><p>Um joguinho pra descansar das perguntas. Dois iguais viram outro.</p></span>${pacote({ fase: 0, olhos: "riso", boca: "aberto" })}</a>`;
  const vivo = (o) => pacote({ ...o, classe: "vivo" });

  /* o botão voltar do celular volta uma pergunta em vez de sair do site */
  const guarda = () => { try { history.pushState({ jogo: 1 }, ""); } catch { /* ok */ } };
  addEventListener("popstate", () => { if (tela === "jogo" || tela === "abrir") { voltar(); if (tela !== "abertura") guarda(); } else if (tela === "resultado") abertura(); });

  /* ---------- abertura ---------- */
  function ultimo() { try { return JSON.parse(localStorage.getItem("acertei_ultimo") || "null"); } catch { return null; } }
  function abertura(foco = true) {
    E = novo(); preso = false; fundo("#FFD66B");
    const u = ultimo(), com = capas().filter((k) => k.res), col = colecao(), tem = com.filter((k) => k.res[col[k.slug]]).length; let rever = "";
    if (u && u.v === 4 && PESSOAS[u.rel]) { E = novo(u); rever = `<button type="button" class="leve rever" id="rever">Rever o resultado ${esc(trocar("{denome}"))}</button>`; E = novo(); }
    mostrar("abertura", `
<section class="abre">
  <div class="texto">
    <h1 id="pergunta-quem">Pra quem é o presente?</h1>
    ${turma(true)}
    ${rever}
  </div>
  <div class="anfitriao">
    <button type="button" class="cutuca" aria-label="Cutucar o pacote">${vivo({ fase: 0 })}</button>
    <p class="balao-fala" id="fala" aria-live="polite">Toca em quem vai ganhar. Vamos ver se você conhece essa pessoa tão bem assim.</p>
  </div>
</section>
<section class="mais"><div class="mais-dentro">
  <h2>${tem ? `Sua coleção: ${tem} de ${com.length}` : "Já que você tá aqui"}</h2>
  <div class="quizzes">
    ${capas().map(capaHTML).join("")}
    ${jogoHTML()}
  </div>
</div></section>
<footer class="rodape"><p>${temComissao() ? avisoAfiliado() : "Nada do que você responde aqui sai do seu aparelho."}</p>${avisoPixel()}</footer>`, foco);
    let c = 0;
    $(".cutuca").onclick = () => { engole($(".cutuca .pulo")); nota(500 + c * 40); const f = $("#fala"); f.textContent = CUTUCADAS[c++ % CUTUCADAS.length]; f.classList.remove("fala-entra"); void f.offsetWidth; f.classList.add("fala-entra"); };
    ligaTurma(); ligaIr();
    if (rever) $("#rever").onclick = () => { E = novo(u); guarda(); resultado(); };
  }
  /* a turma: cada pessoa é um personagem pra tocar */
  const cara = (k, classe = "") => { const p = PESSOAS[k].cara; return pacote({ ...p, cor: COR[p.cor], fase: 6, fita: p.cor === "amarelo" ? COR.coral : COR.amarelo, classe }); };
  const turma = (mim) => `<ul class="turma" aria-label="Pra quem é o presente?">${Object.entries(PESSOAS).map(([k, p], n) => `<li style="--n:${n}"><button type="button" class="gente" data-rel="${k}">${cara(k)}<b>${p.rot}</b></button></li>`).join("")}${mim ? `<li style="--n:15"><button type="button" class="gente mim" data-ir="eu">${pacote({ fase: 6, olhos: "riso", boca: "aberto", cor: COR.coral })}<b>Pra mim!</b></button></li>` : ""}</ul>`;
  function ligaTurma() {
    $$("[data-rel]").forEach((b) => b.onclick = async () => {
      if (preso) return; preso = true; plop();
      $$(".gente").forEach((o) => o.classList.toggle("foi", o === b)); b.closest(".turma").classList.add("feito");
      engole($(".pulo", b)); await espera(300); if (b.isConnected) comecar({ modo: "outro", rel: b.dataset.rel });
    });
    // ninguém tocou ainda? de tempos em tempos alguém pula pra chamar
    const lista = $(".turma"), todos = $$(".gente", lista); let antes = -1;
    (async function chama() {
      await new Promise((r) => setTimeout(r, 2200));
      if (!lista.isConnected || preso) return;
      if (!calmo() && !document.hidden) { let k; do k = Math.floor(Math.random() * Math.min(12, todos.length)); while (k === antes); antes = k; $(".pacote", todos[k]).animate([{ transform: "none" }, { transform: "translateY(-11px) rotate(-5deg)" }, { transform: "none" }, { transform: "translateY(-5px) rotate(4deg)" }, { transform: "none" }], { duration: 620, easing: "ease-in-out" }); }
      chama();
    })();
  }
  function ligaIr() {
    $$("[data-ir]").forEach((b) => b.onclick = () => {
      const d = b.dataset.ir;
      if (d === "inicio") return abertura();
      if (d.startsWith("quiz:")) return comecar({ modo: "quiz", quiz: d.slice(5) });
      comecar(d === "desafiar" ? { modo: "eu", querDesafio: 1 } : { modo: d });
    });
  }
  function comecar(x) { E = novo(x); passos = new Set(); medir("comecou/" + (E.quiz || E.modo) + (E.rel ? "-" + E.rel : "")); passo(PASSO.comecou); limpaHash(); ligaPixel(); guarda(); jogo(); }
  function limpaHash() { if (location.hash) try { history.replaceState(null, "", location.pathname + location.search); } catch { /* ok */ } }

  /* ---------- perguntas ---------- */
  function falaInicial() {
    if (E.modo === "outro") return PESSOAS[E.rel].fala;
    if (E.modo === "eu") return E.querDesafio ? "Responde com sinceridade. Depois eles que se virem." : "Só a verdade, hein.";
    if (E.modo === "quiz") return Q().fala;
    return "Valendo!";
  }
  function visual(n = E.i) {
    const tot = perguntas().length, fase = Math.min(6, Math.round(n / tot * 6));
    const lista = E.modo === "quiz" ? Q().perguntas : CENAS, base = E.modo === "quiz" ? Q().resultados : PERFIS;
    const a = ordem(lista, E.modo === "desafio" ? E.alvo : E.resp.slice(0, n))[0];
    const cor = a && n ? COR[base[a].cor] : COR.coral;
    return { fase, cor, fita: cor === COR.amarelo ? COR.coral : COR.amarelo };
  }
  function jogo(fala) {
    mostrar("jogo", `<section class="jogo"><div class="linha-pacote"><div id="pct">${vivo(visual())}</div><p class="balao-fala fala-entra" id="fala" aria-live="polite"></p></div>${E.modo === "outro" ? `<div class="ficha" id="ficha"></div>` : ""}<div class="pergunta" id="pergunta"></div></section>`);
    dizer(fala || falaInicial()); ficha(); pergunta();
  }
  const curto = (n) => { const p = n.split(" "); return n.length <= 10 ? n : p[0].length > 4 ? p[0] : p[1] || p[0]; };
  /* ficha: a etiqueta com o nome, as pistas já dadas e quantos presentes ainda estão na disputa */
  function ficha() {
    const f = $("#ficha"); if (!f) return; f.classList.remove("nomeando");
    const n = naDisputa(E.resp.slice(0, E.i)), antes = +($("#sobram")?.textContent || n), p = PESSOAS[E.rel];
    const pistas = CENAS.map((q, k) => k < E.i ? q.op[E.resp[k]] : null).filter(Boolean).map((o) => `<li>${desenho(o.s || o.d)}</li>`).join("");
    f.innerHTML = `<button type="button" class="etiqueta" id="etiqueta" aria-label="Escrever o nome de quem vai ganhar">${esc(curto(E.nome) || (E.i ? p.rot : p.g === "n" ? "Pôr o nome" : trocar("Pôr o nome {dela}")))}</button><ul class="pistas" aria-hidden="true">${pistas}</ul><p class="disputa"><b id="sobram">${antes}</b> <span>${n === 1 ? "presente" : "presentes"} na disputa</span></p>`;
    $("#etiqueta").onclick = () => {
      f.classList.add("nomeando");
      $("#etiqueta").outerHTML = `<input class="etiqueta" id="apelido" maxlength="20" autocomplete="off" enterkeyhint="done" aria-label="Nome de quem vai ganhar" placeholder="Ex.: ${p.g === "m" ? "Beto" : "Marta"}…" value="${esc(E.nome)}">`;
      const c = $("#apelido"); c.focus(); c.select(); c.oninput = () => E.nome = c.value.replace(/\s+/g, " ").trim();   // respondeu sem fechar o teclado: o nome já valeu
      const pronto = () => { if (!c.isConnected) return; c.onblur = null; ficha(); const h = $("#pergunta h2"); if (h) h.textContent = enunciado(perguntas()[E.i]); if (E.nome) dizer("{Nome}! Agora ficou pessoal."); };
      c.onblur = pronto; c.onkeydown = (e) => { if (e.key === "Enter") pronto(); };
    };
    if (antes !== n) {
      const el = $("#sobram"), t0 = performance.now(); let ti = 0; if (calmo()) { el.textContent = n; return; }
      (function conta(t) { if (!el.isConnected) return; const k = Math.min(1, Math.max(0, (t - t0 - 120) / 650)); const v = String(Math.round(antes + (n - antes) * (1 - (1 - k) ** 3))); if (el.textContent !== v) { el.textContent = v; if (t - ti > 55) { ti = t; nota(1100, 0, .03, .025, "square", 1); } } if (k < 1) requestAnimationFrame(conta); else el.parentNode.classList.add("bate"); })(t0);
    }
  }
  function dizer(t) { const f = $("#fala"); if (!f) return; f.textContent = trocar(t); f.classList.remove("fala-entra"); void f.offsetWidth; f.classList.add("fala-entra"); }

  const GIROS = ["-7deg", "5deg", "4deg", "-6deg", "-4deg", "6deg"], INCL = ["-1.6deg", "1.3deg", "1.2deg", "-1.2deg", "-.9deg", "1.5deg"], CEUS = ["#FFD66B", "#A9E2CB", "#CDBEFA", "#FFB9CE", "#FFC79E", "#A8D8F8"];
  const MAX_PULOS = 2;   // com três respostas ainda dá pra conhecer a pessoa
  function pergunta() {
    const q = perguntas()[E.i], tot = perguntas().length, cx = $("#pergunta");
    if (E.modo === "outro" && E.i) passo("p" + (E.i + 1));   // até que pergunta a pessoa chegou
    preso = false; fundo(q.fundo, q.tipo === "escuro"); queueMicrotask(() => E.volta = undefined);
    const regua = q.tipo === "bolso" || q.tipo === "perto";
    $(".jogo").classList.toggle("sozinho", regua);
    $("#contagem").textContent = `${E.i + 1} de ${tot}`;
    const quem = (o) => o.quem ? `<small>${esc(o.quem)}</small>` : "";   // que tipo de pessoa é essa
    const corpo = {
      cena: (o) => desenho(o.d) + `<b>${esc(o.t)}</b>` + quem(o),
      escuro: (o) => desenho(o.d) + `<b>${esc(o.t)}</b>` + quem(o),
      mesa: (o) => `<span class="gira">${desenho(o.d)}</span><b>${esc(o.t)}</b>` + quem(o),
      postal: (o, k) => `<span class="foto" style="--c:${CEUS[k]}">${desenho(o.d)}</span><i class="selo" aria-hidden="true"></i><span>${esc(o.t)}</span>` + quem(o),
      chat: (o) => `${esc(o.t)}<i>${o.h}</i>` + quem(o),
      balao: (o) => esc(o.t)
    }[q.tipo];
    let ops;
    if (regua) {
      ops = `<div class="ops bolso ${q.tipo}"><div class="cofre"><div id="cofre"></div></div><output id="valor" for="faixa"></output><input type="range" id="faixa" min="1" max="${q.op.length}" step="0.01" value="${(E.volta ?? 1) + 1}" aria-label="${esc(enunciado(q))}"><button type="button" class="bt forte" id="fecha">${q.botao}</button></div>`;
    } else if (q.tipo === "sentir") {
      const pt = nosDois(E.resp).perto;
      ops = `<div class="ops sentir entra"><div class="cartao" id="cartao" style="--n:0"><p>${esc(trocar(q.cartao))}</p><p class="escrito" id="escrito" aria-live="polite">&nbsp;</p></div>${q.op.map((o, k) => `<button type="button" class="op" data-k="${k}" style="--n:${k + 1}">${esc(Mai(frase(o, pt)))}</button>`).join("")}</div>`;
    } else {
      const bts = q.op.map((o, k) => `<button type="button" class="op" data-k="${k}" style="--n:${k};--r:${(q.tipo === "postal" ? INCL : GIROS)[k]}">${corpo(o, k)}</button>`).join("");
      ops = `<div class="ops ${q.tipo}${q.op.length > 4 ? " seis" : ""} entra">${bts}</div>`;
      if (q.tipo === "chat") ops = `<div class="celular"><header>${desenho("festa")}<span>${E.modo === "quiz" ? esc(Q().grupo || "Grupo") : "Grupo da família"}</span></header>${ops}</div>`;
    }
    cx.innerHTML = `<h2 tabindex="-1">${esc(enunciado(q))}</h2>${q.dica ? `<p class="dica">${esc(q.dica)}</p>` : ""}${ops}${podePular(q) ? `<button type="button" class="leve pula" id="pula">Nenhuma tem a ver, pula essa</button>` : ""}`;
    $("h2", cx).focus({ preventScroll: true });
    if ($("#pula")) $("#pula").onclick = () => pular(q);
    if (q.tipo === "chat") q.op.forEach((o, k) => nota(640 + k * 30, .06 + k * .045, .07, .035, "sine", 1.4)); else if (q.tipo === "escuro") clique();
    if (regua) return deslizar(q);
    if (q.tipo === "sentir") return cartao(q);
    $$(".op", cx).forEach((b) => { if (q.tipo === "mesa") arrastavel(b); b.addEventListener("click", () => { if (!b.dataset.arrastou) responder(+b.dataset.k, b); }); });
    if (q.tipo === "escuro") lanterna($(".escuro", cx));
  }

  /* ninguém ali parece com a pessoa? Pula. Só vale pra quem responde por outra pessoa, e no máximo duas vezes */
  const podePular = (q) => E.modo === "outro" && CENAS.includes(q) && E.resp.slice(0, E.i).filter((r) => r < 0).length < MAX_PULOS;
  function pular(q) {
    if (preso) return; preso = true; medir("pulou/" + q.id);
    E.resp[E.i] = -1; E.resp.length = E.i + 1; E.i++; passa();
    $("#pct").innerHTML = vivo(visual()); dizer("Sem problema. Vamos por outro lado."); ficha(); pergunta();
  }

  /* a luz passeia sozinha até a pessoa assumir o comando */
  function lanterna(el) {
    let dono = false; const t0 = performance.now(), ops = $$(".op", el);   // o que a luz já achou continua aparecendo
    const pos = (x, y) => { el.style.setProperty("--x", x + "px"); el.style.setProperty("--y", y + "px"); ops.forEach((o) => { if (!o.classList.contains("visto") && Math.hypot(o.offsetLeft + o.offsetWidth / 2 + 18 - x, o.offsetTop + 40 + 60 - y) < 85) { o.classList.add("visto"); nota(880, 0, .09, .03, "sine", 1.3); } }); };
    const seguir = (e) => { dono = true; const b = el.getBoundingClientRect(); pos(e.clientX - b.left + 18, e.clientY - b.top + 60); };
    const ctl = new AbortController();
    addEventListener("pointermove", seguir, { passive: true, signal: ctl.signal });
    addEventListener("pointerdown", seguir, { passive: true, signal: ctl.signal });
    el.addEventListener("focusin", (e) => { const o = e.target.closest(".op"); if (o && o.matches(":focus-visible")) { dono = true; pos(o.offsetLeft + o.offsetWidth / 2 + 18, o.offsetTop + 110); } });
    (function passo(t) {
      if (!el.isConnected || el.classList.contains("feito")) return ctl.abort();
      if (!dono) { const w = el.offsetWidth, h = el.offsetHeight, a = calmo() ? .8 : (t - t0) / 1300; pos(18 + w * (.5 + .3 * Math.sin(a - 1)), 60 + h * (.42 + .26 * Math.sin(a * 1.7 + 4))); }
      requestAnimationFrame(passo);
    })(t0);
  }

  /* objeto da mesa: segue o dedo e cai no pacote; toque simples também vale */
  function arrastavel(b) {
    let ini = null, pts = [], mov = false;
    b.addEventListener("pointerdown", (e) => { if (preso || e.button) return; ini = { x: e.clientX, y: e.clientY }; pts = [{ ...ini, t: e.timeStamp }]; mov = false; delete b.dataset.arrastou; b.setPointerCapture(e.pointerId); });
    b.addEventListener("pointermove", (e) => {
      if (!ini) return;
      const dx = e.clientX - ini.x, dy = e.clientY - ini.y;
      if (!mov && Math.hypot(dx, dy) < 9) return;
      if (!mov) nota(260, 0, .08, .05, "sine", 1.6); mov = true; b.classList.add("pega"); b.style.transform = `translate(${dx}px,${dy}px)`;
      pts.push({ x: e.clientX, y: e.clientY, t: e.timeStamp }); if (pts.length > 5) pts.shift();
    });
    const solta = (e) => {
      if (!ini) return;
      const foi = mov; ini = null; if (!foi) return;
      b.dataset.arrastou = 1; setTimeout(() => delete b.dataset.arrastou, 60);
      const a = pts[0], z = pts[pts.length - 1], vy = (z.y - a.y) / Math.max(1, z.t - a.t), cx = $("#pct").getBoundingClientRect(), o = b.getBoundingClientRect();
      const perto = o.top + vy * 140 < cx.bottom + 30;
      if (e.type === "pointerup" && perto) return responder(+b.dataset.k, b);
      b.classList.remove("pega"); b.style.transform = "";
    };
    b.addEventListener("pointerup", solta); b.addEventListener("pointercancel", solta);
  }

  /* cartão: a frase escolhida se escreve à mão e depois vai pro pacote */
  function cartao(q) {
    const pt = nosDois(E.resp).perto, alvo = $("#escrito"); let ja = false;
    $$(".sentir .op").forEach((b) => b.onclick = async () => {
      if (ja || preso) return; ja = true;
      const o = q.op[b.dataset.k]; alvo.textContent = frase(o, pt) + "."; $$(".sentir .op").forEach((x) => x.classList.toggle("dentro", x === b)); b.parentNode.classList.add("feito"); for (let n = 0; n < 6; n++) sopro(3600, n * .1, .08, .06, n % 2 ? 1.4 : .7);   // caneta no papel
      if (!calmo()) await alvo.animate([{ clipPath: "inset(-10% 100% -10% 0)" }, { clipPath: "inset(-10% 0 -10% 0)" }], { duration: 620, easing: "linear" }).finished.catch(() => {});
      await espera(320);
      if (tela === "jogo" && perguntas()[E.i] === q) responder(+b.dataset.k, $("#cartao"));
    });
  }

  /* régua: bolso (o pacote cresce) e perto (dois pacotes se aproximam) */
  function deslizar(q) {
    const inp = $("#faixa"), cofre = $("#cofre"), out = $("#valor"); let atual = 0;
    const vis = visual(), junto = q.tipo === "perto";
    const pinta = (som) => {
      const v = +inp.value, n = Math.round(v), o = q.op[n - 1];
      inp.style.setProperty("--p", (v - 1) / (q.op.length - 1) * 100 + "%"); inp.setAttribute("aria-valuetext", `${o.t}, ${o.s}`);
      if (junto) cofre.style.setProperty("--longe", (4 - v) / 3); else cofre.style.transform = `scale(${.5 + (v - 1) * .125})`;
      if (n !== atual) {
        atual = n;
        if (junto) { const h = [{ olhos: "aberto", boca: "reto" }, { olhos: "aberto", boca: "sorriso" }, { olhos: "aberto", boca: "aberto" }, { olhos: "riso", boca: "aberto" }][n - 1], p = PESSOAS[E.rel]; cofre.innerHTML = `<figure class="um">${pacote({ fase: 6, cor: COR.coral, ...h })}<figcaption>Você</figcaption></figure><figure class="dois">${pacote({ ...p.cara, cor: COR[p.cara.cor], fase: 6, fita: p.cara.cor === "amarelo" ? COR.coral : COR.amarelo, ...h })}<figcaption>${p.rot}</figcaption></figure>${n === 4 ? `<svg class="amor" viewBox="0 0 40 36" aria-hidden="true"><path d="M20 33C-6 15 5-2 20 9 35-2 46 15 20 33z" fill="${COR.coral}" stroke="${COR.tinta}" stroke-width="3" stroke-linejoin="round"/></svg>` : ""}`; }
        else cofre.innerHTML = vivo({ ...vis, fase: 5, boca: o.boca, olhos: o.olhos });
        out.innerHTML = `<b>${esc(o.t)}</b><span>${esc(o.s)}</span>`; if (som) { if (junto && n === 4) [523, 784].forEach((f, z) => nota(f, z * .1, .3, .06, "sine", 1)); else nota(260 + n * 70); navigator.vibrate?.(6); } }
    };
    inp.oninput = () => pinta(true);
    inp.onchange = () => { inp.value = Math.round(+inp.value); pinta(); };
    inp.onkeydown = (e) => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); inp.value = Math.round(+inp.value) + d; pinta(true); } };
    pinta();
    $("#fecha").onclick = () => responder(Math.round(+inp.value) - 1, cofre);
  }

  async function responder(k, el) {
    if (preso) return; preso = true;
    const q = perguntas()[E.i], o = q.op[k], caixa = el.closest(".ops"), errou = E.modo === "desafio" && k !== E.alvo[E.i];
    E.resp[E.i] = k; E.resp.length = E.i + 1;
    caixa.classList.add("feito");
    if (q.tipo === "escuro") { fundo("#FFD66B"); clique(); }
    if (errou) {
      const certa = $(`[data-k="${E.alvo[E.i]}"]`, caixa); el.classList.add("errada"); certa.classList.add("certa");
      if (el.classList.contains("pega")) { el.classList.remove("pega"); el.style.transform = ""; }
      dizer("Errou! {Nome} foi de “" + q.op[E.alvo[E.i]].t + "”."); nota(180, 0, .25);
      await new Promise((r) => setTimeout(r, 1700));
    } else {
      el.classList.add("dentro");
      barulho(o); if (E.modo === "desafio") { E.vez++; el.classList.add("certa"); }
      if (q.tipo !== "bolso" && q.tipo !== "perto") await voar(el); else await espera(160);
    }
    if (tela !== "jogo" || perguntas()[E.i] !== q) return;
    E.i++; plop();
    if (E.i >= perguntas().length) return E.modo === "desafio" ? placar() : abrir();
    $("#pct").innerHTML = vivo(visual()); engole($("#pct .pulo"));
    if (!errou) dizer(E.modo === "desafio" ? ["Acertou!", "Isso!", "Na mosca."][E.i % 3] : o.fala); else dizer("Próxima. Concentra.");
    ficha(); pergunta();
  }
  async function voar(el) {
    if (calmo()) return;
    const alvo = $("#pct").getBoundingClientRect(), b = el.getBoundingClientRect(), c = el.cloneNode(true);
    const cs = getComputedStyle(el);
    c.classList.add("solto"); c.removeAttribute("data-k");
    Object.assign(c.style, { left: b.left + "px", top: b.top + "px", width: b.width + "px", height: b.height + "px", transform: "none", rotate: "none", animation: "none", transition: "none" });
    const casca = document.createElement("div"); casca.className = [...el.parentNode.classList].filter((x) => x !== "entra" && x !== "feito" && x !== "escuro").join(" ");
    casca.style.cssText = "display:contents;"; if (cs.textAlign) c.style.textAlign = cs.textAlign;
    if (el.parentNode.classList.contains("escuro")) c.innerHTML = $(".des", el).outerHTML;
    casca.append(c); voo.append(casca); el.style.visibility = "hidden";
    const dx = alvo.left + alvo.width / 2 - (b.left + b.width / 2), dy = alvo.top + alvo.height * .3 - (b.top + b.height / 2);
    const a = c.animate([
      { transform: "translate(0,0) scale(1)", easing: "cubic-bezier(.3,.6,.5,1)" },
      { transform: `translate(${dx * .55}px,${dy - 46}px) scale(.55) rotate(-8deg)`, offset: .62, easing: "cubic-bezier(.5,0,.8,.5)" },
      { transform: `translate(${dx}px,${dy + 10}px) scale(.12) rotate(6deg)`, opacity: .9 }], { duration: 400, fill: "forwards" });
    await Promise.race([a.finished.catch(() => {}), espera(650)]); casca.remove();
  }
  function voltar() {
    if (tela === "abrir") { E.i = perguntas().length - 1; E.volta = E.resp[E.i]; return jogo("Mudou de ideia? Tudo bem."); }
    if (E.i === 0) return abertura();
    E.volta = E.resp[E.i - 1]; E.i--; $("#pct").innerHTML = vivo(visual()); dizer("Sem problema, muda aí."); ficha(); pergunta();
  }
  $("#voltar").onclick = voltar;
  $("#logo").onclick = () => { limpaHash(); abertura(); };
  addEventListener("keydown", (e) => { if (tela === "jogo" && !e.metaKey && !e.ctrlKey && /^[1-6]$/.test(e.key) && e.target.tagName !== "INPUT") $(`.op[data-k="${e.key - 1}"]`)?.click(); });

  /* ---------- puxar o laço ---------- */
  function abrir() {
    const v = visual(), eu = E.modo === "eu", tipo = E.modo === "quiz";
    fundo({ [COR.amarelo]: "#A8D8F8", [COR.coral]: "#FFD66B", [COR.azul]: "#FFC79E", [COR.menta]: "#FFD66B", [COR.rosa]: "#FFD66B", [COR.lilas]: "#FFD66B", [COR.ceu]: "#FFB9CE", [COR.caramelo]: "#A9E2CB", [COR.lima]: "#A8D8F8" }[v.cor] || "#FFD66B");
    passo(PASSO.fim);
    mostrar("abrir", `<section class="abrir">
<h2>${tipo ? "Já sei tudo sobre você" : eu ? "Tá pronto!" : `De ${PRESENTES.length}, sobrou um`}</h2>${tipo || eu ? "" : `<p class="sobrou">${esc(trocar("O presente {denome} tá aqui dentro."))}</p>`}
<div class="puxa" id="puxa"><svg class="seta" viewBox="0 0 34 30" aria-hidden="true"><path d="M17 27V4M7 13L17 3l10 10"/></svg>${vivo({ ...v, fase: 6 })}</div>
${tipo || (!eu && E.nome && !E.pediuNome) ? "" : `<div class="campo-nome"><label for="nome">${eu ? "Seu nome na etiqueta" : "Quer pôr um nome na etiqueta?"}</label><input id="nome" name="nome" maxlength="20" autocomplete="off" enterkeyhint="done" placeholder="${eu ? "Ex.: Ju…" : "Ex.: Dona Marta…"}"></div>`}
<button type="button" class="bt forte" id="abre">Puxa o laço ou toca aqui</button></section>`);
    const inp = $("#nome"); if (inp) { E.pediuNome = 1; inp.value = E.nome; inp.oninput = () => E.nome = inp.value.replace(/\s+/g, " ").trim(); inp.onkeydown = (e) => { if (e.key === "Enter") inp.blur(); }; }
    const px = $("#puxa"), laco = $(".laco", px), tampa = $(".tampa", px), corpo = $(".pulo", px);
    let y0 = null, x0 = 0, dy = 0, dx = 0, pts = [], foi = false, estica = 0;
    const esc200 = () => px.clientWidth / 200;
    const elast = (v, lim) => v <= lim ? v : lim + (v - lim) * 55 / (55 + (v - lim));
    const poe = () => { const s = esc200(), u = elast(Math.max(0, -dy / s), 60), lado = Math.max(-26, Math.min(26, dx / s * .4)); laco.setAttribute("transform", `translate(${lado} ${-u})`); tampa.setAttribute("transform", `translate(0 ${-Math.max(0, u - 24) * .3}) rotate(${lado * .12} 100 90)`); corpo.style.transform = `rotate(${lado * .15}deg) scale(1,${1 + u * .0012})`; };
    px.onpointerdown = (e) => { if (foi) return; y0 = e.clientY; x0 = e.clientX; pts = [{ y: y0, t: e.timeStamp }]; px.setPointerCapture(e.pointerId); px.classList.add("pega"); inp?.blur(); };
    px.onpointermove = (e) => { if (y0 === null || foi) return; dy = e.clientY - y0; dx = e.clientX - x0; pts.push({ y: e.clientY, t: e.timeStamp }); if (pts.length > 5) pts.shift(); const n = Math.floor(Math.max(0, -dy) / 14); if (n > estica && n < 12) nota(180 + n * 38, 0, .07, .05, "sine", 1.25); estica = n; poe(); };
    px.onpointerup = px.onpointercancel = () => {
      if (y0 === null || foi) return; y0 = null; px.classList.remove("pega");
      const a = pts[0], z = pts[pts.length - 1], vel = (z.y - a.y) / Math.max(1, z.t - a.t);
      if (-dy - vel * 160 > 62) return vai();
      if (Math.hypot(dx, dy) < 8) { engole(corpo); nota(420); }
      // volta como mola a partir de onde está
      let vy = 0, vx = 0; (function mola() { if (y0 !== null || foi) return; vy += (-dy * .16) - vy * .24; vx += (-dx * .16) - vx * .24; dy += vy; dx += vx; if (Math.abs(dy) + Math.abs(dx) + Math.abs(vy) < .4) { dy = dx = 0; poe(); return; } poe(); requestAnimationFrame(mola); })();
    };
    $("#abre").onclick = () => vai();
    async function vai() {
      if (foi) return; foi = true; guardar(); medir("abriu/" + (E.quiz || E.modo)); passo(PASSO.viu); if (E.modo !== "quiz") pixel("ViewContent", { content_name: "presente" });
      const r = E.modo === "quiz" ? Q().resultados[ordem(Q().perguntas, E.resp)[0]] : PERFIS[ordem(CENAS, E.resp)[0]];
      if (calmo()) return finaliza();
      festa(); estouro(); px.classList.add("aberto"); corpo.style.transform = "";
      const pega = { duration: 700, easing: "cubic-bezier(.2,.7,.3,1)", fill: "forwards" };
      const u0 = laco.getAttribute("transform") || "";
      laco.removeAttribute("transform"); tampa.removeAttribute("transform");
      const y = Math.max(0, -dy);
      laco.animate([{ transform: `translate(0,${-Math.min(70, y)}px)` }, { transform: "translate(30px,-260px) rotate(160deg)", opacity: 0 }], pega);
      tampa.animate([{ transform: `translate(0,${u0 ? -10 : 0}px)` }, { transform: "translate(-46px,-120px) rotate(-34deg)" }], { ...pega, delay: 90 });
      corpo.animate([{ transform: "scale(1)" }, { transform: "scale(1.12,.86)", offset: .25 }, { transform: "scale(.95,1.08)", offset: .55 }, { transform: "scale(1)" }], { duration: 520 });
      const b = px.getBoundingClientRect(); confete(b.left + b.width / 2, b.top + b.height * .4);
      await espera(900);
      const cobre = document.createElement("div"); cobre.className = "cobre"; cobre.style.background = COR[r.cor];
      const cx = b.left + b.width / 2, cy = b.top + b.height * .5; document.body.append(cobre);
      await cobre.animate([{ clipPath: `circle(0px at ${cx}px ${cy}px)` }, { clipPath: `circle(150vmax at ${cx}px ${cy}px)` }], { duration: 480, easing: "cubic-bezier(.6,0,.3,1)" }).finished.catch(() => {});
      finaliza(); cobre.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220 }).finished.then(() => cobre.remove(), () => cobre.remove());
    }
    function finaliza() { if (E.modo === "quiz") resultadoQuiz(); else resultado(); }
  }
  function guardar() {
    if (E.modo === "quiz") return colecionar(E.quiz, ordem(Q().perguntas, E.resp)[0]);
    if (E.modo === "eu") return colecionar("eu", ordem(CENAS, E.resp)[0]);
    try { localStorage.setItem("acertei_ultimo", JSON.stringify({ v: 4, modo: E.modo, rel: E.rel, nome: E.nome, resp: E.resp })); } catch { /* ok */ } }
  function confete(x, y) {
    if (calmo()) return;
    const cores = [COR.coral, COR.amarelo, COR.menta, COR.azul, COR.rosa, COR.lilas, "#fff"];
    for (let i = 0; i < 46; i++) {
      const d = document.createElement("i"), t = 9 + Math.random() * 12, ang = -Math.PI / 2 + (Math.random() - .5) * 2.300, f = 160 + Math.random() * 300;
      d.className = "conf"; d.style.cssText = `left:${x}px;top:${y}px;width:${t}px;height:${t * (Math.random() > .5 ? .55 : 1)}px;background:${cores[i % 7]};border-radius:${i % 3 ? 3 : 50}${i % 3 ? "px" : "%"}`;
      voo.append(d);
      const px = Math.cos(ang) * f, py = Math.sin(ang) * f, g = Math.random() * 720 - 360;
      d.animate([{ transform: "translate(0,0)" , easing: "cubic-bezier(.1,.7,.4,1)" }, { transform: `translate(${px}px,${py}px) rotate(${g}deg)`, offset: .4, easing: "cubic-bezier(.5,0,.8,.6)" }, { transform: `translate(${px * 1.25}px,${py + innerHeight * .9}px) rotate(${g * 2}deg)` }], { duration: 1500 + Math.random() * 800, fill: "forwards" }).finished.then(() => d.remove(), () => d.remove());
    }
  }

  /* ---------- links que viajam ---------- */
  const hex = (t) => [...new TextEncoder().encode(t)].map((b) => b.toString(16).padStart(2, "0")).join("");
  const deshex = (h) => { try { return new TextDecoder().decode(new Uint8Array((h.match(/../g) || []).map((x) => parseInt(x, 16)))).slice(0, 20); } catch { return ""; } };
  const base = () => CONFIG.endereco || location.origin + location.pathname;
  const linkDesafio = () => `${base()}#d-${E.resp.slice(0, 5).join("")}-${hex(E.nome)}`;
  const linkIndireta = (x) => `${base()}#i-${E.resp.slice(0, 5).join("")}-${x.id}-${hex(E.nome)}`;
  const zap = (t) => "https://wa.me/?text=" + encodeURIComponent(t);

  /* ---------- pedaços do resultado ---------- */
  const boneco = (a, r, classe = "vivo") => pacote({ jeito: r.jeito || a, cor: COR[r.cor], fase: 6, olhos: r.olhos, boca: r.boca, fita: r.cor === "amarelo" ? COR.coral : COR.amarelo, classe });
  const CLARO = { lima: "#D5E99B", lilas: "#E4DBFF", coral: "#FF9A86", azul: "#A9C0FF", caramelo: "#F0C79B", rosa: "#FFC9DB", menta: "#9FE0C8", amarelo: "#FFDF8A", ceu: "#C5E6FB" };
  function corPerfil(r) { document.body.style.setProperty("--perfil", CLARO[r.cor]); fundo(CLARO[r.cor]); }

  function baralhoHTML(itens) {
    return `<div class="baralho" id="baralho">${itens.map((x, k) => `<article class="carta" data-id="${x.id}" data-z="${k}" style="--z:${Math.min(k, 3)}">
<div class="vitrine">${desenho(x.d)}${x.surpresa ? `<span class="rotulo">Esse você não esperava</span>` : k === 0 ? `<span class="rotulo">Minha aposta</span>` : ""}<span class="qual">${k + 1} de ${itens.length}</span><button type="button" class="vira antes" data-vira="-1" aria-label="Presente anterior"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" class="vira" data-vira="1" aria-label="Próximo presente"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div>
<div class="corpo-c"><h3>${esc(x.n)}</h3><p class="faixa-preco">${PRECO[x.f]}, mais ou menos</p><p>${esc(trocar(x.w))}</p><ul class="porque" aria-label="Por que esse">${porque(x).map((t) => `<li>${esc(trocar(t))}</li>`).join("")}</ul>${dele(LINKS[x.id]?.nome) ? `<p class="modelo">Separei este: ${esc(dele(LINKS[x.id].nome))}</p>` : ""}${botoesLoja(x, E.modo === "eu" ? "" : " forte")}</div>
<span class="carimbo sim" aria-hidden="true">acertei.</span><span class="carimbo nao" aria-hidden="true">outro</span></article>`).join("")}</div>
<div class="controles"><button type="button" class="bt" id="outro">Ver outro</button><button type="button" class="bt${E.modo === "eu" ? " forte" : ""}" id="esse">${E.modo === "eu" ? "Quero esse!" : "É esse!"}</button></div>`;
  }
  const listaHTML = (itens) => `<ul class="lista">${itens.map((x) => `<li>${aLoja(x, lojas(x)[0], "", `${desenho(x.d)}<span><b>${esc(x.n)}</b><small>${PRECO[x.f]}</small></span><u>Ver</u>`)}</li>`).join("")}</ul>`;
  function ligaLoja() { $$("[data-loja]").forEach((a) => a.addEventListener("click", () => foiPraLoja(a.dataset.loja))); }

  /* baralho: arrasta pra esquerda e vem o próximo, pra direita e volta o anterior. Escolher é só no botão, pra ninguém escolher sem querer */
  function baralho(itens, aoEscolher, aoMudar = () => {}) {
    const cx = $("#baralho"); let cartas = $$(".carta", cx);
    const arruma = () => cartas.forEach((c, k) => { c.dataset.z = k; c.style.setProperty("--z", Math.min(k, 3)); c.style.zIndex = 9 - k; c.style.transform = ""; c.inert = k > 0; $$(".carimbo", c).forEach((m) => m.style.opacity = ""); });
    const item = () => itens.find((x) => x.id === cartas[0].dataset.id);
    let ocupado = false, jaVirou = false;
    const ateOFim = async (a, max) => { await Promise.race([a.finished.catch(() => {}), espera(max)]); a.cancel(); };   // celular lento não trava a carta
    async function volta() {
      if (ocupado) return; ocupado = jaVirou = true; passa();
      const c = cartas.pop(); cartas.unshift(c); c.style.transition = "none"; arruma(); void c.offsetWidth;
      if (!calmo()) await ateOFim(c.animate([{ transform: `translateX(${-(innerWidth * .6 + 260)}px) rotate(-22deg)` }, { transform: "none" }], { duration: 300, easing: "cubic-bezier(.2,.7,.3,1)" }), 420);
      c.style.transition = ""; ocupado = false; aoMudar(item());
    }
    // a carta dá uma espiada pro lado até a pessoa entender que tem mais embaixo
    (async function espia() {
      for (let n = 0; n < 3; n++) {
        await new Promise((r) => setTimeout(r, n ? 3800 : 1300));
        if (!cx.isConnected || jaVirou || calmo()) return;
        if (document.hidden || x0 !== null) continue;
        cartas[0].animate([{ transform: "none" }, { transform: "translateX(-54px) rotate(-4deg)", offset: .4 }, { transform: "translateX(-54px) rotate(-4deg)", offset: .55 }, { transform: "none" }], { duration: 950, easing: "ease-in-out" });
      }
    })();
    async function sai(dir, dx = 0) {
      if (ocupado) return; ocupado = true; const c = cartas[0]; jaVirou = true; passa();
      if (!calmo()) await ateOFim(c.animate([{ transform: `translateX(${dx}px) rotate(${dx * .05}deg)` }, { transform: `translateX(${dir * (innerWidth * .6 + 260)}px) rotate(${dir * 22}deg)`, opacity: .6 }], { duration: 260, easing: "cubic-bezier(.3,.3,.7,1)" }), 380);
      cartas.push(cartas.shift()); c.style.transition = "none"; arruma(); void c.offsetWidth; c.style.transition = ""; ocupado = false; aoMudar(item());
    }
    function fica() { jaVirou = true; nota(110, 0, .14, .2, "sine", .6); sopro(900, 0, .07, .12); cartas.forEach((c) => c.classList.remove("escolhida")); cartas[0].classList.add("escolhida"); arruma(); festa(); const b = cx.getBoundingClientRect(); confete(b.left + b.width / 2, b.top + 120); medir("escolheu/" + item().id); aoEscolher(item()); }
    let x0 = null, y0 = 0, dx = 0, travou = false, pts = [];
    cx.addEventListener("pointerdown", (e) => { if (ocupado || e.button) return; x0 = e.clientX; y0 = e.clientY; dx = 0; travou = false; pts = [{ x: x0, t: e.timeStamp }]; });
    cx.addEventListener("pointermove", (e) => {
      if (x0 === null) return; dx = e.clientX - x0;
      if (!travou) { if (Math.abs(dx) < 9 || Math.abs(dx) < Math.abs(e.clientY - y0)) return; travou = true; cx.setPointerCapture(e.pointerId); }
      pts.push({ x: e.clientX, t: e.timeStamp }); if (pts.length > 5) pts.shift();
      const c = cartas[0]; c.style.transition = "none"; c.style.transform = `translateX(${dx}px) rotate(${dx * .05}deg)`;
      $(".nao", c).style.opacity = Math.max(0, Math.min(1, (-dx - 20) / 90));
    });
    const solta = (e) => {
      if (x0 === null) return; x0 = null; if (!travou) return; setTimeout(() => travou = false, 60);
      const c = cartas[0], a = pts[0], z = pts[pts.length - 1], v = (z.x - a.x) / Math.max(1, z.t - a.t), fim = dx + v * 180;
      c.style.transition = "";
      if (e.type === "pointercancel" || Math.abs(fim) < 120) return arruma();
      if (fim > 0) volta(); else sai(-1, dx);
    };
    cx.addEventListener("pointerup", solta); cx.addEventListener("pointercancel", solta);
    cx.addEventListener("click", (e) => { if (travou) { e.preventDefault(); e.stopPropagation(); travou = false; } }, true);
    $$("[data-vira]", cx).forEach((b) => b.onclick = () => b.dataset.vira > 0 ? sai(-1) : volta());
    $("#outro").onclick = () => sai(-1); $("#esse").onclick = fica;
    arruma();
  }

  /* ---------- resultado: presente ---------- */
  function resultado() {
    const eu = E.modo === "eu", a = ordem(CENAS, E.resp)[0], r = PERFIS[a]; corPerfil(r);
    const itens = escolher(E.resp, eu ? {} : { rel: E.rel, ...nosDois(E.resp) }), nos = eu ? null : nosDois(E.resp);
    let querido = itens[0];
    const provas = CENAS.map((q, k) => q.op[E.resp[k]]).filter(Boolean).sort((x, y) => (y.p[a] || 0) - (x.p[a] || 0)).slice(0, 3);
    const quem = eu ? (E.nome ? `${E.nome}, você é` : "Você é") : trocar("{Nome} é");
    const provasHTML = `<div class="provas"><h2>As provas</h2><ul>${provas.map((o) => `<li>${esc(trocar(o.prova))}</li>`).join("")}</ul></div>`;
    // presente pra alguém: quem respondeu veio atrás do presente, então ele abre a tela
    mostrar("resultado", `
${eu ? `<section class="res-topo"><div class="lado"><div class="boneco">${boneco(a, r)}</div><div class="falas"><p class="quem-e">${esc(quem)}</p><h1>${esc(r.titulo)}</h1><p class="desc">${esc(r.eu)}</p>
${provasHTML}</div></div></section>
${acoesEu()}
<section class="faixa papel" id="sec-presente"><div><h2>O que tem a sua cara</h2><p class="apoio">São cinco. Arrasta pro lado pra ver os outros e toca em “Quero esse!” quando bater o olho.</p>
${baralhoHTML(itens)}</div></section>` : `<section class="achado" id="sec-presente"><div>
<div class="quem"><div class="boneco">${boneco(a, r)}</div><div><p class="quem-e">${esc(quem)}</p><p class="titulo">${esc(r.titulo)}</p></div></div>
<div class="titulos"><h1>${esc(trocar("O presente {denome}"))}</h1>${nos.sentir ? `<p class="recado">“${esc(Mai(frase(nos.sentir, nos.perto)))}”</p>` : ""}</div>
<div class="escolha">${baralhoHTML(itens)}</div></div></section>
<div class="barra" id="barra" inert></div>`}
${eu ? "" : `<section class="faixa" id="sec-bilhete"><div><h2>Falta só o bilhete</h2><p class="apoio">Já deixei escrito. Pode mexer à vontade.</p><div class="bilhete">
<textarea id="bilhete" name="bilhete" aria-label="Texto do bilhete" spellcheck="false"></textarea>
<div class="tons" role="group" aria-label="Tom do bilhete">${["Com carinho", "Com graça", "Curtinho"].map((t, k) => `<button type="button" data-tom="${k}" aria-pressed="${!k}">${t}</button>`).join("")}</div>
<button type="button" class="bt tinta" id="copia">Copiar o bilhete</button></div></div></section>`}
<section class="faixa papel"><div><h2>Os cinco, lado a lado</h2>${listaHTML(itens)}</div></section>
${eu ? "" : `<section class="faixa perfil"><div class="lado"><div><h2>${esc(quem)} “${esc(r.titulo)}”</h2><p class="apoio">${esc(trocar(r.outro))}</p></div>${provasHTML}</div></section>`}
${compartilhar(eu ? "Mostra pra todo mundo" : "Conta o perfil, guarda o segredo", eu ? "A imagem já vai no tamanho do stories." : "A imagem mostra só o perfil. O presente continua surpresa.")}
${proximo(eu ? `<button type="button" class="bt forte" data-ir="inicio">Escolher um presente</button>` : `<button type="button" class="bt forte" data-ir="inicio">Mais uma pessoa</button><button type="button" class="bt" data-ir="eu">Agora sobre mim</button>`, eu ? "Agora pensa em outra pessoa" : "Quem é o próximo da lista?")}`);
    ligaIr(); ligaLoja(); if (eu) descer("Agora vem a melhor parte", "#sec-eu");
    baralho(itens, (x) => { querido = x; if (eu) { ligaIndireta(); avisar("Anotado. Agora manda a indireta."); $("#sec-eu").scrollIntoView({ behavior: "smooth" }); } else { avisar("Boa escolha! Falta só o bilhete."); naBarra(x); setTimeout(() => $("#sec-bilhete")?.scrollIntoView({ behavior: calmo() ? "auto" : "smooth" }), 900); } }, (x) => naBarra(x));
    naBarra(querido);
    if (!eu) {
      const s = nos.sentir, l = nos.perto < 3;
      const textos = !s ? r.bilhetes : [`${r.bilhetes[0]} ${l ? s.fiml : s.fim}`, r.bilhetes[1], `{voc}, ${frase(s, nos.perto)}.`];
      const bil = $("#bilhete"); const poe = (k) => { bil.value = trocar(textos[k]); bil.style.height = "auto"; bil.style.height = bil.scrollHeight + 6 + "px"; }; poe(0); bil.oninput = () => { bil.style.height = "auto"; bil.style.height = bil.scrollHeight + 6 + "px"; };
      $$("[data-tom]").forEach((b) => b.onclick = () => { $$("[data-tom]").forEach((o) => o.setAttribute("aria-pressed", o === b)); poe(b.dataset.tom); });
      $("#copia").onclick = () => copiar(bil.value, "Bilhete copiado");
      prepararImagem(a, r, trocar("{Nome} é"), trocar(r.outro), `Fiz o teste do presente pra ${trocar("{nome}")} e deu “${r.titulo}”. Faz com alguém também: ${base()}`);
    } else {
      function ligaIndireta() { const b = $("#indireta"); b.href = zap(`Fiz um teste e deu “${r.titulo}”. Isso não é uma indireta. (É uma indireta.)\n${linkIndireta(querido)}`); $("#qual").textContent = `Junto vai o seu preferido: ${querido.n.toLowerCase()}.`; }
      ligaIndireta();
      $("#desafio").href = zap(`Duvido você acertar 5 de 5 sobre mim:\n${linkDesafio()}`);
      $("#copiad").onclick = () => copiar(linkDesafio(), "Link do desafio copiado");
      $("#indireta").onclick = () => medir("indireta"); $("#desafio").onclick = () => medir("desafio-enviado");
      prepararImagem(a, r, E.nome ? E.nome + " é" : "Eu sou", r.eu, `Fiz o teste e deu “${r.titulo}”. Qual é o seu? ${base()}#eu`);
      if (E.querDesafio) setTimeout(() => $("#sec-eu")?.scrollIntoView({ behavior: calmo() ? "auto" : "smooth" }), 1600);
    }
  }
  /* barra de baixo: passou do presente, ele continua a um toque */
  function naBarra(x) {
    const b = $("#barra"); if (!b) return; const j = lojas(x)[0];
    b.innerHTML = `${desenho(x.d)}<b>${esc(x.n)}</b>${aLoja(x, j, "bt forte", "Ver preço")}`;
    $("[data-loja]", b).addEventListener("click", () => foiPraLoja(j.id + "-" + x.id));
    if (b.dataset.on) return; b.dataset.on = 1;
    new IntersectionObserver((v, o) => { if (!b.isConnected) return o.disconnect(); const e = v[v.length - 1], on = !e.isIntersecting && e.boundingClientRect.top < 0; b.classList.toggle("on", on); b.inert = !on; }).observe($(".escolha"));
  }
  /* botão que fica na tela até a pessoa chegar no que interessa */
  function descer(texto, alvo) {
    const el = $(alvo), topo = $(".res-topo"); if (!el || !topo) return;
    topo.insertAdjacentHTML("beforeend", `<button type="button" class="bt forte descer" id="descer">${esc(texto)}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15M5 12l7 7 7-7"/></svg></button>`);
    const b = $("#descer"); b.onclick = () => { medir("desceu"); el.scrollIntoView({ behavior: calmo() ? "auto" : "smooth" }); };
    new IntersectionObserver((v, o) => { if (!b.isConnected) return o.disconnect(); const e = v[v.length - 1], some = e.isIntersecting || e.boundingClientRect.top < 0; b.classList.toggle("some", some); b.inert = some; }, { rootMargin: "99999px 0px -35% 0px" }).observe(el);
  }
  function acoesEu() {
    const ind = `<div class="acao" style="--c:#FFD66B"><h3>Manda a indireta</h3><p>A pessoa abre um link com o seu perfil e o presente que você quer. Você não pediu nada, foi o teste.</p><p id="qual"></p><a class="bt forte" id="indireta" target="_blank" rel="noopener">Mandar no WhatsApp</a></div>`;
    const des = `<div class="acao" style="--c:#A9E2CB"><h3>Quem te conhece de verdade?</h3><p>Manda as mesmas cinco perguntas. A pessoa tenta adivinhar o que você respondeu e sai com uma nota.</p><a class="bt forte" id="desafio" target="_blank" rel="noopener">Desafiar no WhatsApp</a><button type="button" class="leve" id="copiad">Copiar o link</button></div>`;
    return `<section class="faixa papel" id="sec-eu"><div><h2>Agora é com os outros</h2><div class="duas">${E.querDesafio ? des + ind : ind + des}</div></div></section>`;
  }
  const compartilhar = (t, s) => `<section class="faixa"><div class="espalha"><div><h2>${esc(t)}</h2><p class="apoio">${esc(s)}</p><div class="botoes"><a class="bt forte" id="zap" target="_blank" rel="noopener">Mandar no WhatsApp</a><button type="button" class="bt" id="imagem">Salvar a imagem</button></div><p class="apoio" id="dica-zap" hidden></p></div><div class="previa" id="previa"></div></div></section>`;
  const proximo = (bts, t) => `<section class="faixa"><div><h2>${esc(t)}</h2><div class="botoes">${bts}</div></div></section>${maisUm()}<footer class="rodape"><p>${temComissao() ? avisoAfiliado() : "Valores aproximados. Confira o preço na loja."}</p>${avisoPixel()}</footer>`;

  /* ---------- resultado de quiz avulso ---------- */
  function resultadoQuiz() {
    const q = Q(), a = ordem(q.perguntas, E.resp)[0], r = q.resultados[a], par = q.resultados[r.par], rival = q.resultados[r.rival]; corPerfil(r);
    const dupla = par && rival ? `<section class="faixa papel" id="sec-dupla"><div><h2>Com quem você se entende</h2><div class="duas dupla">
<div class="acao" style="--c:${CLARO[par.cor]}">${boneco(r.par, par, "")}<p>Se dá bem com</p><h3>${esc(par.titulo)}</h3></div>
<div class="acao" style="--c:${CLARO[rival.cor]}">${boneco(r.rival, rival, "")}<p>Vive em guerra com</p><h3>${esc(rival.titulo)}</h3></div></div></div></section>` : "";
    const presente = q.depois === "presente" ? `<section class="faixa papel"><div><h2>Bora melhorar essa fama?</h2><p class="apoio">${esc(r.conserto || "")} Pra quem é o próximo presente?</p>${turma()}</div></section>` : "";
    mostrar("resultado", `
<section class="res-topo"><div class="lado"><div class="boneco">${boneco(a, r)}</div><div class="falas"><p class="quem-e">${esc(q.quem)}</p><h1>${esc(r.titulo)}</h1><p class="desc">${esc(r.texto)}</p></div></div></section>
${dupla}${compartilhar("Marca quem é igualzinho", "A imagem já vai no tamanho do stories.")}${presente}${maisUm()}`);
    ligaIr(); if (presente) { preso = false; ligaTurma(); } descer("Com quem você combina?", "#sec-dupla");
    prepararImagem(a, r, q.eusou, r.texto, `${q.convite.replace("{titulo}", r.titulo)} ${base()}#${q.slug}`);
  }
  const INSTA = "https://www.instagram.com/souacertei/";
  /* no fim de qualquer quiz: puxa primeiro o que a pessoa ainda não fez, e por último o Instagram */
  function maisUm() {
    const c = colecao(), atual = E.modo === "quiz" ? E.quiz : E.modo;
    const fila = capas().filter((k) => k.slug !== atual && !(atual === "eu" && k.slug === "desafio")).sort((x, y) => !!c[x.slug] - !!c[y.slug]).slice(0, 3);
    return `<section class="faixa papel"><div><h2>Só mais um</h2><div class="quizzes" style="margin-top:22px">${fila.map(capaHTML).join("")}</div><button type="button" class="leve" data-ir="inicio" style="margin-top:20px">Ver todos os quizzes</button><p class="convite">Cansou de pergunta? <a class="leve" href="${JOGO}">Joga Cabe Mais Um</a></p></div></section>
<section class="faixa"><div><h2>A turma continua no Instagram</h2><p class="apoio">Todo dia tem desenho novo. E quase sempre parece alguém que você conhece.</p><div class="botoes"><a class="bt" href="${INSTA}" target="_blank" rel="noopener" data-insta>Seguir o @souacertei</a></div></div></section>`;
  }
  document.addEventListener("click", (e) => { if (e.target.closest?.("[data-insta]")) medir("instagram"); });

  /* ---------- desafio e indireta ---------- */
  function chegada(alvo, nome) {
    E = novo({ modo: "desafio", alvo, nome }); fundo("#A9E2CB");
    mostrar("chegada", `<section class="chama"><div class="boneco">${vivo({ jeito: "humor", olhos: "riso", boca: "aberto", cor: COR.azul })}</div><h1>${esc(trocar("{Nome} duvida que você acerte"))}</h1><p>${esc(trocar("São cinco perguntas. Responde o que {nome} responderia."))}</p><button type="button" class="bt forte" id="aceito">Aceito o desafio</button></section>`);
    $("#aceito").onclick = () => { medir("desafio-aceito"); guarda(); jogo(); };
  }
  function placar() {
    const n = E.vez, s = PLACAR[n], a = ordem(CENAS, E.alvo)[0], r = PERFIS[a], itens = escolher(E.alvo); corPerfil(r); if (n > 2) festa();
    const bravo = n < 2 ? { olhos: "aberto", boca: "o" } : { olhos: r.olhos, boca: r.boca };
    mostrar("resultado", `
<section class="res-topo"><div class="lado"><div class="boneco">${boneco(a, { ...r, ...bravo })}</div><div class="falas"><p class="quem-e">${esc(`Você acertou ${n} de 5 sobre ${E.nome || "essa pessoa"}`)}</p><h1>${esc(s.t)}</h1><p class="desc">${esc(s.s)}</p><div class="botoes"><a class="bt forte" id="conta" target="_blank" rel="noopener">Contar o placar</a></div></div></div></section>
<section class="faixa papel"><div><h2>${esc(trocar("Pra ficar bem com {nome}"))}</h2><p class="apoio">${esc(trocar(`O perfil é “${r.titulo}”. Estes combinam:`))}</p>${listaHTML(itens)}</div></section>
${proximo(`<button type="button" class="bt forte" data-ir="desafiar">Desafiar de volta</button><button type="button" class="bt" data-ir="inicio">Escolher um presente</button>`, "Agora é a sua vez")}`);
    $("#conta").href = zap(`Acertei ${n} de 5 sobre você. Veredito: “${s.t}”. Agora faz o seu que eu quero ver: ${base()}#eu`);
    if (n > 2) confete(innerWidth / 2, innerHeight * .35);
    medir("placar-" + n); ligaIr(); ligaLoja();
  }
  function indireta(resp, k, nome) {
    E = novo({ modo: "indireta", nome, resp }); const a = ordem(CENAS, resp)[0], r = PERFIS[a], x = PRESENTES.find((p) => p.id === k) || escolher(resp)[0]; corPerfil(r);
    const outros = escolher(resp).filter((y) => y.id !== x.id).slice(0, 3);
    mostrar("resultado", `
<section class="res-topo"><div class="lado"><div class="boneco">${boneco(a, r)}</div><div class="falas"><p class="quem-e">${esc(trocar("{Nome} jura que não é indireta"))}</p><h1>${esc(r.titulo)}</h1><p class="desc">${esc(trocar(r.outro))}</p></div></div></section>
<section class="faixa papel"><div><h2>Mas, se você perguntar…</h2><div class="baralho"><article class="carta" data-z="0" style="--z:0;cursor:auto"><div class="vitrine">${desenho(x.d)}<span class="rotulo">${esc(trocar("Escolhido por {nome}"))}</span></div><div class="corpo-c"><h3>${esc(x.n)}</h3><p>${esc(trocar(x.w))}</p><p class="faixa-preco">${PRECO[x.f]}, mais ou menos</p>${botoesLoja(x, " forte")}</div></article></div>
<h2 style="margin-top:44px;font-size:1.6rem">Também serve</h2>${listaHTML(outros)}</div></section>
${proximo(`<button type="button" class="bt forte" data-ir="eu">Mandar a minha indireta</button><button type="button" class="bt" data-ir="inicio">Presente pra outra pessoa</button>`, "Quer um desses também?")}`);
    medir("indireta-aberta"); ligaIr(); ligaLoja();
  }

  /* ---------- copiar e imagem do stories ---------- */
  async function copiar(t, ok) {
    try { await navigator.clipboard.writeText(t); avisar(ok); }
    catch {
      const a = document.createElement("textarea"); a.value = t; a.style.cssText = "position:fixed;opacity:0"; document.body.append(a); a.select();
      let foi = false; try { foi = document.execCommand("copy"); } catch { /* cai no aviso */ } a.remove(); avisar(foi ? ok : "Não consegui copiar. Segura o texto e copia por lá.");
    }
  }
  async function prepararImagem(a, r, quem, desc, texto) {
    const bz = $("#zap"); let arq = null, png = null;   // a imagem fica pronta antes do toque: o celular só deixa mandar se for na hora
    const noCelular = () => window.self === window.top && matchMedia("(pointer: coarse)").matches && !!navigator.canShare?.({ files: [arq] });
    const recado = (t) => { avisar(t); const p = $("#dica-zap"); if (p) { p.hidden = false; p.textContent = t; } };
    bz.href = zap(texto);
    bz.onclick = (e) => {
      medir("compartilhou-" + a);
      if (window.self !== window.top) return recado("Aqui na prévia vai só o texto. No site a imagem vai junto.");
      if (!arq) return;
      if (noCelular()) { e.preventDefault(); return void navigator.share({ files: [arq], text: texto }).catch((x) => { if (x.name !== "AbortError") location.href = zap(texto); }); }
      // computador, ou navegador que não manda imagem: o texto vai pelo link e a imagem fica copiada pra colar
      const falhou = () => recado("Foi só o texto. Pra mandar a imagem também, toca em “Salvar a imagem”.");
      if (matchMedia("(pointer: coarse)").matches || !png || !window.ClipboardItem) return falhou();
      navigator.clipboard.write([new ClipboardItem({ "image/png": png })]).then(() => recado("A imagem já está copiada. Na conversa, é só colar (Ctrl+V)."), falhou);
    };
    const cv = document.createElement("canvas"), L = 1080, A = 1920, c = cv.getContext("2d"); cv.width = L; cv.height = A;
    try { await Promise.all(['800 100px "Bricolage Grotesque"', '700 40px "Plus Jakarta Sans"', '500 40px "Plus Jakarta Sans"'].map((f) => document.fonts.load(f))); } catch { /* usa a fonte do sistema */ }
    c.fillStyle = CLARO[r.cor]; c.fillRect(0, 0, L, A);
    c.save(); c.translate(L / 2, 760); c.fillStyle = "rgba(255,255,255,.38)";
    for (let i = 0; i < 12; i++) { c.rotate(Math.PI / 6); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 1500, -.13, .13); c.fill(); } c.restore();
    const tinta = COR.tinta, linhas = (t, f, max) => { c.font = f; const o = []; let l = ""; for (const p of t.split(" ")) { if (l && c.measureText(l + " " + p).width > max) { o.push(l); l = p; } else l = l ? l + " " + p : p; } return [...o, l]; };
    const svg = boneco(a, r).replace("<svg ", `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="864" `);
    const img = new Image(); await new Promise((ok) => { img.onload = ok; img.onerror = ok; img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg); });
    c.drawImage(img, L / 2 - 340, 320, 680, 734);
    c.fillStyle = tinta; c.textAlign = "center"; c.textBaseline = "alphabetic";
    c.font = '700 50px "Plus Jakarta Sans", sans-serif'; c.fillText(quem, L / 2, 1160, 940);
    let tam = 130, ls = linhas(r.titulo, `800 ${tam}px "Bricolage Grotesque", sans-serif`, 940); while ((ls.length > 3 || ls.some((l) => c.measureText(l).width > 960)) && tam > 80) ls = linhas(r.titulo, `800 ${tam -= 8}px "Bricolage Grotesque", sans-serif`, 940);
    let y = 1160 + tam * 1.05; ls.forEach((l) => { c.fillText(l, L / 2, y); y += tam * 1.0; });
    y += 6; linhas(desc, '500 42px "Plus Jakarta Sans", sans-serif', 860).slice(0, 6).forEach((l) => { c.fillText(l, L / 2, y); y += 58; });
    c.font = '800 76px "Bricolage Grotesque", sans-serif'; c.fillText("acertei.", L / 2, 270);
    if (CONFIG.endereco) { c.font = '700 40px "Plus Jakarta Sans", sans-serif'; c.fillText(CONFIG.endereco.replace(/^https?:\/\//, "").replace(/\/$/, ""), L / 2, 1850); }
    const url = cv.toDataURL("image/jpeg", .9), pv = $("#previa"); if (!pv) return;
    pv.innerHTML = `<img src="${url}" width="1080" height="1920" alt="Imagem do resultado ${esc(r.titulo)} pra compartilhar">`;
    const blob = await new Promise((ok) => cv.toBlob(ok, "image/jpeg", .92)); arq = new File([blob], "acertei.jpg", { type: "image/jpeg" });
    if (!pv.isConnected) return;   // já foi pra outra tela
    if (!matchMedia("(pointer: coarse)").matches) cv.toBlob((b) => png = b, "image/png");
    $("#imagem").onclick = async () => {
      medir("imagem-" + a);
      if (window.self !== window.top) return avisar("Aqui na prévia, segura o dedo na imagem pra salvar.");
      if (noCelular()) { try { await navigator.share({ files: [arq] }); } catch { /* desistiu de compartilhar */ } return; }
      const l = document.createElement("a"); l.href = URL.createObjectURL(blob); l.download = "acertei.jpg"; l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 4000); avisar("Imagem salva");
    };
  }

  /* ---------- entrada ---------- */
  function rota() {
    const h = location.hash.slice(1); let m;
    if ((m = /^d-([0-5]{5})-([0-9a-f]*)$/.exec(h))) return chegada([...m[1]].map(Number), deshex(m[2]));
    if ((m = /^i-([0-5]{5})-([a-z]+)-([0-9a-f]*)$/.exec(h))) return indireta([...m[1]].map(Number), m[2], deshex(m[3]));
    if ((m = /^pra-(\w+)$/.exec(h)) && PESSOAS[m[1]]) return comecar({ modo: "outro", rel: m[1] });
    if (h === "eu") return comecar({ modo: "eu" });
    if (QUIZZES.some((q) => q.slug === h)) return comecar({ modo: "quiz", quiz: h });
    abertura(false);
  }
  $("#logo-caixa").innerHTML = pacote({ fase: 5 });
  addEventListener("hashchange", () => { if (location.hash) rota(); });
  rota();
})();
