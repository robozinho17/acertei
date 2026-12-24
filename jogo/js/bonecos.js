/* Cabe Mais Um | bonecos
   Os nove pacotes do acertei. (copiados de site/js/desenhos.js e engordados pra caber na caixa) e a meia.
   Cada boneco são 3 figuras prontas (corpo, acessório e chapéu); o rosto é desenhado ao vivo, por isso mexe.
   Quadro de desenho: o corpo vai de x 34 a 166 e de y 62 a 186.                                              */

const COR = {
  tinta: "#1F1A17", papel: "#FFF9EE", branco: "#FFFFFF",
  coral: "#F2583E", amarelo: "#FFC93C", menta: "#3DB28C", azul: "#4C78F0",
  rosa: "#F78FB5", lilas: "#B7A0F4", ceu: "#8FCDF4", caramelo: "#D38E50", lima: "#A9CF4A",
  kraft: "#E2BE8B", cafe: "#6B4229", cinza: "#CFC7BC", escuro: "#4A423C"
};
const CLARO = { lima: "#D5E99B", lilas: "#D9CCFF", coral: "#FF9A86", azul: "#A9C0FF", caramelo: "#FFD66B", rosa: "#FFC9DB", menta: "#9FE0C8", amarelo: "#FFDF8A", ceu: "#C5E6FB" };

/* olhos e boca de descanso, e a frase que a caixa solta quando esse boneco aparece pela primeira vez */
const BONECO = {
  cafe:       { nome: "Só Depois do Café",          cor: "caramelo", olhos: "sono",   boca: "reto",    fala: "Ainda não acordou." },
  cultura:    { nome: "Só Mais Um Capítulo",        cor: "ceu",      olhos: "aberto", boca: "sorriso", fala: "Só mais um. Capítulo, no caso." },
  estilo:     { nome: "Bom Gosto Crônico",          cor: "rosa",     olhos: "nada",   boca: "sorriso", fala: "Cuidado com a embalagem!" },
  explorador: { nome: "Mala Sempre Pronta",         cor: "menta",    olhos: "aberto", boca: "aberto",  fala: "Chegou já querendo sair." },
  pratico:    { nome: "Deixa Que Eu Resolvo",       cor: "azul",     olhos: "aberto", boca: "sorriso", fala: "Já quer me consertar." },
  cuida:      { nome: "Já Já Eu Sento",             cor: "lima",     olhos: "aberto", boca: "sorriso", fala: "Senta! Tem lugar. Eu acho." },
  chef:       { nome: "Fica Pra Jantar",            cor: "coral",    olhos: "aberto", boca: "sorriso", fala: "Trouxe comida pra todo mundo." },
  humor:      { nome: "Risada Que Se Ouve da Rua",  cor: "amarelo",  olhos: "riso",   boca: "aberto",  fala: "Vão ouvir a gente da rua." },
  aconchego:  { nome: "Patrimônio do Sofá",         cor: "lilas",    olhos: "sono",   boca: "sorriso", fala: "Daqui ninguém tira mais." }
};
const MEIA_CARA = { nome: "Meia", cor: "cinza", olhos: "tedio", boca: "reto" };
const AUMENTO = [1.42, 1.32, 1.2, 1.1];   // rosto maior nos bonecos pequenos
const aumento = (k) => (k < 0 ? 1.2 : AUMENTO[k] || 1);

const Bonecos = (() => {
  const K = COR.tinta, W = "#fff";
  const estampas = {
    aconchego: `<path d="M14 6a7 7 0 1 0 6 11A6 6 0 0 1 14 6z" fill="#fff"/>`,
    chef: `<path d="M0 0h13v13H0zM13 13h13v13H13z" fill="#fff"/>`,
    pratico: `<path d="M13 0v26M0 13h26" stroke="#fff" stroke-width="3"/>`,
    cafe: `<path d="M6 0v26M19 0v26" stroke="#fff" stroke-width="6"/>`,
    estilo: `<path d="M13 5c3 5 3 5 8 8-5 3-5 3-8 8-3-5-3-5-8-8 5-3 5-3 8-8z" fill="#fff"/>`,
    explorador: `<path d="M0 9l6.500-6 6.500 6 6.500-6L26 9M0 22l6.500-6 6.500 6 6.500-6 6.500 6" stroke="#fff" stroke-width="3.500" fill="none"/>`,
    humor: `<circle cx="6" cy="6" r="4" fill="#fff"/><path d="M15 17l8 3" stroke="#fff" stroke-width="4"/>`,
    cuida: `<path d="M13 21C0 12 5 3 13 9c8-6 13 3 0 12z" fill="#fff"/>`,
    cultura: `<path d="M3 6h14M3 13h20M3 20h9" stroke="#fff" stroke-width="3.500"/>`
  };
  const laco = (f) => `<path d="M100 64C86 28 48 34 54 52c3 10 24 13 46 12z" fill="${f}"/><path d="M100 64c14-36 52-30 46-12-3 10-24 13-46 12z" fill="${f}"/><rect x="89" y="51" width="22" height="19" rx="7" fill="${f}"/>`;
  const chapeu = {
    cafe: laco(COR.amarelo), cultura: laco(COR.coral), estilo: laco(COR.amarelo),
    aconchego: `<path d="M54 66C54 26 116 2 158 42l10 22c-14 2-20-14-34-4l-4 8z" fill="${COR.azul}"/><rect x="42" y="56" width="100" height="19" rx="9.500" fill="${W}"/><circle cx="167" cy="68" r="11" fill="${W}"/><path d="M84 40l1 1M106 32l1 1M126 44l1 1" stroke="#fff" stroke-width="7"/>`,
    chef: `<path d="M66 72V48C42 44 46 12 72 18c10-20 46-20 56 0 26-6 30 26 6 30v24z" fill="${W}"/><path d="M66 57h68M84 48V38M116 48V38" fill="none"/>`,
    pratico: `<path d="M52 66c0-58 96-58 96 0z" fill="${COR.amarelo}"/><path d="M90 62V18h20v44" fill="${COR.amarelo}"/><rect x="38" y="59" width="124" height="14" rx="7" fill="${COR.amarelo}"/>`,
    explorador: `<path d="M62 62c-4-50 80-50 76 0z" fill="${COR.kraft}"/><path d="M62 50c20 7 56 7 76 0v12H62z" fill="${COR.coral}"/><ellipse cx="100" cy="66" rx="74" ry="11" fill="${COR.kraft}"/>`,
    humor: `<path d="M70 70L100 8l32 62z" fill="${COR.ceu}"/><path d="M84 42l28-8M76 60l46-13" stroke="${COR.coral}" stroke-width="7"/><path d="M70 70L100 8l32 62z" fill="none"/><circle cx="100" cy="10" r="10" fill="${COR.coral}"/>`,
    cuida: laco(COR.coral)
  };
  const acessorio = {
    cafe: `<g transform="translate(122 146) scale(1.25)"><path d="M0 0h32v16c0 9-6 13-16 13S0 25 0 16z" fill="${W}"/><path d="M4 7h24" stroke="${COR.cafe}" stroke-width="7"/></g>`,
    estilo: `<g class="rosto"><path d="M54 110h40c2 24-4 32-20 32s-22-8-20-32zM106 110h40c2 24-4 32-20 32s-22-8-20-32z" fill="${K}"/><path d="M92 115c4-4 12-4 16 0" fill="none"/><path d="M64 117l9 9M116 117l9 9" stroke="#fff" stroke-width="4.500"/></g>`,
    cultura: `<g class="rosto" fill="none"><circle cx="77" cy="124" r="19"/><circle cx="123" cy="124" r="19"/><path d="M96 121c2-2 6-2 8 0"/></g><g transform="translate(100 180) scale(.8 .62)"><path d="M0-12c-10-8-24-8-36-5v28c12-3 26-3 36 5 10-8 24-8 36-5v-28c-12-3-26-3-36 5z" fill="${W}"/><path d="M0-12v28" fill="none"/></g>`,
    explorador: `<path d="M52 95v90M148 95v90" fill="none" stroke-width="12"/><path d="M52 95v90M148 95v90" fill="none" stroke="${COR.caramelo}" stroke-width="5"/>`,
    pratico: `<g transform="translate(152 152) rotate(24)"><rect x="-5" y="-14" width="10" height="38" rx="5" fill="${COR.ceu}"/><path d="M0-10c-13 0-16-9-14-17l8 5H6l8-5c2 8-1 17-14 17z" fill="${COR.ceu}"/></g>`,
    cuida: `<path d="M34 82c30-8 102-8 132 0v13c-30-6-102-6-132 0z" fill="${W}"/><path d="M48 86c30-4 74-4 104 0" fill="none" stroke="${COR.coral}" stroke-width="3"/><path d="M50 96c6 8 8 11 8 14a8 8 0 0 1-16 0c0-3 2-6 8-14z" fill="${COR.ceu}"/>`
  };
  const fig = (dentro, sw) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -20 220 230"><g stroke="${K}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round">${dentro}</g></svg>`;
  const mold = `<rect x="34" y="62" width="132" height="124" rx="31"/>`;
  const noRosto = (k, s) => s.replace('class="rosto"', `transform="translate(100 132) scale(${aumento(k)}) translate(-100 -132)"`);

  /* as três figuras do boneco k; med = metade da largura no jogo, pra linha não sumir nos pequenos */
  function camadas(k, med) {
    const sw = Math.max(4.2, 2.1 * 66 / med).toFixed(1);
    if (k < 0) return { corpo: fig(`<defs><clipPath id="c"><rect x="34" y="66" width="132" height="116" rx="57"/></clipPath></defs>
      <path d="M70 72C62 44 66 30 78 26l44-2c12 4 14 22 8 48z" fill="#F4EFE6"/><path d="M69 46h64" stroke="${COR.coral}" stroke-width="9"/><path d="M70 72C62 44 66 30 78 26l44-2c12 4 14 22 8 48M86 26v12M100 25v12M114 25v12" fill="none"/>
      <rect x="34" y="66" width="132" height="116" rx="57" fill="#F4EFE6"/><g clip-path="url(#c)"><path d="M30 60h58c0 26-24 44-58 42z" fill="${COR.coral}"/><path d="M174 196v-62c-30 0-46 22-46 62z" fill="${COR.coral}"/><path d="M96 66c26 2 52 12 72 38" fill="none" stroke="${COR.cinza}" stroke-width="8"/></g><rect x="34" y="66" width="132" height="116" rx="57" fill="none"/>`, sw), acess: "", topo: "" };
    const n = ORDEM[k], b = BONECO[n], cor = COR[b.cor], fita = b.cor === "amarelo" ? COR.coral : b.cor === "ceu" || b.cor === "lima" ? COR.coral : COR.amarelo;
    return {
      corpo: fig(`<defs><clipPath id="c">${mold}</clipPath><pattern id="p" width="26" height="26" patternUnits="userSpaceOnUse">${estampas[n]}</pattern></defs>
        <g fill="${cor}">${mold}</g><g clip-path="url(#c)" stroke="none">${k > 1 ? `<rect x="34" y="92" width="132" height="96" fill="url(#p)" opacity=".28"/>` : ""}
        <rect x="150" y="62" width="18" height="126" fill="${K}" opacity=".13"/>${n === "cultura" ? "" : `<rect x="34" y="169" width="132" height="10" fill="${fita}"/>`}
        <rect x="34" y="62" width="132" height="10" fill="#fff" opacity=".35"/><rect x="88" y="62" width="24" height="30" fill="${fita}"/><path d="M34 92h132" stroke="${K}" stroke-width="${sw}"/><rect x="34" y="94" width="132" height="7" fill="${K}" opacity=".12"/></g><g fill="none">${mold}</g>`, sw),
      acess: acessorio[n] ? fig(noRosto(k, acessorio[n]), sw) : "",
      topo: chapeu[n] ? fig(`<g transform="translate(100 72) scale(${k < 3 ? 1.12 : 1} .8) translate(-100 -70)">${chapeu[n]}</g>`, sw) : ""
    };
  }

  const prontas = new Map();
  const carrega = (svg) => new Promise((ok) => { if (!svg) return ok(null); const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg); });
  /* pinta cada figura uma vez, no tamanho certo da tela; no jogo só carimba */
  async function prepara(escala) {
    await Promise.all([-1, ...ORDEM.keys()].map(async (k) => {
      const med = k < 0 ? AJUSTE.meia : AJUSTE.tamanho[k], c = camadas(k, med), g = {}, L = Math.max(48, Math.ceil(220 * med / 66 * escala)), A = Math.ceil(L * 230 / 220);
      for (const q of ["corpo", "acess", "topo"]) {
        const img = await carrega(c[q].replace("<svg ", `<svg width="${L}" height="${A}" `)); if (!img) { g[q] = null; continue; }
        const t = document.createElement("canvas"); t.width = L; t.height = A; t.getContext("2d").drawImage(img, 0, 0, L, A); g[q] = t;
      }
      prontas.set(k, g);
    }));
  }

  /* ---- rosto ao vivo ---- */
  function olho(c, x, tipo, px, py, pisca, papel, sw) {
    c.strokeStyle = K; c.lineWidth = sw; c.beginPath();
    if (tipo === "riso") { c.moveTo(x - 12, 128); c.bezierCurveTo(x - 7, 115, x + 7, 115, x + 12, 128); c.stroke(); return; }
    if (tipo === "aperto") { const d = x < 100 ? 1 : -1; c.moveTo(x - 9 * d, 114); c.lineTo(x + 7 * d, 124); c.lineTo(x - 9 * d, 133); c.stroke(); return; }
    if (pisca) { c.moveTo(x - 12, 124); c.quadraticCurveTo(x, 129, x + 12, 124); c.stroke(); return; }
    const r = tipo === "susto" ? 16 : 13.5, p = tipo === "susto" ? 5 : 7;
    c.fillStyle = "#fff"; c.arc(x, 123, r, 0, 7); c.fill(); c.stroke();
    c.fillStyle = K; c.beginPath(); c.arc(x + px * 5.500, 123 + py * 5.500, p, 0, 7); c.fill();
    c.fillStyle = "#fff"; c.beginPath(); c.arc(x + px * 5.500 + 2.500, 123 + py * 5.500 - 2.500, p * .36, 0, 7); c.fill();
    if (tipo === "sono" || tipo === "tedio") { c.fillStyle = papel; c.beginPath(); c.arc(x, 123, r, Math.PI, 0); c.closePath(); c.fill(); c.stroke(); }
  }
  function boca(c, tipo, sw) {
    c.lineWidth = sw; c.strokeStyle = K; c.beginPath();
    if (tipo === "sorriso") { c.moveTo(88, 142); c.bezierCurveTo(93, 152, 107, 152, 112, 142); c.stroke(); }
    else if (tipo === "aberto") { c.moveTo(83, 141); c.lineTo(117, 141); c.bezierCurveTo(117, 166, 83, 166, 83, 141); c.closePath(); c.fillStyle = K; c.fill(); c.stroke(); c.fillStyle = COR.coral; c.beginPath(); c.ellipse(100, 156, 8, 4, 0, 0, 7); c.fill(); }
    else if (tipo === "o") { c.ellipse(100, 148, 6.500, 8, 0, 0, 7); c.fillStyle = K; c.fill(); }
    else if (tipo === "onda") { c.moveTo(86, 147); c.quadraticCurveTo(91, 140, 96, 147); c.quadraticCurveTo(101, 154, 106, 147); c.quadraticCurveTo(110, 141, 114, 147); c.stroke(); }
    else { c.moveTo(90, 146); c.lineTo(110, 146); c.stroke(); }
  }
  /* cara: { olhos, boca, px, py, pisca } ; topo: 1 = chapéu em pé, menor = amassado */
  function corpo(c, k, cara) {
    const g = prontas.get(k); if (!g) return; if (g.corpo) c.drawImage(g.corpo, -10, -20, 220, 230);
    const b = k < 0 ? MEIA_CARA : BONECO[ORDEM[k]], z = aumento(k), med = k < 0 ? AJUSTE.meia : AJUSTE.tamanho[k], sw = Math.max(4.4, 2 * 66 / med) / z;
    c.save(); c.translate(100, 132); c.scale(z, z); c.translate(-100, -132); c.lineCap = c.lineJoin = "round";
    const tipo = cara.olhos || b.olhos, tapa = b.olhos === "nada";
    if (!tapa) { const papel = k < 0 ? "#DDD5C8" : COR[b.cor]; olho(c, 77, tipo, cara.px, cara.py, cara.pisca, papel, sw); olho(c, 123, tipo, cara.px, cara.py, cara.pisca, papel, sw); }
    if (k >= 0) { c.fillStyle = b.cor === "rosa" || b.cor === "coral" ? "#FFC2D6" : COR.rosa; c.globalAlpha = .85; c.beginPath(); c.ellipse(59, 143, 7, 4.500, 0, 0, 7); c.ellipse(141, 143, 7, 4.500, 0, 0, 7); c.fill(); c.globalAlpha = 1; }
    boca(c, cara.boca || b.boca, sw); c.restore();
    if (g.acess) c.drawImage(g.acess, -10, -20, 220, 230);
  }
  function topo(c, k, alto) {
    const g = prontas.get(k); if (!g || !g.topo) return;
    if (alto > .99) return void c.drawImage(g.topo, -10, -20, 220, 230);
    c.save(); c.translate(0, 72); c.scale(1 + (1 - alto) * .12, alto); c.translate(-(1 - alto) * 12, -72); c.drawImage(g.topo, -10, -20, 220, 230); c.restore();
  }
  return { prepara, corpo, topo, prontas, camadas, olho, boca };
})();
