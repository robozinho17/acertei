/* Cabe Mais Um | medir
   Conta só no endereço de verdade, no mesmo contador do site (GoatCounter, sem cookie). Teste e prévia ficam de fora.
   Aqui não entra pixel: Lead é só clique na loja. MEDIDO no console mostra o que foi contado nesta visita. */
const Medir = (() => {
  const noAr = location.protocol === "https:" && location.hostname === "acertei.peneiragrupos.com.br";
  let fila = []; const medido = window.MEDIDO = [];
  function manda(ev) { try { window.goatcounter.count({ path: ev, title: ev, event: true }); } catch { /* segue o jogo */ } }
  if (noAr) {
    window.goatcounter = { path: location.pathname };
    const s = document.createElement("script"); s.async = true; s.src = "https://gc.zgo.at/count.js"; s.dataset.goatcounter = "https://acertei.goatcounter.com/count";
    s.onload = () => { const f = fila; fila = null; f.forEach(manda); }; document.head.append(s);
  }
  return (nome) => { const ev = "jogo/" + nome; medido.push(ev); if (!noAr) return; if (fila) fila.push(ev); else manda(ev); };
})();
