/* Cabe Mais Um | física
   Caixas de cantos redondos que caem, tombam e se apoiam. Sem biblioteca.
   Mundo: x pra direita, y pra baixo. A boca da caixa fica em y = 0 e o fundo em y = alt.
   Corpo: { x, y, a (ângulo), vx, vy, w, hx, hy (metade da largura e da altura), r (canto redondo) } */

const Fisica = (() => {
  const GRAVIDADE = 1500, ATRITO = .42, SUBPASSOS = 2, VOLTAS = 7, FOLGA = .35, EMPURRA = 230, VMAX = 1150;

  function massa(c) {
    const m = 4 * c.hx * c.hy / 1000;
    c.im = 1 / m; c.ii = 1 / (m * (c.hx * c.hx + c.hy * c.hy) / 3 * 1.25);
    c.raio = Math.hypot(c.hx, c.hy);
  }
  /* os 4 cantos do miolo (sem o arredondado) e as 4 normais, no mundo */
  function cantos(c) {
    const s = Math.sin(c.a), k = Math.cos(c.a), ex = c.hx - c.r, ey = c.hy - c.r;
    const v = c.v, n = c.n;
    const ax = k * ex, ay = s * ex, bx = -s * ey, by = k * ey;
    v[0] = c.x - ax - bx; v[1] = c.y - ay - by; v[2] = c.x + ax - bx; v[3] = c.y + ay - by;
    v[4] = c.x + ax + bx; v[5] = c.y + ay + by; v[6] = c.x - ax + bx; v[7] = c.y - ay + by;
    n[0] = s; n[1] = -k; n[2] = k; n[3] = s; n[4] = -s; n[5] = k; n[6] = -k; n[7] = -s;   // cima, direita, baixo, esquerda
  }
  const topo = (c) => { cantos(c); return Math.min(c.v[1], c.v[3], c.v[5], c.v[7]) - c.r; };

  let _i = 0;
  function separa(A, B) {   // maior afastamento entre os miolos, olhando pelas faces de A
    let melhor = -1e9; _i = 0;
    for (let i = 0; i < 4; i++) {
      const nx = A.n[i * 2], ny = A.n[i * 2 + 1], px = A.v[i * 2], py = A.v[i * 2 + 1]; let m = 1e9;
      for (let j = 0; j < 8; j += 2) { const d = (B.v[j] - px) * nx + (B.v[j + 1] - py) * ny; if (d < m) m = d; }
      if (m > melhor) { melhor = m; _i = i; }
    }
    return melhor;
  }
  const junta = (A, B, nx, ny, px, py, sep, id) => ({ A, B, nx, ny, px, py, sep, id, jn: 0, jt: 0, ax: 0, ay: 0, bx: 0, by: 0, mn: 0, mt: 0, ch: 0, vi: 0 });

  /* pontos de contato entre dois corpos; a normal vai de A pra B */
  function colide(A, B, fora) {
    const dx = B.x - A.x, dy = B.y - A.y, R = A.raio + B.raio + 1;
    if (dx * dx + dy * dy > R * R) return 0;
    const rr = A.r + B.r, sa = separa(A, B), ia = _i; if (sa > rr + 1) return 0;
    const sb = separa(B, A), ib = _i; if (sb > rr + 1) return 0;
    const vira = sb > sa + .1, P = vira ? B : A, Q = vira ? A : B, i = vira ? ib : ia, sep = vira ? sb : sa;
    const nx = P.n[i * 2], ny = P.n[i * 2 + 1], i2 = (i + 1) % 4;
    const p1x = P.v[i * 2], p1y = P.v[i * 2 + 1], p2x = P.v[i2 * 2], p2y = P.v[i2 * 2 + 1];
    let j = 0, m = 1e9;
    for (let k = 0; k < 4; k++) { const d = Q.n[k * 2] * nx + Q.n[k * 2 + 1] * ny; if (d < m) { m = d; j = k; } }
    const j2 = (j + 1) % 4, q1x = Q.v[j * 2], q1y = Q.v[j * 2 + 1], q2x = Q.v[j2 * 2], q2y = Q.v[j2 * 2 + 1];
    const base = (vira ? 32 : 0) + i * 8 + j * 2, sg = vira ? -1 : 1;

    if (sep > .05) {   // miolos separados: pode ser canto com canto
      let md = 1e9, cx = 0, cy = 0, ex = 0, ey = 0;
      for (let k = 0; k < 4; k++) {
        const ax = k & 1 ? p2x : p1x, ay = k & 1 ? p2y : p1y, bx = k & 2 ? q2x : q1x, by = k & 2 ? q2y : q1y;
        const d = (bx - ax) * (bx - ax) + (by - ay) * (by - ay); if (d < md) { md = d; cx = ax; cy = ay; ex = bx; ey = by; }
      }
      // o canto de Q passou da ponta da face de P?
      const tx = p2x - p1x, ty = p2y - p1y, L = tx * tx + ty * ty, u1 = ((q1x - p1x) * tx + (q1y - p1y) * ty) / L, u2 = ((q2x - p1x) * tx + (q2y - p1y) * ty) / L;
      if ((u1 <= 0 && u2 <= 0) || (u1 >= 1 && u2 >= 1)) {
        const d = Math.sqrt(md); if (d > rr + 1) return 0;
        const kx = (ex - cx) / d, ky = (ey - cy) / d, s = d - rr;
        fora.push(junta(A, B, kx * sg, ky * sg, cx + kx * (P.r + s / 2), cy + ky * (P.r + s / 2), s, 100 + base)); return 1;
      }
    }
    // recorta a face de Q nos limites da face de P
    let tx = p2x - p1x, ty = p2y - p1y; const L = Math.hypot(tx, ty); tx /= L; ty /= L;
    const u1 = (q1x - p1x) * tx + (q1y - p1y) * ty, u2 = (q2x - p1x) * tx + (q2y - p1y) * ty, du = u2 - u1; let n = 0;
    for (let k = 0; k < 2; k++) {
      let u = k ? u2 : u1, x = k ? q2x : q1x, y = k ? q2y : q1y;
      const lim = u < 0 ? 0 : u > L ? L : u;
      if (lim !== u && Math.abs(du) > 1e-6) { const f = (lim - u1) / du; if (f < -.001 || f > 1.001) continue; x = q1x + (q2x - q1x) * f; y = q1y + (q2y - q1y) * f; }
      const s = (x - p1x) * nx + (y - p1y) * ny - rr; if (s > 1) continue;
      fora.push(junta(A, B, nx * sg, ny * sg, x - nx * (Q.r + s / 2), y - ny * (Q.r + s / 2), s, base + k)); n++;
    }
    return n;
  }
  function parede(c, nx, ny, d, lado, fora) {   // meio plano: dentro é n·p >= d
    for (let k = 0; k < 4; k++) {
      const x = c.v[k * 2], y = c.v[k * 2 + 1], s = x * nx + y * ny - d - c.r;
      if (s < 1) fora.push(junta(null, c, nx, ny, x - nx * (c.r + s / 2), y - ny * (c.r + s / 2), s, lado * 10 + k));
    }
  }

  class Mundo {
    constructor(larg, alt) { this.larg = larg; this.alt = alt; this.corpos = []; this.contatos = []; this.memoria = new Map(); this.aberto = false; this.n = 0; }
    poe(c) { c.id = ++this.n; massa(c); this.corpos.push(c); return c; }
    tira(c) { const i = this.corpos.indexOf(c); if (i >= 0) this.corpos.splice(i, 1); c.fora_do_mundo = true; }
    passo(dt) { for (let k = 0; k < SUBPASSOS; k++) this.sub(dt / SUBPASSOS); }
    sub(h) {
      const C = this.corpos, J = [], velha = this.memoria, nova = new Map();
      for (const c of C) { c.vy += GRAVIDADE * h; c.w *= 1 - .9 * h; c.vx *= 1 - .25 * h; cantos(c); c.aperto = 0; }
      for (let i = 0; i < C.length; i++) {
        const A = C[i];
        for (let j = i + 1; j < C.length; j++) colide(A, C[j], J);
        if (!this.aberto) { parede(A, 1, 0, 0, 1, J); parede(A, -1, 0, -this.larg, 2, J); parede(A, 0, -1, -this.alt, 3, J); }
      }
      for (const j of J) {
        const { A, B, nx, ny } = j, ax = A ? j.px - A.x : 0, ay = A ? j.py - A.y : 0, bx = j.px - B.x, by = j.py - B.y;
        j.ax = ax; j.ay = ay; j.bx = bx; j.by = by;
        const ima = A ? A.im : 0, iia = A ? A.ii : 0;
        let ra = ax * ny - ay * nx, rb = bx * ny - by * nx; j.mn = 1 / (ima + B.im + iia * ra * ra + B.ii * rb * rb);
        ra = ax * nx + ay * ny; rb = bx * nx + by * ny; j.mt = 1 / (ima + B.im + iia * ra * ra + B.ii * rb * rb);
        j.ch = (A ? A.id & 2047 : 0) << 19 | (B.id & 2047) << 8 | j.id;
        const m = velha.get(j.ch); if (m) { j.jn = m.jn; j.jt = m.jt; this.bate(j, j.jn, j.jt); }
        const vx = B.vx - by * B.w - (A ? A.vx - ay * A.w : 0), vy = B.vy + bx * B.w - (A ? A.vy + ax * A.w : 0);
        j.vi = m ? 0 : vx * nx + vy * ny;
      }
      const resolve = (comEmpurrao) => {
        for (const j of J) {
          const { A, B, nx, ny } = j;
          let vx = B.vx - j.by * B.w - (A ? A.vx - j.ay * A.w : 0), vy = B.vy + j.bx * B.w - (A ? A.vy + j.ax * A.w : 0);
          const vt = vx * -ny + vy * nx, max = ATRITO * j.jn, jt = Math.max(-max, Math.min(max, j.jt - vt * j.mt)), dt = jt - j.jt; j.jt = jt; this.bate(j, 0, dt);
          vx = B.vx - j.by * B.w - (A ? A.vx - j.ay * A.w : 0); vy = B.vy + j.bx * B.w - (A ? A.vy + j.ax * A.w : 0);
          const vn = vx * nx + vy * ny, viés = j.sep > 0 ? j.sep / h : comEmpurrao ? Math.max(-EMPURRA, Math.min(0, j.sep + FOLGA) * .18 / h) : 0;
          const jn = Math.max(0, j.jn - (vn + viés) * j.mn), dn = jn - j.jn; j.jn = jn; this.bate(j, dn, 0);
        }
      };
      for (let k = 0; k < VOLTAS; k++) resolve(true);
      for (const c of C) {
        const v = Math.hypot(c.vx, c.vy); if (v > VMAX) { c.vx *= VMAX / v; c.vy *= VMAX / v; }
        if (c.w > 14) c.w = 14; else if (c.w < -14) c.w = -14;
        c.x += c.vx * h; c.y += c.vy * h; c.a += c.w * h;
      }
      for (let k = 0; k < 2; k++) resolve(false);
      for (const j of J) {   // quiquezinho, só em batida de verdade
        if (j.vi < -160 && j.jn > 0) { const dn = -j.vi * .13 * j.mn; this.bate(j, dn, 0); }
        nova.set(j.ch, j);
        const f = j.jn / h / GRAVIDADE; if (j.sep < 1) { j.B.aperto += f * j.B.im; if (j.A) j.A.aperto += f * j.A.im; }
      }
      this.memoria = nova; this.contatos = J;
    }
    bate(j, jn, jt) {
      const { A, B, nx, ny } = j, x = nx * jn - ny * jt, y = ny * jn + nx * jt;
      B.vx += x * B.im; B.vy += y * B.im; B.w += (j.bx * y - j.by * x) * B.ii;
      if (A) { A.vx -= x * A.im; A.vy -= y * A.im; A.w -= (j.ax * y - j.ay * x) * A.ii; }
    }
  }
  return { Mundo, massa, cantos, topo, GRAVIDADE };
})();
if (typeof module !== "undefined") module.exports = Fisica;
