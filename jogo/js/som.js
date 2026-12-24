/* Cabe Mais Um | som
   Tudo feito na hora pelo navegador, sem arquivo. Mesmas receitas do site (nota, sopro e o barulhinho de cada perfil). */

const Som = (() => {
  let audio = null, chiado = null, saida = null, ligado = true, vozes = [], ultimoJeito = 0, ultimaBatida = 0;
  const le = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  // começa ligado (o som é parte da graça); quem desligou aqui ou no site continua sem som
  ligado = (le("cabe_som") ?? le("acertei_som")) !== "0";

  /* o celular só deixa criar som durante um toque. Por isso o som nasce e acorda aqui, e em nenhum outro lugar */
  function acorda() {
    if (!ligado) return;
    if (!audio || audio.state === "closed") {
      audio = new (window.AudioContext || window.webkitAudioContext)(); chiado = null; vozes = [];
      const aperta = audio.createDynamicsCompressor(); aperta.threshold.value = -16; aperta.ratio.value = 8; aperta.attack.value = .003; aperta.release.value = .16;
      saida = audio.createGain(); saida.gain.value = 1.5; saida.connect(aperta).connect(audio.destination);
    }
    if (audio.state !== "running") audio.resume().catch(() => {});
  }
  /* saiu do jogo (WhatsApp, ligação): o celular pausa o som e às vezes não devolve. Joga fora e monta outro no toque da volta */
  const solta = () => { const a = audio; audio = chiado = saida = null; vozes = []; a?.close().catch(() => {}); };
  document.addEventListener("visibilitychange", () => { if (document.hidden) solta(); });
  addEventListener("pagehide", solta);
  ["pointerdown", "pointerup", "touchend", "click", "keydown"].forEach((t) => addEventListener(t, acorda, { capture: true, passive: true }));

  /* no máximo 16 vozes juntas; som parado não acumula fila pra tocar tudo depois */
  function vaga(t, d) {
    if (!ligado || !audio || audio.state !== "running") return false;
    const agora = audio.currentTime; vozes = vozes.filter((f) => f > agora); if (vozes.length >= 16) return false;
    vozes.push(agora + t + d); return true;
  }
  function nota(f, t = 0, d = .12, v = .07, tipo = "triangle", ate = 1.5) {
    if (!vaga(t, d)) return;
    const o = audio.createOscillator(), g = audio.createGain(), i = audio.currentTime + t;
    o.type = tipo; o.frequency.setValueAtTime(f, i); o.frequency.exponentialRampToValueAtTime(f * ate, i + d * .6);
    g.gain.setValueAtTime(.0001, i); g.gain.linearRampToValueAtTime(v, i + .004); g.gain.exponentialRampToValueAtTime(.0001, i + d);
    o.connect(g).connect(saida); o.start(i); o.stop(i + d);
  }
  function sopro(f, t = 0, d = .2, v = .08, ate = 1) {
    if (!vaga(t, d)) return;
    if (!chiado) { chiado = audio.createBuffer(1, audio.sampleRate, audio.sampleRate); const x = chiado.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; }
    const o = audio.createBufferSource(), q = audio.createBiquadFilter(), g = audio.createGain(), i = audio.currentTime + t;
    o.buffer = chiado; q.type = "bandpass"; q.Q.value = .9; q.frequency.setValueAtTime(f, i); q.frequency.exponentialRampToValueAtTime(f * ate, i + d);
    g.gain.setValueAtTime(.0001, i); g.gain.exponentialRampToValueAtTime(v, i + d * .25); g.gain.exponentialRampToValueAtTime(.0001, i + d);
    o.connect(q).connect(g).connect(saida); o.start(i, Math.random() * .3, d + .05);
  }
  /* o barulhinho de cada perfil, igual ao do site */
  const JEITO = {
    cuida:      () => { sopro(2200, 0, .16, .09, .6); sopro(2200, .2, .16, .09, .6); nota(784, .36, .3, .05, "sine", 1); },
    aconchego:  () => { nota(392, 0, .4, .09, "sine", .72); nota(262, .2, .5, .08, "sine", .72); },
    chef:       () => { sopro(5200, 0, .5, .09, .8); nota(1318, .3, .45, .05, "sine", 1); },
    pratico:    () => [0, .13].forEach((t) => { nota(210, t, .08, .1, "square", .5); sopro(1400, t, .05, .1); }),
    cafe:       () => [0, .09, .18, .27].forEach((t, k) => nota(230 + k * 45, t, .1, .1, "sine", 1.9)),
    estilo:     () => [1568, 2093, 2637, 3136].forEach((f, k) => nota(f, k * .06, .3, .03, "sine", 1)),
    explorador: () => { sopro(400, 0, .5, .13, 6); nota(523, .25, .25, .05, "triangle", 1.5); },
    humor:      () => [0, .12, .24].forEach((t, k) => nota(330 + k * 60, t, .13, .08, "triangle", 1.9)),
    cultura:    () => { sopro(3200, 0, .13, .1, .5); sopro(2600, .15, .2, .1, 1.7); }
  };
  const ESCALA = [0, 2, 4, 7, 9, 12, 14, 16, 19];
  return {
    get ligado() { return ligado; },
    get estado() { return audio ? audio.state : "sem som"; },
    get vozes() { return vozes.length; },
    troca() { ligado = !ligado; try { localStorage.setItem("cabe_som", ligado ? "1" : "0"); } catch { /* ok */ } if (ligado) { acorda(); const a = audio; (a.state === "running" ? Promise.resolve() : a.resume()).then(() => this.festa()).catch(() => {}); } else solta(); return ligado; },
    solta(k) { sopro(900 - k * 60, 0, .16, .1, .45); nota(520 - k * 45, 0, .1, .05, "sine", .6); },
    bate(k, f) { const a = performance.now(); if (a - ultimaBatida < 55) return; ultimaBatida = a; const v = Math.min(1, f / 700), g = k < 0 ? 5 : k; nota(190 - g * 14, 0, .07 + g * .008, .05 + .09 * v, "sine", .5); sopro(1300 - g * 90, 0, .05, .05 * v + .02); },
    /* junção: estalo que sobe a cada emenda, um baque nos grandes e o barulhinho de quem nasceu */
    junta(k, combo) {
      const f = 330 * 2 ** (ESCALA[Math.min(combo - 1, 8)] / 12); sopro(1800, 0, .07, .14, 2.4); nota(f, 0, .16, .1, "triangle", 1.5); nota(f * 1.5, .05, .16, .05, "sine", 1.3);
      if (k >= 4) nota(120 - k * 6, 0, .22 + k * .02, .16, "sine", .5);
      const a = performance.now(); if (a - ultimoJeito > 260) { ultimoJeito = a; JEITO[ORDEM[k]]?.(); }
    },
    sofas() { vozes = []; [523, 659, 784, 1046, 1318].forEach((f, k) => nota(f, k * .07, .35, .07)); nota(70, 0, .5, .2, "sine", .5); sopro(400, 0, .5, .2, 6); },
    meia() { nota(180, 0, .2, .08, "square", .6); nota(130, .18, .32, .08, "square", .6); },
    tchauMeia() { sopro(700, 0, .2, .14, 4); nota(300, 0, .22, .08, "triangle", 2.6); },
    perigo() { nota(440, 0, .09, .05, "square", 1); nota(440, .14, .09, .05, "square", 1); },
    aperto() { nota(740, 0, .05, .04, "square", 1); },
    fim() { vozes = []; sopro(500, 0, .35, .22, 5); for (let k = 0; k < 6; k++) sopro(2400 + k * 350, .1 + k * .06, .05, .08); [392, 370, 349].forEach((f, k) => nota(f, .35 + k * .22, .2, .08, "triangle", .97)); nota(330, 1.01, .7, .09, "triangle", .8); },
    festa() { [523, 659, 784, 1046].forEach((f, k) => nota(f, k * .08, .3, .07)); },
    clique() { nota(150, 0, .06, .12, "square", .5); sopro(2600, 0, .04, .1); }
  };
})();
