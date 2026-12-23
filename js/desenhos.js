/* acertei. | desenhos
   Tudo que aparece ilustrado no site nasce aqui, em SVG, sem imagem de fora.
   DESENHO.vela, DESENHO.mala... = objetos (quadro de 100 x 100)
   pacote({...})                 = o personagem, a caixa de presente            */

const COR = {
  tinta: "#1F1A17", papel: "#FFF9EE", branco: "#FFFFFF",
  coral: "#F2583E", amarelo: "#FFC93C", menta: "#3DB28C", azul: "#4C78F0",
  rosa: "#F78FB5", lilas: "#B7A0F4", ceu: "#8FCDF4", caramelo: "#D38E50", lima: "#A9CF4A",
  kraft: "#E2BE8B", cafe: "#6B4229", cinza: "#CFC7BC", escuro: "#4A423C"
};

const DESENHO = (() => {
  const { branco: W, coral: C, amarelo: Y, menta: M, azul: B, rosa: P, lilas: L, ceu: S,
          caramelo: O, kraft: G, cafe: F, cinza: Z, escuro: D, tinta: K } = COR;
  const r = (x, y, w, h, k, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${k}" fill="${f}"/>`;
  const c = (x, y, k, f) => `<circle cx="${x}" cy="${y}" r="${k}" fill="${f}"/>`;
  const e = (x, y, a, b, f) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"/>`;
  const p = (d, f) => `<path d="${d}" fill="${f}"/>`;
  const l = (d, w) => `<path d="${d}" fill="none"${w ? ` stroke-width="${w}"` : ""}/>`;
  const br = (d, w = 4) => `<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="${w}"/>`;
  const g = (t, s) => `<g transform="${t}">${s}</g>`;
  const tx = (x, y, s, z, f = K) => `<text x="${x}" y="${y}" font-size="${z}" font-weight="800" text-anchor="middle" fill="${f}" stroke="none" font-family="Bricolage Grotesque, sans-serif">${s}</text>`;
  const vapor = (x, y) => l(`M${x} ${y}c-6-6 6-8 0-15M${x + 12} ${y}c-6-6 6-8 0-15`);
  const cor = (x, y, s, f) => g(`translate(${x} ${y}) scale(${s})`, p("M0 8C-18-4-10-18 0-9 10-18 18-4 0 8z", f));

  return {
    /* cenas e objetos das perguntas */
    cama: r(8, 24, 10, 60, 4, O) + r(82, 46, 10, 38, 4, O) + r(18, 56, 66, 20, 4, W) + r(20, 42, 26, 17, 8, W) + p("M44 50c16-8 32-6 40 2v22H40z", L) + br("M52 58c8-4 16-4 22-1") + tx(60, 34, "z", 18) + tx(73, 24, "z", 24),
    panela: vapor(44, 26) + r(18, 46, 64, 38, 9, C) + r(14, 36, 72, 11, 5, C) + c(50, 31, 5, Y) + l("M18 58H8M82 58h10") + br("M27 56v16"),
    tenis: p("M10 44c8 6 18 6 24-6l8-6c8 14 20 20 36 22 9 1 12 8 12 18H12c-4-8-4-18-2-28z", C) + r(9, 71, 82, 10, 5, W) + l("M42 44l8-6M50 50l8-6M59 54l6-6") + br("M20 60h18"),
    ferramenta: g("rotate(42 50 50)", r(43, 34, 14, 56, 7, S) + p("M50 40c-15 0-20-10-18-20l10 6h16l10-6c2 10-3 20-18 20z", S)) + g("rotate(-42 50 50)", r(44, 44, 12, 46, 6, Y) + r(47, 10, 6, 36, 2, W)),
    vela: r(27, 44, 46, 44, 9, P) + r(36, 58, 28, 17, 3, W) + l("M50 44V35") + p("M50 11c8 9 10 13 10 17a10 10 0 0 1-20 0c0-4 2-8 10-17z", Y) + br("M34 52v4"),
    lanterna: p("M26 14h48L64 40H36z", Y) + r(37, 40, 26, 48, 7, C) + r(46, 52, 8, 14, 4, W) + l("M50 8V3M24 9l-5-5M76 9l5-5"),
    cartas: g("rotate(-14 50 60)", r(18, 22, 40, 58, 6, W) + cor(38, 52, 1.1, C)) + g("rotate(12 50 60)", r(42, 20, 40, 58, 6, W) + p("M62 34l10 15-10 15-10-15z", B)),
    livro: p("M50 28C38 18 22 18 10 22v54c12-4 28-4 40 6 12-10 28-10 40-6V22c-12-4-28-4-40 6z", W) + l("M50 28v54M20 34c8-2 14-1 20 2M20 46c8-2 14-1 20 2M60 36c6-3 12-4 20-2M60 48c6-3 12-4 20-2") + p("M66 20l0 20 6-5 6 5V20z", C),
    perfume: r(26, 42, 48, 44, 11, P) + r(42, 30, 16, 12, 2, Y) + r(37, 14, 26, 16, 5, W) + r(37, 56, 26, 16, 3, W) + br("M33 52v22"),
    marmita: r(14, 48, 72, 36, 9, Y) + r(10, 38, 80, 13, 6, C) + r(44, 30, 12, 10, 3, W) + br("M24 60v12") + l("M36 66h28"),
    maleta: l("M36 32V20h28v12") + r(12, 32, 76, 52, 10, C) + p("M43 42h14v9h9v14h-9v9H43v-9h-9V51h9z", W) + br("M21 42v12"),
    casaco: p("M34 16h32l18 18-9 24-9-5v34H34V53l-9 5-9-24z", M) + p("M34 16c4 12 28 12 32 0", W) + l("M50 25v62") + c(44, 42, 2, K) + c(44, 56, 2, K) + l("M38 72h8M54 72h8"),
    xicara: vapor(40, 32) + e(47, 84, 36, 6, W) + p("M18 42h56c0 24-9 38-28 38S18 66 18 42z", C) + l("M73 48c18-3 16 22-5 20") + e(46, 42, 28, 7, F) + br("M27 54c1 6 3 10 6 13"),
    estrada: c(72, 28, 12, Y) + p("M6 62c16-22 30-20 42-4 12-16 28-14 46 2v28H6z", M) + p("M38 88l8-30h8l12 30z", D) + `<path d="M50 63v5M51 74v7" stroke="#fff" fill="none"/>` + l("M16 26c4-6 10-6 12 0 8-2 10 6 4 8H16c-6-1-6-8 0-8"),
    poltrona: l("M26 78v10M74 78v10") + p("M26 50V28c0-14 48-14 48 0v22z", P) + r(12, 44, 20, 34, 9, P) + r(68, 44, 20, 34, 9, P) + r(28, 54, 44, 22, 6, Y) + br("M36 28c4-4 10-5 16-5"),
    festa: r(26, 34, 48, 54, 9, B) + c(50, 66, 15, W) + c(50, 66, 6, K) + c(50, 44, 6, W) + l("M14 28v18M14 28l10-4v16M88 20v18M78 24l10-4") + c(10, 47, 4, K) + c(20, 42, 4, K) + c(84, 39, 4, K),
    calendario: r(14, 20, 72, 66, 9, W) + p("M14 40V28c0-5 4-8 8-8h56c5 0 8 4 8 8v12z", C) + l("M32 12v14M68 12v14") + l("M34 62l12 12 22-24", 7),
    relogio: l("M28 80l-8 10M72 80l8 10") + c(50, 54, 33, Y) + c(50, 54, 24, W) + l("M50 38v16l11 7") + c(24, 22, 9, C) + c(76, 22, 9, C),
    laptop: r(18, 20, 64, 46, 6, S) + r(8, 66, 84, 14, 6, W) + cor(50, 46, 1.4, C) + br("M27 30v12"),
    tesoura: r(44, 40, 44, 36, 4, W) + r(50, 46, 32, 20, 2, S) + p("M52 66l9-11 7 7 5-4 9 8z", M) + g("rotate(-22 34 46)", l("M34 50L26 10M34 50l8-40", 6) + c(24, 66, 10, Y) + c(44, 66, 10, Y)),
    sacola: p("M20 34h60l6 54H14z", Y) + l("M36 44V24c0-14 28-14 28 0v20") + g("rotate(8 66 62)", r(56, 50, 20, 28, 1, W) + l("M60 58h12M60 64h12M60 70h7", 2)),
    presente: r(18, 44, 64, 42, 5, C) + r(12, 32, 76, 15, 5, C) + r(43, 32, 14, 54, 0, Y) + p("M50 32C40 12 20 16 24 26c2 5 14 6 26 6z", Y) + p("M50 32c10-20 30-16 26-6-2 5-14 6-26 6z", Y),
    celular: r(28, 10, 44, 80, 9, D) + r(33, 18, 34, 60, 3, W) + c(50, 42, 12, M) + l("M44 42l5 5 8-9") + r(39, 61, 22, 5, 2, Z),
    caixacor: r(18, 42, 64, 44, 6, G) + r(12, 30, 76, 15, 5, G) + cor(50, 66, 1.4, C) + cor(27, 72, .5, P) + cor(74, 58, .5, P) + p("M34 30l4-12 6 8 6-12 6 12 7-8 4 12z", Y),

    vassoura: g("rotate(18 50 50)", r(47, 2, 7, 52, 3, O) + p("M36 54h29l9 34H27z", Y) + r(34, 48, 33, 10, 4, C) + l("M40 66l-3 20M50 66v20M60 66l3 20", 2.5)) + c(80, 26, 5, S) + c(88, 40, 3, S) + c(16, 34, 4, S),
    tv: l("M38 14l12 12 12-12") + r(8, 26, 84, 54, 9, D) + r(15, 33, 70, 40, 4, S) + p("M43 42l18 11-18 11z", W) + l("M28 80l-6 9M72 80l6 9"),
    lar: p("M50 12L90 46H80v40H20V46H10z", W) + p("M50 12L92 48l-8 5-34-29-34 29-8-5z", C) + cor(50, 66, 1.6, P),
    lua: p("M62 14C36 14 18 32 18 54s18 36 38 36c14 0 25-7 31-18-26 6-46-12-40-36 2-9 8-17 15-22z", Y) + tx(70, 36, "z", 20) + tx(84, 22, "z", 15) + c(38, 60, 2.5, K) + l("M44 72c4 3 8 3 11 0"),
    bolo: r(16, 46, 68, 36, 7, O) + p("M16 58V50c0-8 5-12 12-12h44c7 0 12 4 12 12v8c0 8-10 8-11 0-1 9-12 9-13 0-1 7-9 7-10 0-1 9-12 9-13 0-1 7-10 7-11 0-1 7-10 7-10 0z", W) + r(47, 20, 6, 18, 2, C) + p("M50 6c5 6 5 11 0 12-5-1-5-6 0-12z", Y) + l("M8 84h84", 5),
    lista: r(20, 16, 60, 74, 8, W) + r(36, 9, 28, 14, 5, C) + l("M30 39l5 5 8-10M30 57l5 5 8-10", 4) + l("M52 40h18M52 58h18M52 75h18") + r(30, 70, 11, 11, 3, Y),

    /* presentes */
    pantufa: g("translate(6 -10)", p("M10 60c0-20 14-30 30-28 12 1 14 10 24 13 14 4 22 8 22 17 0 6-5 9-12 9H20c-7 0-10-4-10-11z", Z)) + p("M8 74c0-22 14-34 32-32 12 1 14 11 26 15 14 5 22 9 22 18 0 7-5 10-12 10H19C11 85 8 81 8 74z", P) + e(33, 54, 17, 9, W) + l("M12 79h72"),
    manta: r(16, 26, 68, 20, 9, L) + r(13, 45, 74, 20, 9, P) + r(10, 64, 80, 20, 9, L) + l("M22 84v7M34 84v7M46 84v7M58 84v7M70 84v7M80 84v7") + br("M26 34h16M24 53h16M22 72h16"),
    luminaria: p("M34 12h32l14 34H20z", Y) + l("M50 46v34") + e(50, 85, 24, 6, C) + br("M38 20l-6 16") + l("M66 46v12") + c(66, 61, 3, C),
    difusor: l("M50 18c-6-6 6-7 0-14") + p("M50 22c20 14 27 30 27 44 0 13-9 21-27 21s-27-8-27-21c0-14 7-30 27-44z", W) + p("M24 60h52c4 18-6 27-26 27S20 78 24 60z", O) + c(50, 73, 4, Y),
    roupao: p("M34 14l16 16 16-16 21 14-7 32-10-4v32H30V56l-10 4-7-32z", W) + l("M34 14l16 42 16-42M50 56v32") + r(29, 54, 42, 9, 2, S) + l("M54 63l5 16M50 63l-3 14"),
    massageador: p("M14 80C4 38 24 18 50 18s46 20 36 62l-18 1c6-28-2-42-18-42S26 53 32 81z", S) + c(50, 29, 5, W) + c(30, 40, 5, W) + c(70, 40, 5, W) + c(22, 58, 5, W) + c(78, 58, 5, W),
    projetor: p("M72 48l22-18v46L72 58z", Y) + r(12, 34, 62, 38, 9, W) + c(48, 53, 13, S) + c(48, 53, 5, K) + l("M22 44h8M22 51h8M24 72v9M62 72v9"),
    robo: e(50, 64, 42, 20, D) + e(50, 54, 42, 20, W) + e(50, 51, 14, 6, M) + c(72, 58, 3, C) + br("M20 50c6-6 12-8 18-9"),
    tempero: r(14, 40, 30, 46, 6, C) + r(14, 28, 30, 13, 4, D) + r(19, 54, 20, 18, 2, W) + r(56, 40, 30, 46, 6, Y) + r(56, 28, 30, 13, 4, D) + r(61, 54, 20, 18, 2, W) + l("M24 63h10M66 63h10"),
    colher: g("rotate(-24 50 50)", r(40, 42, 54, 16, 8, W) + e(26, 50, 22, 15, W) + e(26, 50, 14, 8, S) + r(58, 45, 24, 10, 3, M) + tx(70, 53.500, "12g", 8)),
    tabua: r(8, 28, 66, 50, 11, O) + r(72, 45, 20, 16, 6, O) + p("M18 60l18-20 12 20z", Y) + r(50, 38, 15, 13, 2, C) + c(56, 64, 5, M) + c(66, 62, 5, M) + c(28, 53, 1.5, K),
    avental: l("M36 16c2-12 26-12 28 0") + p("M36 16h28l5 22 15 9v41H16V47l15-9z", C) + r(33, 56, 34, 19, 5, Y) + l("M50 56v19"),
    churrasqueira: p("M36 32c-6-10 4-12 2-22 10 6 12 12 8 22zM56 32c-5-8 3-10 2-18 8 5 10 10 6 18z", Y) + l("M32 70L22 92M68 70l10 22") + p("M12 42h76c0 22-16 32-38 32S12 64 12 42z", C) + r(8, 33, 84, 9, 4, D),
    faca: p("M46 62L86 10c8 16-6 44-28 62z", W) + p("M44 58l18 16-24 18c-8 4-18-4-14-12z", O) + c(42, 74, 2, K) + c(35, 82, 2, K) + br("M58 58l20-28", 3),
    airfryer: r(20, 12, 60, 76, 18, D) + r(28, 46, 44, 32, 7, W) + r(40, 56, 20, 9, 4, C) + c(50, 29, 9, Y) + l("M50 29l4-5"),
    batedeira: p("M16 18h52c14 0 18 9 18 17H36v45H16z", C) + r(12, 78, 76, 10, 5, C) + p("M44 52h40c0 17-7 25-20 25s-20-8-20-25z", W) + l("M64 35v17") + br("M25 28v24") + c(26, 68, 3, Y),
    ima: r(10, 34, 80, 32, 12, C) + r(38, 28, 24, 44, 8, D) + l("M20 44v12M28 42v16") + r(66, 20, 6, 24, 2, Z) + r(62, 14, 14, 8, 3, Z) + r(78, 26, 5, 20, 2, Z) + r(75, 21, 11, 7, 3, Z) + br("M44 36v26"),
    soneca: p("M50 16c26 0 40 18 40 40 0 16-8 28-20 28-9 0-13-8-10-18 3-12-1-20-10-20s-13 8-10 20c3 10-1 18-10 18-12 0-20-12-20-28 0-22 14-40 40-40z", L) + br("M24 42c4-10 12-15 20-16") + tx(50, 40, "z", 20) + c(30, 72, 3, Y) + c(70, 72, 3, Y),
    infusor: vapor(38, 20) + p("M72 48c22-6 22 28 0 24", W) + p("M18 38h56v30c0 12-8 18-18 18H36c-10 0-18-6-18-18z", M) + e(46, 38, 28, 7, O) + l("M54 38c2-14 20-12 22-22") + r(70, 8, 12, 12, 3, Y) + br("M28 52v14"),
    lego: r(28, 66, 44, 22, 4, D) + r(34, 60, 9, 7, 2, D) + r(57, 60, 9, 7, 2, D) + l("M50 64C48 46 54 34 44 18", 4) + p("M50 62C38 52 24 54 18 62c12 8 24 6 32 0z", M) + p("M50 62c12-10 26-8 32 0-12 8-24 6-32 0z", M) + c(34, 20, 9, P) + c(50, 14, 9, P) + c(44, 30, 9, W) + c(43, 21, 4, Y) + c(62, 38, 8, P) + c(72, 32, 7, W) + c(68, 41, 3, Y),
    flores: l("M34 90V46M66 90V54", 5) + p("M34 74c-14-4-18-14-16-20 10 0 16 8 16 20zM66 78c12-3 16-12 14-18-9 0-14 7-14 18z", M) + [0, 45, 90, 135, 180, 225, 270, 315].map((a) => g(`rotate(${a} 34 30)`, r(29, 8, 10, 14, 4, Y))).join("") + c(34, 30, 10, F) + [0, 60, 120, 180, 240, 300].map((a) => g(`rotate(${a} 68 42)`, r(64, 24, 8, 12, 4, C))).join("") + c(68, 42, 8, Y),
    bandeja: vapor(28, 26) + p("M18 34h24v10c0 7-5 10-12 10s-12-3-12-10z", W) + r(54, 36, 24, 17, 3, Y) + l("M66 36v17") + r(6, 54, 88, 12, 5, O) + l("M20 66l-6 20M80 66l6 20", 5) + br("M14 60h20"),
    cabos: r(12, 24, 76, 58, 11, S) + l("M12 38h76") + c(82, 38, 4, Y) + l("M26 70V58c0-12 14-12 14 0v4c0 12 14 12 14 0v-4c0-12 14-12 14 0v12", 5),
    alicate: p("M40 54L20 88c-5 4-12-1-9-9l22-36z", C) + p("M60 54l20 34c5 4 12-1 9-9L67 43z", C) + p("M34 46C24 26 34 10 47 8v32z", W) + p("M66 46c10-20 0-36-13-38v32z", W) + c(50, 47, 9, Y),
    powerbank: r(28, 12, 44, 76, 11, B) + p("M53 30L38 54h11l-3 18 17-26H51z", Y) + br("M36 22v14"),
    chaves: r(10, 48, 80, 38, 7, S) + [[24, C], [41, Y], [58, M], [75, P]].map(([x, f]) => l(`M${x} 40v34`) + r(x - 6, 12, 12, 32, 5, f)).join(""),
    rastreador: l("M38 40C22 34 18 14 34 11s22 14 12 26") + c(56, 60, 28, W) + c(56, 60, 17, S) + l("M56 60m-6 0a6 6 0 1 0 12 0a6 6 0 1 0-12 0") + br("M38 54c2-6 6-10 11-12"),
    trena: r(10, 24, 58, 58, 16, Y) + c(39, 53, 15, W) + c(39, 53, 5, C) + p("M68 70h26v12H60", W) + l("M76 70v6M84 70v6M94 66v20"),
    pulso: p("M36 28l4-22h20l4 22M36 72l4 22h20l4-22", C) + r(24, 24, 52, 52, 16, D) + r(31, 31, 38, 38, 10, S) + l("M36 52h8l4-10 6 16 4-6h6") + l("M76 46h5"),
    coador: p("M18 20h64L60 54H40z", W) + r(38, 54, 24, 7, 2, D) + l("M32 28l10 20M44 28l3 20M56 28l-3 20M68 28L58 48", 2) + p("M28 68h44v12c0 6-4 9-9 9H37c-5 0-9-3-9-9z", C) + l("M72 72c12-1 12 12 0 11") + l("M50 61v5"),
    espumador: r(40, 6, 20, 42, 9, M) + r(46, 14, 8, 10, 4, W) + l("M50 48v28") + `<ellipse cx="50" cy="80" rx="13" ry="7" fill="none" stroke-width="4"/>` + br("M45 30v10"),
    caneca: r(24, 30, 46, 58, 9, M) + r(20, 20, 54, 12, 5, W) + r(40, 12, 14, 9, 3, W) + l("M70 42c20-3 20 32 0 30") + br("M33 42v20") + r(24, 70, 46, 7, 0, Y),
    prensa: l("M47 24V9") + c(47, 9, 5, C) + r(24, 24, 46, 9, 4, D) + r(28, 33, 38, 54, 5, S) + r(28, 54, 38, 33, 5, F) + l("M66 42c18-2 18 30 0 30") + br("M36 40v10"),
    moedor: l("M50 24V12h26") + c(78, 12, 6, C) + p("M32 40c0-22 36-22 36 0z", O) + r(32, 40, 36, 48, 8, W) + r(32, 58, 36, 13, 0, O) + br("M39 46v7"),
    cha: r(24, 32, 52, 54, 7, M) + r(21, 20, 58, 15, 6, Y) + p("M50 44c17 6 17 26 0 34-17-8-17-28 0-34z", W) + l("M50 52v26M50 62l6-5M50 68l-6-5"),
    chaleira: l("M32 72C10 68 24 38 8 32", 7) + l("M70 42c24-2 20 34 4 36", 5) + p("M34 38h36l9 48H25z", W) + r(32, 28, 40, 11, 5, D) + c(52, 24, 5, C) + r(34, 72, 36, 8, 2, C),
    cafeteira: p("M16 12h68v22H48v34h36v20H16z", C) + p("M54 52h24v9c0 5-3 7-7 7H61c-4 0-7-2-7-7z", W) + r(58, 34, 14, 8, 2, D) + c(28, 23, 4, Y) + c(41, 23, 4, W) + l("M65 42v6"),
    necessaire: l("M50 26v-8c0-8 12-8 12 0") + p("M18 40c0-10 7-14 14-14h36c7 0 14 4 14 14l5 46H13z", P) + l("M17 46h66") + r(46, 42, 9, 16, 3, Y) + br("M26 58l-2 18"),
    creme: p("M30 12h40l-6 60H36z", P) + r(37, 72, 26, 16, 4, W) + r(40, 28, 20, 22, 3, W) + cor(50, 40, .7, C) + l("M30 18h40"),
    portajoias: p("M18 48l8-28h48l8 28z", L) + r(14, 48, 72, 38, 7, P) + r(43, 44, 14, 15, 4, Y) + c(38, 36, 8, "none") + p("M34 28l4-6 4 6-4 4z", S) + br("M24 58v18"),
    tacas: p("M14 12h30c3 24-2 36-15 36S11 36 14 12z", S) + p("M13 28h32c-1 14-6 20-16 20s-15-6-16-20z", C) + l("M29 48v36M17 86h24") + g("translate(42 0)", p("M14 12h30c3 24-2 36-15 36S11 36 14 12z", S) + p("M13 28h32c-1 14-6 20-16 20s-15-6-16-20z", C) + l("M29 48v36M17 86h24")),
    carteira: r(24, 20, 40, 24, 4, M) + r(12, 30, 76, 52, 9, O) + l("M12 42h76") + r(60, 50, 32, 18, 8, Y) + c(71, 59, 3, K),
    vaso: p("M50 46C46 26 30 24 24 12c18 0 28 12 28 34M52 46c0-22 8-32 24-34 0 16-10 26-22 34M50 44c-4-18-2-28 2-38 8 12 6 26 0 38", M) + p("M38 44h24c0 10 16 13 16 26 0 12-10 18-28 18s-28-6-28-18c0-13 16-16 16-26z", C) + l("M24 66c8 6 44 6 52 0") + br("M34 72c2 4 5 6 9 7"),
    relogiopulso: r(38, 4, 24, 92, 6, O) + c(50, 50, 27, Y) + c(50, 50, 19, W) + l("M50 38v12l8 6") + r(77, 46, 6, 8, 2, Y),
    toalha: r(12, 34, 60, 38, 18, S) + c(72, 53, 19, W) + l("M72 53c0-6 9-5 9 1 0 9-17 9-17-2 0-12 15-13 19-6") + r(30, 34, 11, 38, 0, Y) + br("M20 44h6"),
    garrafa: r(32, 28, 36, 62, 12, M) + r(37, 10, 26, 19, 5, W) + r(32, 52, 36, 13, 0, Y) + br("M40 38v9"),
    mapa: p("M10 28l26-12 28 12 26-12v58L64 86 36 74 10 86z", Y) + p("M18 40c10-10 14 2 24-4 4 12-8 10-8 22-10 0-18-8-16-18z", M) + p("M62 44c8-6 16-8 20-4 2 10-8 16-14 22-6-4-8-12-6-18z", M) + l("M36 16v58M64 28v58") + l("M46 56l8 8M54 56l-8 8"),
    rede: r(8, 12, 9, 78, 4, O) + r(83, 12, 9, 78, 4, O) + p("M17 32c16 42 50 42 66 0-2 60-64 60-66 0z", P) + l("M30 52l4 14M42 60l2 16M58 60l-2 16M70 52l-4 14") + p("M6 16c4-14 26-10 20 2z", M),
    mochila: l("M38 24c0-18 24-18 24 0") + r(14, 48, 14, 30, 6, O) + r(72, 48, 14, 30, 6, O) + r(22, 22, 56, 66, 18, C) + r(32, 54, 36, 26, 7, Y) + l("M32 63h36M34 38h32") + br("M31 34v10"),
    mala: l("M38 28V9h24v19") + r(20, 26, 60, 58, 9, S) + l("M34 26v58M66 26v58") + c(50, 46, 9, Y) + c(32, 88, 5, D) + c(68, 88, 5, D) + p("M46 62l12-3 2 9-12 3z", C),
    camera: r(22, 18, 22, 14, 3, C) + r(10, 30, 80, 54, 11, W) + r(10, 46, 80, 9, 0, Y) + c(50, 57, 20, W) + c(50, 57, 13, S) + c(50, 57, 5, K) + r(72, 36, 11, 7, 2, C),
    caixasom: r(22, 8, 56, 82, 14, B) + c(50, 62, 19, W) + c(50, 62, 8, K) + c(50, 28, 10, W) + c(50, 28, 3, K) + br("M30 20v14"),
    letreiro: r(8, 26, 84, 50, 8, W) + r(15, 33, 70, 36, 3, Y) + l("M15 51h70") + tx(50, 47, "OBA QUE", 12) + tx(50, 65, "PRESENTE", 11.5) + l("M24 76v10M76 76v10"),
    microfone: g("rotate(24 50 50)", p("M40 44h20l-4 46H44z", B) + c(50, 28, 20, W) + l("M34 18c10 8 22 8 32 0M31 30c12 8 26 8 38 0M50 8v40") + r(37, 42, 26, 9, 4, Y)) + l("M14 24v14M14 24l9-3v13"),
    tabuleiro: p("M50 30l42 24-42 26L8 54z", Y) + p("M29 42l21-12 21 12-21 13zM29 67l21-12 21 12-21 13z", W) + p("M44 52c-2-8 0-12 3-15a9 9 0 1 1 10 0c3 3 5 7 3 15-3 4-13 4-16 0z", C) + g("rotate(12 78 30)", r(68, 14, 19, 19, 4, W) + c(74, 20, 1.500, K) + c(81, 27, 1.500, K)),
    coquetel: p("M8 36h38L27 60z", P) + l("M27 60v24M16 86h22M34 26l-8 14") + c(34, 24, 5, C) + p("M54 40h34l-5 48H59z", W) + r(56, 24, 30, 17, 5, S) + r(63, 10, 16, 15, 5, Y) + br("M62 50l2 22"),
    pipoca: [[30, 34], [42, 26], [56, 24], [70, 32], [36, 40], [50, 36], [64, 40]].map(([x, y]) => c(x, y, 10, y % 4 ? W : Y)).join("") + p("M20 44h60l-9 46H29z", W) + p("M32 44h12l1 46h-8zM56 44h12l-5 46h-8z", C),
    console: r(8, 28, 84, 46, 20, L) + r(33, 35, 34, 32, 4, D) + p("M42 60V48h6v-6h8v6h4v12z", M) + l("M20 44v12M14 50h12") + c(79, 45, 4, C) + c(75, 56, 4, Y),
    luzleitura: p("M50 48c-12-8-26-8-40-5v40c14-3 28-3 40 5 12-8 26-8 40-5V43c-14-3-28-3-40 5z", W) + l("M50 48v40") + l("M72 46C76 20 60 14 46 18", 5) + p("M50 8l-4 20-18-2z", Y) + l("M28 36l-3 6M38 38v6"),
    caderno: r(20, 10, 56, 80, 7, M) + r(32, 24, 32, 18, 3, W) + l("M66 10v80") + g("rotate(18 84 50)", r(80, 22, 10, 50, 2, Y) + p("M80 72h10l-5 12z", W)),
    quebracabeca: p("M16 34h20c-8-18 22-18 14 0h20v18c18-8 18 22 0 14v20H50c8-16-22-16-14 0H16z", C) + g("translate(58 -2) scale(.42)", p("M16 34h20c-8-18 22-18 14 0h20v18c18-8 18 22 0 14v20H50c8-16-22-16-14 0H16z", Y)),
    almofada: p("M18 30c10-16 54-16 64 0 4 14 4 24 0 36H18c-4-12-4-22 0-36z", L) + r(8, 48, 22, 36, 10, L) + r(70, 48, 22, 36, 10, L) + c(50, 38, 4, Y) + l("M34 66h32") + br("M30 32c4-4 8-5 12-6"),
    fone: l("M16 58C14 4 86 4 84 58", 8) + r(8, 50, 22, 36, 10, C) + r(70, 50, 22, 36, 10, C) + r(26, 54, 9, 28, 4, D) + r(65, 54, 9, 28, 4, D) + br("M15 60v12"),
    leitor: r(22, 8, 56, 84, 8, D) + r(29, 15, 42, 62, 3, W) + l("M36 28h28M36 38h28M36 48h28M36 58h18", 3) + r(44, 82, 12, 4, 2, Z),
    vitrola: r(8, 36, 84, 48, 8, O) + e(42, 58, 26, 18, K) + e(42, 58, 9, 6, C) + l("M80 44c2 14-4 18-18 20", 4) + c(80, 44, 5, W) + c(80, 74, 4, Y) + l("M18 84v6M82 84v6"),
    livros: r(16, 66, 68, 18, 4, C) + r(22, 48, 60, 18, 4, Y) + r(14, 30, 58, 18, 4, S) + l("M26 66v18M32 48v18M62 30v18") + g("rotate(-8 50 22)", r(28, 14, 46, 14, 3, M))
  };
})();

/* desenho pronto pra usar no HTML */
function desenho(nome, classe = "") {
  return `<svg class="des ${classe}" viewBox="0 0 100 100" aria-hidden="true"><g stroke="${COR.tinta}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${DESENHO[nome] || DESENHO.presente}</g></svg>`;
}

/* O personagem.
   fase  0 caixa aberta de papelão | 1 papel | 2 estampa | 3 tampa | 4 fita | 5 laço | 6 etiqueta
   jeito roupa do perfil (aconchego, chef...) e olhos/boca                              */
let _pid = 0;
function pacote({ cor = COR.coral, fase = 6, jeito = "", olhos = "aberto", boca = "sorriso", fita = COR.amarelo, classe = "" } = {}) {
  const K = COR.tinta, W = "#fff", id = "pct" + (++_pid);
  const papel = fase >= 1 ? cor : COR.kraft;
  const semLaco = ["aconchego", "chef", "pratico", "explorador", "humor"].includes(jeito);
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
  const est = estampas[jeito] || `<circle cx="7" cy="7" r="4" fill="#fff"/><circle cx="20" cy="20" r="4" fill="#fff"/>`;

  const olho = (x) => {
    if (olhos === "riso") return `<path d="M${x - 11} 126c4-12 18-12 22 0" fill="none" stroke-width="4.500"/>`;
    const lente = `<g class="olho"><circle cx="${x}" cy="122" r="12.500" fill="${W}"/><g class="pupila"><circle cx="${x}" cy="122" r="6" fill="${K}" stroke="none"/><circle cx="${x + 2.2}" cy="119.500" r="2" fill="#fff" stroke="none"/></g></g>`;
    return olhos === "sono" ? lente + `<path d="M${x - 13} 122a13 13 0 0 1 26 0z" fill="${papel}"/>` : lente;
  };
  const bocas = {
    sorriso: `<path d="M89 141c5 8 17 8 22 0" fill="none" stroke-width="4"/>`,
    aberto: `<path d="M84 139h32c0 24-32 24-32 0z" fill="${K}"/><path d="M92 153c4-5 12-5 16 0-4 5-12 5-16 0z" fill="${COR.coral}" stroke="none"/>`,
    o: `<ellipse cx="100" cy="146" rx="6" ry="7.500" fill="${K}"/>`,
    reto: `<path d="M90 145h20" fill="none" stroke-width="4"/>`
  };
  const roupa = {
    aconchego: `<path d="M54 66C54 26 116 2 158 42l10 22c-14 2-20-14-34-4l-4 8z" fill="${COR.azul}"/><rect x="44" y="58" width="96" height="17" rx="8.500" fill="${W}"/><circle cx="167" cy="68" r="10" fill="${W}"/><path d="M84 40l1 1M106 32l1 1M126 44l1 1" stroke="#fff" stroke-width="7"/>`,
    chef: `<path d="M66 70V48C42 44 46 12 72 18c10-20 46-20 56 0 26-6 30 26 6 30v22z" fill="${W}"/><path d="M66 56h68M84 48V38M116 48V38" fill="none"/>`,
    pratico: `<path d="M52 66c0-58 96-58 96 0z" fill="${COR.amarelo}"/><path d="M90 62V18h20v44" fill="${COR.amarelo}"/><rect x="40" y="60" width="120" height="13" rx="6.500" fill="${COR.amarelo}"/><g transform="translate(168 142) rotate(24)"><rect x="-5" y="-22" width="10" height="46" rx="5" fill="${COR.ceu}"/><path d="M0-16c-13 0-16-9-14-17l8 5H6l8-5c2 8-1 17-14 17z" fill="${COR.ceu}"/></g>`,
    cafe: `<g transform="translate(150 130)"><path d="M12-10c-5-5 5-7 0-13M22-10c-5-5 5-7 0-13" fill="none"/><path d="M0 0h32v18c0 9-6 13-16 13S0 27 0 18z" fill="${W}"/><path d="M32 5c12-2 11 16-2 14" fill="none"/></g>`,
    estilo: `<path d="M58 112h34c2 20-4 28-17 28s-19-8-17-28zM108 112h34c2 20-4 28-17 28s-19-8-17-28z" fill="${K}"/><path d="M92 116c4-4 12-4 16 0M58 114l-14-4M142 114l14-4" fill="none" stroke-width="4"/><path d="M66 118l8 8M116 118l8 8" stroke="#fff" stroke-width="3.500"/>`,
    explorador: `<path d="M62 62c-4-50 80-50 76 0z" fill="${COR.kraft}"/><path d="M62 50c20 7 56 7 76 0v12H62z" fill="${COR.coral}"/><ellipse cx="100" cy="66" rx="74" ry="11" fill="${COR.kraft}"/><path d="M56 88v92M144 88v92" fill="none" stroke-width="9"/><path d="M56 88v92M144 88v92" fill="none" stroke="${COR.caramelo}" stroke-width="4"/>`,
    humor: `<path d="M70 70L100 8l32 62z" fill="${COR.ceu}"/><path d="M84 42l28-8M76 60l46-13" stroke="${COR.coral}" stroke-width="7"/><path d="M70 70L100 8l32 62z" fill="none"/><circle cx="100" cy="10" r="9" fill="${COR.coral}"/>`,
    cultura: `<g fill="none" stroke-width="4.500"><circle cx="77" cy="122" r="18"/><circle cx="123" cy="122" r="18"/><path d="M95 119c3-3 7-3 10 0"/></g><g transform="translate(100 176)"><path d="M0-12c-10-8-24-8-36-5v28c12-3 26-3 36 5 10-8 24-8 36-5v-28c-12-3-26-3-36 5z" fill="${W}"/><path d="M0-12v28M-28-6c8-1 14 0 20 3M28-6c-8-1-14 0-20 3" fill="none"/></g>`,
    cuida: `<path d="M40 74c18-8 102-8 120 0v15c-18-7-102-7-120 0z" fill="${COR.coral}"/><path d="M42 82c18-6 98-6 116 0" fill="none" stroke="#fff" stroke-width="3"/><path d="M174 84c6 8 8 11 8 14a8 8 0 0 1-16 0c0-3 2-6 8-14z" fill="${COR.ceu}"/><g transform="translate(150 118) rotate(9)"><rect width="34" height="46" rx="5" fill="${W}"/><rect x="9" y="-5" width="16" height="9" rx="3" fill="${COR.amarelo}"/><path d="M6 15l3 3 5-7M6 30l3 3 5-7M19 16h9M19 31h9" fill="none" stroke-width="3"/></g>`,
    coracao: `<g transform="translate(100 170) scale(1.7)"><path d="M0 8C-18-4-10-18 0-9 10-18 18-4 0 8z" fill="${COR.coral}" stroke-width="2"/></g>`,
    pix: `<g transform="translate(154 120) rotate(10)"><rect x="0" y="0" width="28" height="46" rx="6" fill="${COR.escuro}"/><rect x="4" y="5" width="20" height="32" rx="2" fill="${W}"/><path d="M9 20l4 5 7-9" fill="none"/></g>`,
    flor: `<g transform="translate(166 128)"><path d="M0 0v46M0 26c10 0 14-6 15-12-9 0-14 4-15 12z" fill="${COR.menta}"/><g fill="${COR.coral}"><circle cx="0" cy="-15" r="8"/><circle cx="13" cy="-5" r="8"/><circle cx="8" cy="10" r="8"/><circle cx="-8" cy="10" r="8"/><circle cx="-13" cy="-5" r="8"/></g><circle cx="0" cy="0" r="8" fill="${COR.amarelo}"/></g>`,
    audio: `<path d="M34 118C30 34 170 34 166 118" fill="none" stroke-width="10"/><rect x="24" y="106" width="20" height="38" rx="9" fill="${COR.coral}"/><rect x="156" y="106" width="20" height="38" rx="9" fill="${COR.coral}"/><path d="M166 144c0 22-20 26-38 22" fill="none"/><circle cx="126" cy="165" r="6" fill="${COR.coral}"/>`,
    espia: `<path d="M50 104h54v4c0 8-54 8-54 0zM100 104h50v4c0 8-50 8-50 0z" fill="none" stroke="none"/><g transform="translate(150 126) rotate(8)"><rect width="28" height="46" rx="6" fill="${COR.escuro}"/><rect x="4" y="5" width="20" height="32" rx="2" fill="${W}"/><path d="M8 20l4 4 6-8M13 24l6-8" fill="none" stroke="${COR.azul}"/></g>`,
    susto: `<path d="M158 84c6 8 8 11 8 14a8 8 0 0 1-16 0c0-3 2-6 8-14zM34 78c5 6 6 9 6 11a6 6 0 0 1-12 0c0-2 1-5 6-11z" fill="${COR.ceu}"/>`
  }[jeito] || "";

  return `<svg class="pacote ${classe}" viewBox="0 0 200 216" aria-hidden="true">
<defs><clipPath id="${id}c"><rect x="42" y="86" width="116" height="96" rx="14"/></clipPath>
<pattern id="${id}p" width="26" height="26" patternUnits="userSpaceOnUse">${est}</pattern></defs>
<ellipse cx="100" cy="206" rx="58" ry="7" fill="${K}" opacity=".14"/>
<g class="pulo" stroke="${K}" stroke-width="3.500" stroke-linejoin="round" stroke-linecap="round">
<path d="M80 180v20h-8M120 180v20h8" fill="none" stroke-width="5"/>
<path d="M44 132c-14 2-20 10-24 20M156 132c14 2 18 8 20 16" fill="none" stroke-width="5"/>
<g class="corpo"><rect x="42" y="86" width="116" height="96" rx="14" fill="${papel}"/>
<g clip-path="url(#${id}c)" stroke="none">${fase >= 2 ? `<rect x="42" y="86" width="116" height="96" fill="url(#${id}p)" opacity=".3"/>` : ""}<rect x="146" y="86" width="14" height="96" fill="${K}" opacity=".13"/>
${fase < 1 ? `<rect x="90" y="150" width="20" height="40" fill="${COR.papel}" opacity=".7"/>` : ""}${fase >= 4 && !["cultura", "coracao"].includes(jeito) ? `<rect x="42" y="162" width="116" height="11" fill="${fita}"/>` : ""}</g>
<rect x="42" y="86" width="116" height="96" rx="14" fill="none"/>
<g class="rosto">${olho(77)}${olho(123)}<ellipse cx="60" cy="142" rx="7" ry="4.500" fill="${COR.rosa}" stroke="none" opacity=".85"/><ellipse cx="140" cy="142" rx="7" ry="4.500" fill="${COR.rosa}" stroke="none" opacity=".85"/>${bocas[boca]}</g></g>
${fase < 3 ? `<path d="M44 92L22 70l34-9 16 25z" fill="${COR.kraft}"/><path d="M156 92l22-22-34-9-16 25z" fill="${COR.kraft}"/>` : ""}
${fase >= 3 ? `<g class="tampa"><rect x="34" y="66" width="132" height="29" rx="9" fill="${papel}"/><rect x="37" y="85" width="126" height="8" rx="4" fill="${K}" opacity=".13" stroke="none"/>${fase >= 4 ? `<rect x="90" y="66" width="20" height="29" fill="${fita}"/>` : ""}
${fase >= 5 && !semLaco ? `<g class="laco"><path d="M100 64C86 28 48 34 54 52c3 10 24 13 46 12z" fill="${fita}"/><path d="M100 64c14-36 52-30 46-12-3 10-24 13-46 12z" fill="${fita}"/><path d="M74 49c8 1 15 5 21 11M126 49c-8 1-15 5-21 11" fill="none" stroke-width="3"/><rect x="90" y="53" width="20" height="17" rx="6" fill="${fita}"/></g>` : ""}
${fase >= 6 && !jeito ? `<g class="etiqueta"><path d="M108 70c16 4 24 2 34 10" fill="none" stroke-width="2.500"/><g transform="translate(140 78) rotate(16)"><path d="M0 6L8 0h30v22H8L0 16z" fill="${W}"/><circle cx="8" cy="11" r="2.500" fill="${K}" stroke="none"/></g></g>` : ""}</g>` : ""}
${roupa}</g></svg>`;
}
