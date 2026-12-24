/* Cabe Mais Um | tela: desenha, escuta o dedo, faz graça. As regras ficam em partida.js */
(() => {
  const $ = (s) => document.querySelector(s), MEIA = Partida.MEIA, ULTIMO = Partida.ULTIMO, L = AJUSTE.larg, A = AJUSTE.alt, K = COR.tinta, TAU = Math.PI * 2;
  const QUIZ = "https://acertei.peneiragrupos.com.br/";
  const tela = $("#tela"), c = tela.getContext("2d");
  const pouco = matchMedia("(prefers-reduced-motion: reduce)"), calmo = () => pouco.matches;
  const guarda = { le(k) { try { return localStorage.getItem(k); } catch { return null; } }, poe(k, v) { try { localStorage.setItem(k, v); } catch { /* sem armazenamento */ } } };
  const num = (n) => n.toLocaleString("pt-BR"), sorteia = (a) => a[Math.floor(Math.random() * a.length)], limita = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---------- medidas da tela ----------
     Em volta da caixa (medidas do jogo): 100 em cima pro boneco pendurado, 78 da frente com a cara, 14 dos pés, 44 da fila dos nove */
  const CIMA = 100, FRENTE = 78, PE = 14, FILA = 44, PAREDE = 11, TOPO = 58;
  let E = 1, X0 = 0, Y0 = 0, LT = 0, AT = 0, dpr = 1, teto = 2, preparo = 0;
  function mede(soTela) {
    const seguro = parseFloat(getComputedStyle($("header")).top) || 0;
    LT = innerWidth; AT = innerHeight; dpr = Math.min(devicePixelRatio || 1, teto);
    const alto = AT - TOPO - seguro - 6, total = CIMA + A + FRENTE + PE + FILA;
    E = Math.min((LT - 12) / (L + 2 * PAREDE + 8), alto / total, 1.35);
    X0 = (LT - L * E) / 2; Y0 = TOPO + seguro + CIMA * E + Math.max(0, (alto - total * E) * .4);
    tela.width = Math.round(LT * dpr); tela.height = Math.round(AT * dpr);
    const capa = $("#capa").style; capa.left = X0 + "px"; capa.top = Y0 + "px"; capa.width = L * E + "px"; capa.height = A * E + "px"; capa.fontSize = 17 * E + "px";
    const f = $("#fala").style; f.left = X0 + 134 * E + "px"; f.top = Y0 + (A + PAREDE + 9) * E + "px"; f.width = Math.max((L - 134) * E, Math.min(196, LT - X0 - 134 * E - 10)) + "px"; f.height = Math.max(37, 52 * E) + "px"; f.fontSize = Math.max(12.500, 16.500 * E) + "px";
    if (soTela) return; const n = ++preparo; return Bonecos.prepara(E * dpr).then(() => { if (n === preparo) { miniaturas(); mostraProx(); filaFeita = ""; } });
  }
  let esperaMede; addEventListener("resize", () => { mede(true); clearTimeout(esperaMede); esperaMede = setTimeout(() => mede(), 120); });

  const PARADO = { px: 0, py: 0, pisca: false };
  function retrato(cv, k, folga = 1.3, cara = PARADO) {   // boneco sozinho num quadradinho
    const x = cv.getContext("2d"), e = cv.width / (132 * folga); x.clearRect(0, 0, cv.width, cv.height);
    x.save(); x.translate(cv.width / 2, cv.height * .57); x.scale(e, e); x.translate(-100, -124); Bonecos.corpo(x, k, cara); Bonecos.topo(x, k, 1); x.restore();
  }
  const miniaturas = () => document.querySelectorAll(".conta canvas").forEach((v) => retrato(v, +v.dataset.k));

  /* ---------- estado ---------- */
  let p, fase = "capa", parado = false, mirando = false, dedo = null, cenaT = 0, congela = 0, tremor = 0, fimT = 0, foto = null, anuncio = null;
  let pecas = [], textos = [], aneis = [], recorde = +guarda.le("cabe_recorde") || 0, recordeAntes = recorde, passouRecorde = false, alvoDesafio = 0, passouAlvo = false;
  const caixa = { px: 0, py: 0, pisca: 0, prox: 2, boca: "", bocaT: 0, incha: 0, pulo: 0, puloV: 0, falaT: 0, falaPeso: 0 };
  const vistos = new Set(), fila = Array(9).fill(0);
  { const m = /^#d-(\d{1,7})$/.exec(location.hash); if (m) alvoDesafio = +m[1]; }

  function nova() {
    p = new Partida(ouve); vistos.clear(); vistos.add(0); fila.fill(0); pecas = []; textos = []; aneis = []; anuncio = null;
    recordeAntes = recorde; passouRecorde = passouAlvo = false; foto = null; tremor = congela = 0; caixa.boca = ""; caixa.falaPeso = 0; mostrado = 0; $("#pontos").textContent = "0";
    $("#recorde").textContent = alvoDesafio ? `pra passar: ${num(alvoDesafio)}` : recorde ? `recorde ${num(recorde)}` : "";
    fundo(0); mostraProx();
  }
  const fundo = (k) => { const f = CLARO[BONECO[ORDEM[k]].cor]; document.body.style.setProperty("--fundo", f); $('meta[name="theme-color"]').content = f; };
  const mostraProx = () => p && retrato($("#prox"), p.prox, 1.35);

  /* ---------- a caixa fala ---------- */
  const FALAS = {
    comeco: ["Cabe mais um.", "Pode mandar.", "Tem espaço de sobra.", "Cabe. Confia."],
    meio: ["Cabe, com jeitinho.", "Encolhe a barriga aí.", "Aperta que vai.", "Um do ladinho do outro."],
    cheio: ["Cabe... se ninguém respirar.", "Eu já fechei mala pior.", "Alguém pisou em mim.", "Cabe. Eu acho. Talvez."],
    perigo: ["Tá saindo pelo teto!", "Segura! Segura!", "Não olha. Só junta.", "Ai, ai, ai, ai!"],
    combo: ["Que organização!", "Isso! Mais espaço!", "Respirei.", "De novo! De novo!"],
    meia: ["Ih. Meia.", "Quem deu meia?", "Outra meia. Ninguém pediu."],
    tchau: ["Tchau, meia.", "Meia resolvida.", "Essa ninguém troca."]
  };
  let ultimaFala = "";
  function fala(t, peso = 1, dura = 2.6) {
    if (caixa.falaT > 0 && peso < caixa.falaPeso) return; if (Array.isArray(t)) { const o = t.filter((x) => x !== ultimaFala); t = sorteia(o); }
    ultimaFala = t; caixa.falaT = dura; caixa.falaPeso = peso; const f = $("#fala"); f.textContent = t;
    if (!calmo()) f.animate([{ transform: "scale(.88)" }, { transform: "scale(1.04)" }, { transform: "scale(1)" }], { duration: 240, easing: "ease-out" });
  }

  /* ---------- o que acontece na partida ---------- */
  const novaCara = (o) => o.cara || (o.cara = { px: 0, py: 0, pisca: false, prox: Math.random() * 4, olhos: null, boca: null, q: 0, qv: 0, topo: 1, feliz: 0 });
  function ouve(tipo, d) {
    if (tipo === "soltou") { novaCara(d); if (d.k >= 0) vistos.add(d.k); Som.solta(Math.max(0, d.k)); mostraProx(); navigator.vibrate?.(6); if (fase === "capa") { fase = "jogo"; Medir("comecou"); $("#capa").classList.add("foi"); fala(FALAS.comeco, 1); } else if (p.jogadas % 9 === 0) { const h = p.altura(); fala(h > .8 ? FALAS.cheio : h > .5 ? FALAS.meio : FALAS.comeco, 1); } }
    else if (tipo === "meia") { fala(p.meias === 1 ? "Ih. Meia. Junta dois do lado que ela some." : FALAS.meia, 4, p.meias === 1 ? 4.5 : 2.6); caixa.boca = "reto"; caixa.bocaT = 1.6; Som.meia(); }
    else if (tipo === "bateu") {
      const f = Math.min(1, d.f / 800), v = Math.abs(d.ny) > .6 ? 1 : -.6;
      for (const o of [d.A, d.B]) if (o) { const z = novaCara(o); z.qv += f * v * (o.caindo ? 5.500 : 2.2); if (f > .35 && !o.caindo) o.susto = .4; }
      Som.bate(d.B.k, d.f); if (!d.A) caixa.puloV += f * (1 + Math.max(0, d.B.k)) * 22;
      if (d.f > 380) poeira(d.B.x - d.nx * d.B.hx, d.B.y - d.ny * d.B.hy);
    }
    else if (tipo === "juntou" || tipo === "sumiu") juntou(tipo, d);
    else if (tipo === "tchauMeia") { fala(FALAS.tchau, 3); Som.tchauMeia(); texto(`+${d.ganho}`, d.x, d.y, 22, "#fff"); for (let k = 0; k < 9; k++) peca(d.x, d.y, k % 2 ? COR.coral : "#F4EFE6", 210); pecas.push({ meia: true, x: d.x, y: d.y, vx: (Math.random() - .5) * 240, vy: -430, a: d.c.a, w: 9, t: 0, dura: 1.3, e: d.c.hx / 66 }); }
    else if (tipo === "perigo") { fala(FALAS.perigo, 5, 1.8); Som.perigo(); navigator.vibrate?.([20, 40, 20]); }
    else if (tipo === "fim") acabou();
  }
  function juntou(tipo, d) {
    const cor = tipo === "sumiu" ? COR.lilas : COR[BONECO[ORDEM[d.k]].cor], n = tipo === "sumiu" ? 9 : d.k, med = d.c ? d.c.cheio.hx : 110;
    if (d.c) { const z = novaCara(d.c); z.q = -.25; z.qv = 3.4; z.feliz = 1; }
    aneis.push({ x: d.x, y: d.y, r: med, t: 0, cor });
    for (let k = 0; k < 5 + n * 1.6; k++) peca(d.x, d.y, k % 3 ? cor : COR.amarelo, 130 + n * 32);
    texto(d.combo > 1 ? `+${num(d.ganho)}  x${Math.min(d.combo, AJUSTE.vezesMax)}` : `+${num(d.ganho)}`, d.x, d.y - med * .55, 20 + n * 2 + Math.min(d.combo, 5) * 2, d.combo > 2 ? COR.amarelo : "#fff");
    if (!calmo()) { tremor = Math.min(9, tremor + Math.max(0, n - 2) * .95); if (n >= 4) congela = .03 + n * .006; }
    navigator.vibrate?.(n >= 5 ? [14, 20, 22] : 10);
    if (tipo === "sumiu") { Som.sofas(); fala("Dois sofás fora! Cabe MUITO mais um!", 6, 3.4); anuncio = { t: 0, texto: "Abriu espaço!", k: ULTIMO }; caixa.boca = "aberto"; caixa.bocaT = 2; }
    else {
      Som.junta(d.k, d.combo);
      if (!vistos.has(d.k)) { vistos.add(d.k); fila[d.k] = 1; if (d.k > 1) fala(BONECO[ORDEM[d.k]].fala, 3, 3); if (d.k >= 3) { anuncio = { t: 0, texto: BONECO[ORDEM[d.k]].nome, k: d.k }; fundo(d.k); } caixa.boca = "aberto"; caixa.bocaT = 1.2; }
      else if (d.combo >= 3) { fala(FALAS.combo, 2, 1.8); caixa.boca = "aberto"; caixa.bocaT = 1; }
    }
    if (!passouRecorde && recordeAntes > 0 && p.pontos > recordeAntes) { passouRecorde = true; texto("Recorde!", L / 2, 60, 40, COR.amarelo, 1.6); Som.festa(); }
    if (alvoDesafio && !passouAlvo && p.pontos > alvoDesafio) { passouAlvo = true; texto("Passou!", L / 2, 110, 40, COR.amarelo, 1.6); Som.festa(); $("#recorde").textContent = "desafio vencido"; }
  }
  const peca = (x, y, cor, f) => { if (pecas.length > (calmo() ? 10 : 90)) return; const a = Math.random() * TAU, v = f * (.4 + Math.random() * .8); pecas.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 90, a, w: (Math.random() - .5) * 16, t: 0, dura: .5 + Math.random() * .45, cor, m: 4 + Math.random() * 4.500 }); };
  const poeira = (x, y) => { if (!calmo()) for (let k = 0; k < 4; k++) pecas.push({ x, y, vx: (k - 1.5) * 60, vy: -30 - Math.random() * 30, a: 0, w: 0, t: 0, dura: .32, cor: "#fff", m: 4, bola: true }); };
  const texto = (t, x, y, tam, cor, dura = .95) => {   // um não cai em cima do outro
    const o = { t, x: limita(x, 58, L - 58), y: Math.max(y, 18), tam, cor, dura, i: 0 };
    for (const b of textos) if (Math.abs(b.x - o.x) < 110 && Math.abs(b.y - b.i / b.dura * 34 - o.y) < 28) o.y = b.y - b.i / b.dura * 34 - 30;
    textos.push(o);
  };

  /* ---------- o tempo passa ---------- */
  let antes = 0, sobra = 0, mostrado = 0, lentos = 0, contados = 0;
  function quadro(agora) {
    requestAnimationFrame(quadro);
    const bruto = (agora - antes) / 1000 || 0; antes = agora; if (parado || document.hidden) { sobra = 0; if (parado) desenha(0); return; }
    const dt = Math.min(.05, bruto);
    // aparelho lento: baixa a nitidez uma vez ou duas em vez de engasgar
    if (fase === "jogo" && bruto < .25) { contados++; if (bruto > .026) lentos++; if (contados >= 120) { if (lentos > 60 && dpr > 1) { teto = Math.max(1, dpr - .5); mede(true); } contados = lentos = 0; } }
    anda(dt); desenha(dt);
  }
  function anda(dt) {
    cenaT += dt;
    if (congela > 0) congela -= dt;
    else if (fase !== "cartao" && !(fase === "fim" && fimT < .55)) { sobra += dt; let n = 0; while (sobra >= 1 / 60 && n++ < 3) { p.passo(1 / 60); sobra -= 1 / 60; } if (n >= 3) sobra = 0; }
    if (fase === "capa" && !mirando && !calmo()) p.mira(L / 2 + Math.sin(cenaT * 1.5) * 95);
    if (fase === "fim") { const a = fimT; fimT += dt; if (a < .55 && fimT >= .55) { p.estoura(); tremor = calmo() ? 0 : 12; for (let k = 0; k < 36; k++) peca(Math.random() * L, 20 + Math.random() * 120, sorteia([COR.coral, COR.amarelo, COR.menta, COR.azul, COR.rosa]), 420); fala("Não coube.", 9, 9); } if (a < 1.75 && fimT >= 1.75) cartao(); }
    tremor = Math.max(0, tremor - dt * 22);
    const z = caixa; z.puloV = limita(z.puloV, -160, 160); z.puloV += (-z.pulo * 330 - z.puloV * 15) * dt; z.pulo = limita(z.pulo + z.puloV * dt, -6, 6); z.bocaT -= dt; if (z.bocaT <= 0) z.boca = ""; z.falaT -= dt; if (z.falaT <= 0) z.falaPeso = 0;
    if ((z.prox -= dt) < 0) { z.pisca = z.pisca ? 0 : 1; z.prox = z.pisca ? .13 : 1.8 + Math.random() * 3; }
    z.incha += ((fase === "jogo" ? p.perigo * 9 + Math.max(0, p.altura() - .55) * 9 : 0) - z.incha) * Math.min(1, dt * 5);
    for (const o of p.mundo.corpos) vive(o, dt);
    for (const l of [pecas, textos, aneis]) for (let i = l.length - 1; i >= 0; i--) { const o = l[i]; if (l === textos ? (o.i += dt) > o.dura : (o.t += dt) > (o.dura || .34)) l.splice(i, 1); else if (l === pecas) { o.vy += (o.bola ? 0 : 900) * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.a += o.w * dt; } }
    if (anuncio && (anuncio.t += dt) > 1.7) anuncio = null;
    for (let k = 0; k < 9; k++) fila[k] = Math.max(0, fila[k] - dt * 1.6);
    if (mostrado !== p.pontos) { const d = p.pontos - mostrado; mostrado += Math.max(1, Math.ceil(d * Math.min(1, dt * 12))); if (mostrado > p.pontos) mostrado = p.pontos; $("#pontos").textContent = num(mostrado); }
  }
  /* cada boneco: olha, pisca, se espreme, faz careta */
  function vive(o, dt) {
    const z = novaCara(o), alvo = foco(o), dx = alvo.x - o.x, dy = alvo.y - o.y, d = Math.hypot(dx, dy) || 1, k = Math.cos(o.a), s = Math.sin(o.a);
    const lx = (dx * k + dy * s) / d, ly = (-dx * s + dy * k) / d, m = Math.min(1, dt * 9); z.px += (lx - z.px) * m; z.py += (ly - z.py) * m;
    if ((z.prox -= dt) < 0) { z.pisca = !z.pisca; z.prox = z.pisca ? .12 : 1.5 + Math.random() * 4.5; }
    z.qv += (-z.q * 420 - z.qv * 17) * dt; z.q = limita(z.q + z.qv * dt, -.3, .3);
    o.susto = Math.max(0, o.susto - dt); z.feliz = Math.max(0, z.feliz - dt);
    const amassa = Math.min(1, o.aperto / 9);
    if (o.fora > .15 || fase === "fim") { z.olhos = "susto"; z.boca = fase === "fim" ? "aberto" : "onda"; }
    else if (o.caindo) { z.olhos = "susto"; z.boca = "aberto"; }
    else if (z.feliz > 0) { z.olhos = "riso"; z.boca = "aberto"; }
    else if (o.susto > 0) { z.olhos = "susto"; z.boca = "o"; }
    else if (amassa > .8) { z.olhos = "aperto"; z.boca = "onda"; }
    else { z.olhos = z.boca = null; }
    let alto = 1; if (!o.caindo) for (const j of p.mundo.contatos) if (j.sep < 1 && (j.A === o || j.B === o)) { const g = j.A === o ? 1 : -1; if ((j.nx * s - j.ny * k) * g > .6) { alto = .5; break; } }
    z.topo += (alto - z.topo) * Math.min(1, dt * 14);
  }
  /* pra onde todo mundo olha: quem está caindo; senão, quem está pendurado */
  let caindo = null; const mirado = { x: 0, y: 0 };
  function foco(o) { if (!caindo || !caindo.caindo || caindo.fora_do_mundo) caindo = p.mundo.corpos.find((q) => q.caindo) || null; if (caindo && caindo !== o) return caindo; if (o.caindo) { mirado.x = o.x; mirado.y = A; } else { mirado.x = p.x; mirado.y = -60; } return mirado; }

  /* ---------- desenho ---------- */
  function boneco(x, o, k, px, py, ang, e, z, camada) {
    x.save(); x.translate(px, py); if (z.q) { const q = calmo() ? z.q * .4 : z.q; x.scale(1 + q, 1 - q); } x.rotate(ang); x.scale(e, e); x.translate(-100, -124);
    if (camada !== 2) Bonecos.corpo(x, k, z); if (camada !== 1) Bonecos.topo(x, k, z.topo ?? 1); x.restore();
  }
  function membros(x, k, px, py, e, solto) {   // perninhas penduradas; caindo, os braços sobem
    const b = calmo() ? 0 : Math.sin(cenaT * (solto ? 26 : 5)) * (solto ? 9 : 5), sw = Math.max(6, 2.3 / e);
    x.save(); x.translate(px, py); x.scale(e, e); x.translate(-100, -124); x.strokeStyle = K; x.lineWidth = sw; x.lineCap = "round"; x.beginPath();
    x.moveTo(78, 180); x.lineTo(76 + b, 206); x.lineTo(68 + b, 207); x.moveTo(122, 180); x.lineTo(124 - b, 206); x.lineTo(132 - b, 207);
    if (solto && k >= 0) { x.moveTo(36, 120); x.quadraticCurveTo(14, 110, 12 + b, 84); x.moveTo(164, 120); x.quadraticCurveTo(186, 110, 188 - b, 84); } x.stroke(); x.restore();
  }
  function parede(x, lado, b) { const d = lado < 0 ? 0 : L, f = lado * PAREDE; x.beginPath(); x.moveTo(d, 0); x.quadraticCurveTo(d + lado * b * 2, A / 2, d, A + PAREDE); x.lineTo(d + f, A + PAREDE); x.quadraticCurveTo(d + f + lado * b * 2, A / 2, d + f, 0); x.closePath(); x.fill(); x.stroke(); }

  /* cena inteira nas medidas do jogo; serve pra tela e pra imagem de compartilhar */
  function cena(x, limpa) {
    const b = limpa ? 0 : caixa.incha, py = limpa ? 0 : caixa.pulo; x.lineJoin = x.lineCap = "round"; x.strokeStyle = K; x.lineWidth = 3.500;
    // pés e fundo de dentro
    x.fillStyle = "rgba(31,26,23,.13)"; x.beginPath(); x.ellipse(L / 2, A + PAREDE + FRENTE + PE, L * .46, 8, 0, 0, TAU); x.fill();
    x.lineWidth = 6; x.beginPath(); x.moveTo(L * .3, A + FRENTE); x.lineTo(L * .3, A + PAREDE + FRENTE + PE - 5); x.lineTo(L * .3 - 14, A + PAREDE + FRENTE + PE - 5); x.moveTo(L * .7, A + FRENTE); x.lineTo(L * .7, A + PAREDE + FRENTE + PE - 5); x.lineTo(L * .7 + 14, A + PAREDE + FRENTE + PE - 5); x.stroke(); x.lineWidth = 3.500;
    x.fillStyle = "#FBE9C6"; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(-b * 2, A / 2, 0, A + 4); x.lineTo(L, A + 4); x.quadraticCurveTo(L + b * 2, A / 2, L, 0); x.closePath(); x.fill();
    x.fillStyle = "rgba(211,142,80,.2)"; x.fillRect(0, 0, L, 13); x.fillRect(L / 2 - 17, 0, 34, A);
    // abas abertas
    const aba = Math.sin(cenaT * 2) * (calmo() ? 0 : 1.5) + b * .8; x.fillStyle = COR.kraft;
    for (const s of [-1, 1]) { const d = s < 0 ? -PAREDE : L + PAREDE, t = Math.min(26, Math.max(8, X0 / E - PAREDE - 4)); x.beginPath(); x.moveTo(d, 0); x.lineTo(d + s * t, 30 - aba * 2); x.lineTo(d + s * t, 78 - aba * 2); x.lineTo(d, 58); x.closePath(); x.fill(); x.stroke(); }

    if (fase !== "fim" || fimT < .55 || limpa) mundo(x, limpa);
    x.fillStyle = COR.kraft; x.strokeStyle = K; x.lineWidth = 3.500; parede(x, -1, b); parede(x, 1, b);
    // linha da boca da caixa: enche de vermelho enquanto tem alguém pra fora
    if (!limpa) {
      x.setLineDash([9, 9]); x.lineWidth = 2.500; x.strokeStyle = p.perigo > .05 ? COR.coral : "rgba(31,26,23,.28)"; x.beginPath(); x.moveTo(4, 0); x.lineTo(L - 4, 0); x.stroke(); x.setLineDash([]);
      if (p.perigo > .05) { x.lineWidth = 11; x.strokeStyle = K; x.beginPath(); x.moveTo(6, 0); x.lineTo(6 + (L - 12) * p.perigo, 0); x.stroke(); x.lineWidth = 6; x.strokeStyle = COR.coral; x.stroke(); }
    }
    frente(x, py, limpa);
    if (fase === "fim" && fimT >= .55 && !limpa) mundo(x, limpa);
  }
  function frente(x, py, limpa) {
    const y = A + py * .6, m = -PAREDE, w = L + 2 * PAREDE, h = FRENTE + PAREDE; x.strokeStyle = K; x.lineWidth = 3.500; x.fillStyle = COR.kraft; x.beginPath(); x.roundRect(m, y, w, h, [4, 4, 16, 16]); x.fill();
    x.fillStyle = "rgba(31,26,23,.1)"; x.fillRect(m + 2, y + h - 12, w - 4, 9); x.stroke();
    const px = 62, cy = y + 40, per = limpa ? 1 : p.perigo, mal = fase === "fim" || per > .15, ap = !limpa && p.altura() > .78;
    const ax = p.x - px, ay = (caindo ? caindo.y : -60) - cy, d = Math.hypot(ax, ay) || 1; caixa.px += (ax / d - caixa.px) * .15; caixa.py += (ay / d - caixa.py) * .15;
    x.save(); x.translate(px, cy); if (mal && !calmo()) x.translate(Math.sin(cenaT * 60) * 1.3, 0); x.scale(1.02, 1.02); x.translate(-100, -132);
    x.fillStyle = COR.rosa; x.globalAlpha = .9; x.beginPath(); x.ellipse(52, 143, 9, 6, 0, 0, TAU); x.ellipse(148, 143, 9, 6, 0, 0, TAU); x.fill(); x.globalAlpha = 1;
    const o = mal ? "susto" : caixa.boca === "aberto" ? "riso" : ap ? "aperto" : "aberto", pis = caixa.pisca && !mal;
    Bonecos.olho(x, 76, o, caixa.px, caixa.py, pis, COR.kraft, 4.500); Bonecos.olho(x, 124, o, caixa.px, caixa.py, pis, COR.kraft, 4.500);
    Bonecos.boca(x, mal ? (fase === "fim" ? "aberto" : "onda") : caixa.boca || (ap ? "onda" : "sorriso"), 4.500);
    if (mal || ap) { x.fillStyle = COR.ceu; x.lineWidth = 3; x.beginPath(); x.moveTo(158, 98); x.bezierCurveTo(164, 106, 166, 109, 166, 112); x.arc(158, 112, 8, 0, Math.PI); x.bezierCurveTo(150, 109, 152, 106, 158, 98); x.fill(); x.stroke(); }
    x.restore();
  }
  function mundo(x, limpa) {
    const C = p.mundo.corpos;
    for (const o of C) { const z = novaCara(o), e = o.hx / 66; if (o.caindo) membros(x, o.k, o.x, o.y, e, true); const t = o.fora > .15 && !calmo() && fase === "jogo" ? Math.sin(cenaT * 55) * 1.6 : 0; boneco(x, o, o.k, o.x + t, o.y, o.a, e, z, 1); }
    for (const o of C) boneco(x, o, o.k, o.x, o.y, o.a, o.hx / 66, novaCara(o), 2);
    if (limpa) return;
    for (const r of aneis) { const t = r.t / .34; x.globalAlpha = 1 - t; x.lineWidth = 9 * (1 - t) + 1; x.strokeStyle = "#fff"; x.beginPath(); x.arc(r.x, r.y, r.r * (.7 + t * .75), 0, TAU); x.stroke(); x.globalAlpha = 1; }
  }
  const pendurado = { px: 0, py: .4, pisca: false, q: 0, topo: 1 };
  function desenha() {
    const s = E * dpr, tx = tremor ? (Math.random() - .5) * tremor : 0, ty = tremor ? (Math.random() - .5) * tremor : 0;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, tela.width, tela.height); c.setTransform(s, 0, 0, s, (X0 + tx * E) * dpr, (Y0 + ty * E) * dpr);
    // linha de mira, por trás de tudo na boca
    cena(c, false);
    if (p.atual !== null && (fase === "jogo" || fase === "capa")) {
      const k = p.atual, m = Partida.medida(k), y = -52 + (calmo() ? 0 : Math.sin(cenaT * 3) * 2); let ate = A;
      for (const o of p.mundo.corpos) if (Math.abs(o.x - p.x) < o.hx + m.hx * .6) ate = Math.min(ate, o.y - o.hy);
      if (fase === "jogo") { c.strokeStyle = "rgba(31,26,23,.4)"; c.lineWidth = 3; c.setLineDash([2, 10]); c.beginPath(); c.moveTo(p.x, y + m.hy + 8); c.lineTo(p.x, Math.max(y + m.hy + 8, ate - 6)); c.stroke(); c.setLineDash([]); }
      const nasce = Math.min(1, (pendurado.t = pendurado.k === k && pendurado.n === p.jogadas ? pendurado.t + .09 : .3)); pendurado.k = k; pendurado.n = p.jogadas; pendurado.pisca = cenaT % 3.1 < .13;
      membros(c, k, p.x, y, m.hx / 66 * nasce, false); boneco(c, null, k, p.x, y, 0, m.hx / 66 * nasce, pendurado, 0);
    }
    for (const o of pecas) {
      if (o.meia) { boneco(c, null, MEIA, o.x, o.y, o.a, o.e, { px: 0, py: 0, olhos: "susto", boca: "aberto", q: 0 }, 1); continue; }
      const f = 1 - o.t / o.dura; c.save(); c.translate(o.x, o.y); c.rotate(o.a); c.fillStyle = o.cor; if (o.bola) { c.globalAlpha = f * .8; c.beginPath(); c.arc(0, 0, o.m, 0, TAU); c.fill(); } else { c.scale(Math.min(1, f * 2), Math.min(1, f * 2)); c.fillRect(-o.m, -o.m * .6, o.m * 2, o.m * 1.2); c.lineWidth = 1.800; c.strokeStyle = K; c.strokeRect(-o.m, -o.m * .6, o.m * 2, o.m * 1.2); } c.restore();
    }
    for (const t of textos) { const f = t.i / t.dura, e = f < .15 ? .6 + f / .15 * .5 : 1.1 - Math.min(.1, (f - .15)); letra(t.t, t.x, t.y - f * 34, t.tam * e, t.cor, f > .75 ? (1 - f) * 4 : 1); }
    if (anuncio) { const t = anuncio.t, e = t < .16 ? .7 + t / .16 * .3 : 1; letra(anuncio.texto, L / 2, 74, limita(620 / anuncio.texto.length, 22, 40) * e, "#fff", t > 1.4 ? (1.7 - t) / .3 : 1, L - 16); }
    filaDosNove();
  }
  function letra(t, x, y, tam, cor, alfa = 1, max) {
    c.font = `800 ${tam}px "Bricolage Grotesque", system-ui, sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; if (max) { const w = c.measureText(t).width; if (w > max) c.font = `800 ${tam * max / w}px "Bricolage Grotesque", system-ui, sans-serif`; }
    c.globalAlpha = alfa; c.lineWidth = Math.max(5, tam * .2); c.strokeStyle = K; c.lineJoin = "round"; c.strokeText(t, x, y); c.fillStyle = cor; c.fillText(t, x, y); c.globalAlpha = 1;
  }
  /* os nove, do menor pro maior: quem já apareceu em cor, o resto em sombra */
  const sombra = { px: 0, py: 0, pisca: false };
  const filaPronta = document.createElement("canvas"); let filaFeita = "";
  function filaDosNove() {
    const y = A + PAREDE + FRENTE + PE + 25, passo = L / 9, chave = [...vistos].join() + E * dpr, quem = [], falta = Math.max(...vistos) + 1;
    for (let k = 0; k < 9; k++) if (fila[k] > 0) quem.push(k);   // só o recém-chegado mexe; os outros vêm de uma figura pronta
    const chaveCheia = chave + "|" + quem.join();
    if (filaFeita !== chaveCheia) {
      filaFeita = chaveCheia; const e = E * dpr, x = filaPronta.getContext("2d"); filaPronta.width = Math.ceil(L * e); filaPronta.height = Math.ceil(56 * e); x.setTransform(e, 0, 0, e, 0, 32 * e); x.lineCap = x.lineJoin = "round";
      for (let k = 0; k < 9; k++) {
        const px = passo * (k + .5); if (quem.includes(k)) continue;
        if (vistos.has(k)) { boneco(x, null, k, px, 0, 0, (13 + (k > 4 ? 1.5 : 0)) / 66, sombra, 0); continue; }
        x.fillStyle = "rgba(31,26,23,.2)"; x.beginPath(); x.roundRect(px - 13, -12, 26, 24, 7); x.fill();
        if (k === falta) { x.font = '800 16px "Bricolage Grotesque", sans-serif'; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = K; x.fillText("?", px, 1); }
      }
    }
    c.drawImage(filaPronta, 0, y - 32, L, 56);
    for (const k of quem) boneco(c, null, k, passo * (k + .5), y, 0, (13 + (k > 4 ? 1.5 : 0)) / 66 * (1 + Math.sin(fila[k] * Math.PI) * .7), sombra, 0);
  }

  /* ---------- dedo, mouse e teclado ---------- */
  const noMundo = (e) => (e.clientX - X0) / E;
  tela.addEventListener("pointerdown", (e) => { if (dedo !== null || parado || (e.pointerType === "mouse" && e.button)) return; dedo = e.pointerId; mirando = true; try { tela.setPointerCapture(dedo); } catch { /* ok */ } p.mira(noMundo(e)); });
  tela.addEventListener("pointermove", (e) => { if (parado || (dedo !== null && e.pointerId !== dedo)) return; if (dedo !== null || e.pointerType === "mouse") { mirando = true; p.mira(noMundo(e)); } });
  tela.addEventListener("pointerup", (e) => { if (e.pointerId !== dedo) return; dedo = null; if (!parado && (fase === "jogo" || fase === "capa")) p.solta(noMundo(e)); });
  tela.addEventListener("pointercancel", (e) => { if (e.pointerId === dedo) dedo = null; });
  ["contextmenu", "gesturestart", "dblclick"].forEach((t) => document.addEventListener(t, (e) => { if (e.target.id !== "previa") e.preventDefault(); }));
  document.addEventListener("touchmove", (e) => { if (e.touches.length > 1 || !e.target.closest("#fim,#manda,#pausa")) e.preventDefault(); }, { passive: false });
  addEventListener("keydown", (e) => {
    if (fase !== "jogo" && fase !== "capa") return; if (parado) return;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") { mirando = true; p.mira(p.x + (e.key === "ArrowLeft" ? -13 : 13)); e.preventDefault(); }
    else if ((e.key === " " || e.key === "Enter" || e.key === "ArrowDown") && !e.repeat && document.activeElement?.tagName !== "BUTTON") { p.solta(); e.preventDefault(); }
  });

  /* ---------- pausa e som ---------- */
  function pausa() { if (fase !== "jogo" || parado) return; parado = true; dedo = null; $("#pausa").hidden = false; }
  function segue() { if (!parado) return; parado = false; $("#pausa").hidden = true; antes = performance.now(); }
  document.addEventListener("visibilitychange", () => { if (document.hidden) pausa(); });
  addEventListener("blur", pausa); addEventListener("pagehide", pausa); $("#pausa").onclick = segue;
  const pintaSom = () => { const l = Som.ligado; $("#som").setAttribute("aria-pressed", l); $("#som span").textContent = l ? "Som" : "Mudo"; };
  $("#som").onclick = () => { Som.troca(); pintaSom(); $("#som").blur(); }; pintaSom();

  /* ---------- fim ---------- */
  function acabou() {
    fase = "fim"; fimT = 0; dedo = null; Medir("acabou"); Som.fim(); navigator.vibrate?.([30, 40, 60]); if (p.pontos > recorde) { recorde = p.pontos; guarda.poe("cabe_recorde", recorde); }
    for (const o of p.mundo.corpos) vive(o, 0);   // todo mundo de susto pra foto
    foto = document.createElement("canvas"); const e = 2; foto.width = (L + 90) * e; foto.height = (A + 214) * e; const x = foto.getContext("2d"); x.setTransform(e, 0, 0, e, 45 * e, 106 * e); cena(x, true);
  }
  function cartao() {
    fase = "cartao"; const k = p.maior, b = BONECO[ORDEM[k]], novo = p.pontos > recordeAntes && p.pontos > 0;
    $("#fim-pontos").textContent = num(p.pontos); const r = $("#fim-recorde"); r.classList.toggle("novo", novo); r.textContent = novo ? (recordeAntes ? "Recorde novo!" : "Primeiro recorde!") : `Seu recorde: ${num(recorde)}`;
    if (alvoDesafio) { r.classList.toggle("novo", passouAlvo); r.textContent = passouAlvo ? `Passou os ${num(alvoDesafio)} do desafio!` : `Faltaram ${num(alvoDesafio - p.pontos + 1)} pra passar o desafio`; }
    $("#fim-quem").textContent = `Você chegou até ${b.nome}` + (k < ULTIMO ? `. Faltou conhecer ${ULTIMO - k === 1 ? "só mais um" : `mais ${ULTIMO - k}`}.` : ". O maior de todos!");
    const cv = $("#fim-boneco"), x = cv.getContext("2d"); x.clearRect(0, 0, 440, 400); x.save(); x.translate(220, 236); x.scale(2, 2); x.translate(-100, -124); Bonecos.corpo(x, k, { px: 0, py: .5, pisca: false, olhos: b.olhos, boca: b.boca }); Bonecos.topo(x, k, 1); x.restore();
    $("#fim").hidden = false; if (novo || passouAlvo) Som.festa();
  }
  $("#denovo").onclick = () => { if (fase !== "cartao") return; Medir("de-novo"); mandou = false; Som.clique(); $("#fim").hidden = true; nova(); fase = "jogo"; mirando = false; fala(["De novo? Cabe!", "Agora vai caber.", "Eu cresci. Juro."], 2); tela.focus?.(); };

  /* ---------- desafiar alguém ---------- */
  const noSite = /(^|\.)peneiragrupos\.com\.br$/.test(location.hostname);   // só manda link do jogo quando ele estiver no ar
  const textoDesafio = () => `Fiz ${num(p.pontos)} pontos no Cabe Mais Um e cheguei até “${BONECO[ORDEM[p.maior]].nome}”. Duvido você fazer caber mais.` + (noSite ? ` ${location.origin}${location.pathname}#d-${p.pontos}` : "");
  const recado = (t) => { $("#dica").textContent = t; };
  let arquivo = null, endereco = "", mandou = false;
  const desafiou = () => { if (!mandou) Medir("desafiou"); mandou = true; };   // uma vez por partida
  const mandaArquivo = () => window.self === window.top && matchMedia("(pointer: coarse)").matches && arquivo && !!navigator.canShare?.({ files: [arquivo] });
  async function imagem() {
    try { await document.fonts.load('800 100px "Bricolage Grotesque"'); } catch { /* usa a letra do aparelho */ }
    const cv = document.createElement("canvas"), x = cv.getContext("2d"), b = BONECO[ORDEM[p.maior]]; cv.width = 1080; cv.height = 1920;
    x.fillStyle = CLARO[b.cor]; x.fillRect(0, 0, 1080, 1920); x.save(); x.translate(540, 1000); x.fillStyle = "rgba(255,255,255,.34)"; for (let i = 0; i < 12; i++) { x.rotate(Math.PI / 6); x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, 1500, -.13, .13); x.fill(); } x.restore();
    const t = (s, y, tam, peso = 800, max = 960) => { x.font = `${peso} ${tam}px "Bricolage Grotesque", system-ui, sans-serif`; const w = x.measureText(s).width; if (w > max) x.font = `${peso} ${tam * max / w}px "Bricolage Grotesque", system-ui, sans-serif`; x.fillText(s, 540, y); };
    x.fillStyle = K; x.textAlign = "center"; t("acertei.", 215, 60); t("Cabe mais um", 330, 124);
    const h = 1070, w = h * foto.width / foto.height; x.drawImage(foto, 540 - w / 2, 340, w, h);
    t(`${num(p.pontos)} pontos`, 1490, 128); t(`Cheguei até ${b.nome}`, 1566, 52, 600); t("Duvido você fazer caber mais.", 1660, 62); if (noSite) t((location.host + location.pathname).replace(/\/(index\.html)?$/, ""), 1762, 40, 600);
    const blob = await new Promise((ok) => cv.toBlob(ok, "image/jpeg", .9)); if (!blob) return; if (endereco) URL.revokeObjectURL(endereco);
    endereco = URL.createObjectURL(blob); $("#previa").src = endereco; arquivo = new File([blob], "cabe-mais-um.jpg", { type: "image/jpeg" });
  }
  $("#desafia").onclick = () => { Som.clique(); recado(""); arquivo = null; $("#previa").removeAttribute("src"); $("#zap").href = "https://wa.me/?text=" + encodeURIComponent(textoDesafio()); $("#fim").hidden = true; $("#manda").hidden = false; imagem(); };
  $("#volta").onclick = () => { $("#manda").hidden = true; $("#fim").hidden = false; };
  $("#zap").onclick = (e) => {
    desafiou();
    if (window.self !== window.top) return recado("Aqui na prévia vai só o texto. No site a imagem vai junto.");
    if (mandaArquivo()) { e.preventDefault(); return void navigator.share({ files: [arquivo], text: textoDesafio() }).catch((x) => { if (x.name !== "AbortError") location.href = $("#zap").href; }); }
    recado("Foi só o texto. Pra mandar a imagem também, salva ela antes.");
  };
  $("#salva").onclick = () => {
    if (window.self !== window.top) return recado("Aqui na prévia, segura o dedo na imagem pra salvar."); if (!arquivo) return;
    if (mandaArquivo()) return void navigator.share({ files: [arquivo] }).catch(() => {});
    const a = document.createElement("a"); a.href = endereco; a.download = "cabe-mais-um.jpg"; a.click(); recado("Imagem salva.");
  };
  $("#copia").onclick = async () => {
    desafiou();
    const t = textoDesafio(); try { await navigator.clipboard.writeText(t); recado("Texto copiado."); }
    catch { const a = document.createElement("textarea"); a.value = t; a.style.cssText = "position:fixed;opacity:0"; document.body.append(a); a.select(); let foi = false; try { foi = document.execCommand("copy"); } catch { /* sem cópia */ } a.remove(); recado(foi ? "Texto copiado." : t); }
  };
  { const q = $("#quiz"); if (noSite) { q.href = "/#eu"; q.target = "_self"; } else q.href = QUIZ + "#eu"; q.onclick = () => Medir("foi-pro-quiz"); }

  /* ---------- começa ---------- */
  nova(); $("#fala").textContent = alvoDesafio ? `Fizeram ${num(alvoDesafio)} aqui. Duvido.` : "Oi. Cabe todo mundo aqui.";
  mede().then(() => { document.body.classList.add("pronto"); requestAnimationFrame((t) => { antes = t; quadro(t); }); });
  window.CABE = { get p() { return p; }, get fase() { return fase; }, get parado() { return parado; }, get medidas() { return { E, X0, Y0, dpr }; } };   // pro robô de teste
})();
