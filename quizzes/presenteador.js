QUIZZES.push({
  slug: "presenteador",
  titulo: "Que tipo de pessoa você é dando presente?",
  chamada: "Tem gente que vai se sentir exposta.",
  fundo: "#FFB9CE",
  capa: { jeito: "susto", boca: "o", cor: "amarelo" },
  fala: "Prometo não julgar. Muito.",
  grupo: "Aniversário da vez",
  quem: "Na hora de dar presente, você é",
  eusou: "Dando presente, eu sou",
  convite: "Descobri meu tipo dando presente: “{titulo}”. E o seu?",
  depois: "presente",   // no fim, puxa pro quiz de presente (usa o "conserto" de cada resultado)

  resultados: {
  planejo: { titulo: "Comprei em Outubro", par: "mao", rival: "caminho", cor: "ceu", jeito: "cultura", olhos: "aberto", boca: "sorriso",
    texto: "Você anota o que a pessoa comentou em março e aparece com o presente certo em dezembro. Assusta um pouco. Continue.",
    conserto: "Seu único risco é escolher cedo demais e achar outro melhor depois." },
  caminho: { titulo: "Comprei no Caminho", par: "pix", rival: "planejo", cor: "amarelo", jeito: "susto", olhos: "aberto", boca: "o",
    texto: "O papel de presente é da loja, a etiqueta de preço ainda estava lá e o Uber esperava na porta. Mas chegou, não chegou?",
    conserto: "Um minuto aqui resolve o que a farmácia não resolveu." },
  pramim: { titulo: "Na Verdade Eu Queria Pra Mim", par: "planejo", rival: "pix", cor: "rosa", jeito: "estilo", olhos: "aberto", boca: "sorriso",
    texto: "Você só dá presente bom, porque escolhe o que queria ganhar. Na entrega, bate até uma saudade.",
    conserto: "Desta vez, responde pensando na outra pessoa. Eu fico de olho." },
  pix: { titulo: "Pix com Emoji", par: "caminho", rival: "mao", cor: "menta", jeito: "pix", olhos: "aberto", boca: "sorriso",
    texto: "“Compra o que você quiser” é uma forma de amor. Prática, instantânea e sem laço.",
    conserto: "Dá pra manter a praticidade e ainda ganhar um abraço." },
  mao: { titulo: "Eu Que Fiz", par: "planejo", rival: "pix", cor: "coral", jeito: "coracao", olhos: "riso", boca: "sorriso",
    texto: "Carta, foto, colagem, piada interna. A pessoa chora, você chora e o presente nem precisava de caixa.",
    conserto: "Junta sua cartinha com um presente certeiro e ninguém se recupera." }
},

  perguntas: [
  { id: "t1", tipo: "cena", fundo: "#FFB9CE", q: "Faltam sete dias pro aniversário. Você…", op: [
    { t: "Embrulhou faz um mês",              d: "calendario", p: { planejo: 3 }, fala: "Exibição? Um pouquinho." },
    { t: "Ainda tem seis dias livres",        d: "relogio",    p: { caminho: 3 }, fala: "Ótima matemática." },
    { t: "Abriu 14 abas e quer tudo",         d: "laptop",     p: { pramim: 3 },  fala: "Tudo pra outra pessoa, claro." },
    { t: "Está recortando foto antiga",       d: "tesoura",    p: { mao: 3 },     fala: "Já vi que vai ter choro." } ] },
  { id: "t2", tipo: "mesa", fundo: "#FFD66B", q: "Mostra aí como você embrulhou", op: [
    { t: "Sacola da loja, com nota",          d: "sacola",   p: { caminho: 3 }, fala: "Com nota é mais fácil trocar." },
    { t: "Papel, fita, cantinho dobrado",     d: "presente", p: { planejo: 3 }, fala: "Colega de profissão!" },
    { t: "O comprovante é o embrulho",        d: "celular",  p: { pix: 3 },     fala: "Pelo menos chegou na hora." },
    { t: "Caixa com piada interna",           d: "caixacor", p: { mao: 3 },     fala: "Vou chorar e nem é pra mim." } ] },
  { id: "t3", tipo: "chat", fundo: "#A9E2CB", q: "A pessoa abriu. Você já solta:", op: [
    { t: "Se não gostar, dá pra trocar",      h: "20:04", p: { planejo: 1, caminho: 2 }, fala: "Confiança é tudo." },
    { t: "Se não quiser, eu fico",            h: "20:04", p: { pramim: 3 },              fala: "Eu sabia!" },
    { t: "Aí você compra o que quiser!",      h: "20:05", p: { pix: 3 },                 fala: "Liberdade também é presente." },
    { t: "Fui eu que fiz, tá?",               h: "20:05", p: { mao: 3 },                 fala: "Dá pra ver. No bom sentido." } ] },
  { id: "t4", tipo: "balao", fundo: "#CDBEFA", q: "Amigo secreto no trabalho. Qual é o plano?", op: [
    { t: "Investigar o Instagram inteiro",    p: { planejo: 3 }, fala: "Cuidado pra não curtir foto de 2019." },
    { t: "Passar na farmácia no dia",         p: { caminho: 3 }, fala: "Kit de sabonete, meu velho conhecido." },
    { t: "Perguntar o que a pessoa quer",     p: { pix: 3 },     fala: "Secreto até ali." },
    { t: "Dar algo tão bom que dá pena",      p: { pramim: 3 },  fala: "Pena de entregar, no caso." } ] },
  { id: "t5", tipo: "chat", fundo: "#A8D8F8", q: "Qual frase dói mais em você?", op: [
    { t: "Nossa, você não precisava ter gastado", h: "21:10", p: { pix: 2, mao: 1 },     fala: "Precisava sim." },
    { t: "Prazo de entrega: 12 dias úteis",       h: "21:11", p: { caminho: 3 },         fala: "Chega pro ano que vem." },
    { t: "Adorei! Vou dar pra minha irmã",        h: "21:12", p: { pramim: 3, mao: 1 },  fala: "Isso devia ser crime." },
    { t: "Ah, eu já tenho um desses",             h: "21:13", p: { planejo: 3 },         fala: "Depois de tanta pesquisa…" } ] }
]
});
