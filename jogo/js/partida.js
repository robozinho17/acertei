/* Cabe Mais Um | regras
   Só a conta do jogo, sem tela e sem som: assim o robô de teste joga a mesma partida que a pessoa.
   Tudo que muda a dificuldade está em AJUSTE. Mexeu? Rodar: node testes/robo.js                    */

const AJUSTE = {
  larg: 350, alt: 420,                          // tamanho de dentro da caixa
  tamanho: [18, 23, 29, 36, 44, 54, 65, 77, 90],  // metade da largura de cada boneco, do menor pro maior
  meia: 23,                                     // metade da largura da meia
  // o que pode cair: a partir da jogada `de`, peso de cada um dos cinco menores
  cai: [
    { de: 0,  pesos: [6, 4, 0, 0, 0] },
    { de: 8,  pesos: [5, 4, 3, 0, 0] },
    { de: 22, pesos: [4, 4, 3, 2, 0] },
    { de: 65, pesos: [3, 4, 4, 3, 1] },
    { de: 110, pesos: [3, 3, 4, 4, 2] }
  ],
  meiaDe: 20, meiaChance: .07, meiaSobe: .0009, meiaTeto: .16, meiaPausa: 6, meiaMax: 4,
  espera: .42,                                  // segundos até o próximo boneco aparecer
  tolera: 2.2,                                  // segundos com boneco pra fora da caixa até acabar
  sossega: .9,                                  // boneco recém-solto não conta como "pra fora"
  combo: 1.3,                                   // segundos pra emendar uma junção na outra
  pontos: [10, 20, 40, 80, 150, 300, 600, 1200], // junção que cria o 2º, 3º... 9º
  doisSofas: 2500, vezesMax: 3, tiraMeia: 30
};
const ORDEM = ["cafe", "cultura", "estilo", "explorador", "pratico", "cuida", "chef", "humor", "aconchego"];

(() => {
  const F = typeof Fisica !== "undefined" ? Fisica : require("./fisica.js");
  const MEIA = -1, ULTIMO = ORDEM.length - 1;

  class Partida {
    /* avisa(tipo, dados): soltou, bateu, juntou, sumiu, meia, tchauMeia, perigo, fim */
    constructor(avisa = () => {}, sorte = Math.random) {
      this.avisa = avisa; this.sorte = sorte; this.mundo = new F.Mundo(AJUSTE.larg, AJUSTE.alt);
      this.pontos = 0; this.jogadas = 0; this.maior = 0; this.tempo = 0; this.juncoes = 0; this.meias = 0; this.ultimaMeia = 0;
      this.combo = 0; this.relogioCombo = 0; this.melhorCombo = 0; this.perigo = 0; this.acabou = false; this.pega = 0; this.guardado = null;
      this.x = AJUSTE.larg / 2; this.atual = this.sorteia(0); this.prox = this.sorteia(1);
    }
    sorteia(n) {
      if (n < 3) return n < 2 ? 0 : 1;   // as três primeiras ensinam o jogo: dois cafés viram o do livro, e já cai outro do livro
      const A = AJUSTE, noFundo = this.mundo.corpos.filter((c) => c.k === MEIA).length;
      if (n >= A.meiaDe && n - this.ultimaMeia >= A.meiaPausa && noFundo < A.meiaMax && (this.ultimaMeia === 0 || this.sorte() < Math.min(A.meiaTeto, A.meiaChance + (n - A.meiaDe) * A.meiaSobe))) { this.ultimaMeia = n; return MEIA; }
      const p = A.cai.filter((f) => n >= f.de).pop().pesos; let s = this.sorte() * p.reduce((a, b) => a + b, 0);
      for (let k = 0; k < p.length; k++) if ((s -= p[k]) < 0) return k;
      return 0;
    }
    static medida(k) {
      const h = k === MEIA ? AJUSTE.meia : AJUSTE.tamanho[k];
      return k === MEIA ? { hx: h, hy: h * .88, r: h * .86 } : { hx: h, hy: h * .94, r: h * .5 };
    }
    cria(k, x, y, extra = {}) {
      // todos os corpos com os mesmos campos na mesma ordem: o navegador faz a conta bem mais rápido
      const m = Partida.medida(k), c = {
        id: 0, k, x, y, a: 0, vx: .001, vy: .001, w: .001, hx: m.hx, hy: m.hy, r: m.r, im: .1, ii: .1, raio: .1, v: new Float64Array(8), n: new Float64Array(8),
        cheio: m, idade: .001, fora: .001, cresce: 1.001, caindo: false, foi: false, aperto: .001, susto: .001, fora_do_mundo: false, cara: null
      };
      Object.assign(c, extra);
      return this.mundo.poe(c);
    }
    limite(k) { const h = Partida.medida(k).hx + 1; return [h, AJUSTE.larg - h]; }
    mira(x) { if (this.atual === null) { this.x = x; return; } const [a, b] = this.limite(this.atual); this.x = Math.max(a, Math.min(b, x)); }
    /* tocou enquanto o próximo ainda não apareceu: guarda e solta assim que der */
    solta(x = this.x) {
      if (this.acabou) return false;
      if (this.atual === null) { this.guardado = x; return false; }
      this.mira(x); const k = this.atual;
      const c = this.cria(k, this.x, -54, { vy: 260, a: (this.sorte() - .5) * .12, caindo: true });
      this.jogadas++; if (k > this.maior) this.maior = k; this.atual = null; this.pega = AJUSTE.espera; this.avisa("soltou", c); if (k === MEIA) { this.meias++; this.avisa("meia", c); }
      return true;
    }
    passo(dt) {
      this.tempo += dt; const M = this.mundo;
      if (this.atual === null && !this.acabou && (this.pega -= dt) <= 0) {
        this.atual = this.prox; this.prox = this.sorteia(this.jogadas + 1); this.mira(this.x);
        if (this.guardado !== null) { const g = this.guardado; this.guardado = null; this.solta(g); }
      }
      if (this.relogioCombo > 0 && (this.relogioCombo -= dt) <= 0) this.combo = 0;
      for (const c of M.corpos) {
        c.idade += dt;
        if (c.cresce < 1) {   // nasce menor e cresce rápido, pra empurrar os vizinhos sem explodir
          c.cresce = Math.min(1, c.cresce + dt / .16 * .3); const e = c.cresce;
          c.hx = c.cheio.hx * e; c.hy = c.cheio.hy * e; c.r = c.cheio.r * e; F.massa(c);
        }
      }
      M.passo(dt); if (this.acabou) return;

      let junta = null;
      for (const j of M.contatos) {
        const { A, B } = j;
        if (j.vi < -150) { const f = -j.vi; if (B.caindo || A?.caindo || f > 320) this.avisa("bateu", { A, B, f, nx: j.nx, ny: j.ny }); }
        if (j.sep < 1) { B.caindo = false; if (A) A.caindo = false; }
        if (A && A.k === B.k && A.k !== MEIA && j.sep < .9 && !A.foi && !B.foi) { A.foi = B.foi = true; (junta ||= []).push([A, B]); }
      }
      junta?.forEach(([a, b]) => this.junta(a, b));

      let pior = 0;
      for (const c of M.corpos) {
        const fora = c.idade > AJUSTE.sossega && !c.caindo && F.topo(c) < -3;
        c.fora = fora ? c.fora + dt : Math.max(0, c.fora - dt * 3); if (c.fora > pior) { pior = c.fora; this.culpado = c; }
      }
      const antes = this.perigo; this.perigo = Math.min(1, pior / AJUSTE.tolera);
      if (antes < .15 && this.perigo >= .15) this.avisa("perigo", this.culpado);
      if (pior >= AJUSTE.tolera) { this.acabou = true; this.avisa("fim", this.culpado); }
    }
    junta(a, b) {
      const M = this.mundo, k = a.k, p = a.y > b.y ? .62 : .38, x = (a.x + b.x) / 2, y = a.y * p + b.y * (1 - p);
      const vx = (a.vx + b.vx) / 2, vy = (a.vy + b.vy) / 2, ang = Math.abs(Math.cos(a.a)) > Math.abs(Math.cos(b.a)) ? a.a : b.a;
      M.tira(a); M.tira(b); this.juncoes++;
      this.combo = this.relogioCombo > 0 ? this.combo + 1 : 1; this.relogioCombo = AJUSTE.combo; this.melhorCombo = Math.max(this.melhorCombo, this.combo);
      const vezes = Math.min(this.combo, AJUSTE.vezesMax); let c = null, ganho;
      if (k === ULTIMO) { ganho = AJUSTE.doisSofas * vezes; this.pontos += ganho; }
      else {
        ganho = AJUSTE.pontos[k] * vezes; this.pontos += ganho;
        const m = Partida.medida(k + 1), e = .7, lx = Math.max(m.hx * e, Math.min(AJUSTE.larg - m.hx * e, x));
        // já nasce quase em pé: vira pro lado mais perto em vez de ficar de cabeça pra baixo
        c = this.cria(k + 1, lx, Math.min(y, AJUSTE.alt - m.hy * e), { vx: vx * .5, vy: Math.min(vy * .4, 0) - 40, a: Math.atan2(Math.sin(ang), Math.cos(ang)) * .35, cresce: e, hx: m.hx * e, hy: m.hy * e, r: m.r * e });
      }
      const nova = k + 1 <= ULTIMO && k + 1 > this.maior; if (nova) this.maior = k + 1;
      const raio = (c ? c.cheio.hx : a.hx) * 1.25;
      for (const o of [...M.corpos]) {
        if (o === c) continue;
        const dx = o.x - x, dy = o.y - y, d = Math.hypot(dx, dy) || 1, perto = d - o.hx;
        if (perto < raio + 26) { const f = 90 * (1 - Math.max(0, perto) / (raio + 26)); o.vx += dx / d * f; o.vy += dy / d * f; o.susto = .5; }
        if (o.k === MEIA && perto < raio + 5) { M.tira(o); this.pontos += AJUSTE.tiraMeia; this.avisa("tchauMeia", { c: o, x: o.x, y: o.y, ganho: AJUSTE.tiraMeia }); }
      }
      this.avisa(c ? "juntou" : "sumiu", { a, b, c, x, y, k: k + 1, ganho, combo: this.combo, nova });
    }
    /* quanto da caixa está ocupado em altura, de 0 a 1 (só o que já assentou) */
    altura() { let t = AJUSTE.alt; for (const c of this.mundo.corpos) if (!c.caindo && c.idade > .5) t = Math.min(t, c.y - c.hy); return 1 - Math.max(0, t) / AJUSTE.alt; }
    /* não coube: a caixa abre e todo mundo pula fora */
    estoura() { this.mundo.aberto = true; for (const c of this.mundo.corpos) { c.vx = (c.x - AJUSTE.larg / 2) * 3 + (this.sorte() - .5) * 260; c.vy = -520 - this.sorte() * 420; c.w = (this.sorte() - .5) * 9; } }
  }
  Partida.MEIA = MEIA; Partida.ULTIMO = ULTIMO;
  if (typeof module !== "undefined") module.exports = { Partida, AJUSTE, ORDEM }; else window.Partida = Partida;
})();
