QUIZZES.push({
  slug: "grupo-da-familia",
  titulo: "Quem é você no grupo da família?",
  chamada: "Cinco perguntas e ninguém silencia mais ninguém.",
  fundo: "#A9E2CB",
  capa: { jeito: "audio", boca: "aberto", cor: "azul" },
  fala: "Fulano está digitando…",
  grupo: "Família Unida",
  quem: "No grupo da família, você é",
  eusou: "No grupo da família, eu sou",
  convite: "No grupo da família eu sou “{titulo}”. Quem é você?",

  resultados: {
    flor: { titulo: "Bom Dia com Flor", cor: "rosa", jeito: "flor", olhos: "riso", boca: "sorriso", par: "noticia", rival: "visu",
      texto: "São 6h03 e você já abençoou quarenta pessoas. Ninguém responde, mas no dia em que falha todo mundo pergunta se aconteceu alguma coisa." },
    visu: { titulo: "Visualizou e Sumiu", cor: "ceu", jeito: "espia", olhos: "aberto", boca: "reto", par: "figu", rival: "audio",
      texto: "Você sabe de tudo que acontece no grupo. Já o grupo pensou em mandar alguém aí pra ver se está tudo bem." },
    audio: { titulo: "Áudio de Quatro Minutos", cor: "amarelo", jeito: "audio", olhos: "aberto", boca: "aberto", par: "flor", rival: "visu",
      texto: "Começa com “vou ser breve”. Tem cachorro ao fundo, pausa pra respirar, e a informação importante chega aos 3min47." },
    noticia: { titulo: "Encaminhada com Frequência", cor: "lilas", jeito: "cultura", olhos: "aberto", boca: "o", par: "flor", rival: "figu",
      texto: "Você avisou todo mundo do golpe novo, que é de 2014. Com carinho, com urgência e com três pontos de exclamação." },
    figu: { titulo: "Só Fala por Figurinha", cor: "coral", jeito: "humor", olhos: "riso", boca: "aberto", par: "visu", rival: "noticia",
      texto: "Você não digita desde março. E, mesmo assim, ninguém se expressa melhor nesse grupo." }
  },

  perguntas: [
    { tipo: "cena", fundo: "#FFD66B", q: "Seis da manhã. O que você mandou no grupo?", op: [
      { t: "Bom dia com flor e passarinho", d: "vaso",      p: { flor: 3 },    fala: "Bom dia! Igualmente!" },
      { t: "Nada. Só li tudo",              d: "celular",   p: { visu: 3 },    fala: "Eu vi que você viu." },
      { t: "Um áudio. Um só. Enorme",       d: "microfone", p: { audio: 3 },   fala: "Ouvi em velocidade 2x." },
      { t: "Um link muito suspeito",        d: "laptop",    p: { noticia: 3 }, fala: "Não vou clicar, obrigado." } ] },
    { tipo: "chat", fundo: "#A8D8F8", q: "“Domingo tem almoço aqui, tá?” Você responde:", op: [
      { t: "Que Deus abençoe esse almoço",            h: "11:20", p: { flor: 3 },  fala: "Amém. E que tenha farofa." },
      { t: "(visto às 11:21)",                        h: "11:21", p: { visu: 3 },  fala: "E apareceu no domingo sem avisar." },
      { t: "Peraí que eu explico por áudio",          h: "11:22", p: { audio: 3 }, fala: "Lá vem." },
      { t: "[figurinha do cachorro de babador]",      h: "11:22", p: { figu: 3 },  fala: "Confirmado, então." } ] },
    { tipo: "balao", fundo: "#FFB9CE", q: "Começou uma briga no grupo. Sua jogada?", op: [
      { t: "Paz, gente. Família é tudo",       p: { flor: 3 },    fala: "Funcionou por seis minutos." },
      { t: "Pego a pipoca e só leio",          p: { visu: 3 },    fala: "Guarda um pouco pra mim." },
      { t: "Mando a figurinha exata",          p: { figu: 3 },    fala: "Acabou a discussão. Você venceu." },
      { t: "Acho um vídeo que prova tudo",     p: { noticia: 3 }, fala: "O vídeo é de outra coisa, mas valeu." } ] },
    { tipo: "mesa", fundo: "#CDBEFA", q: "O que está lotando a memória do seu celular?", op: [
      { t: "340 fotos de flor",        d: "camera",   p: { flor: 2, noticia: 1 }, fala: "Todas com frase. Todas." },
      { t: "Figurinhas",               d: "caixacor", p: { figu: 3 },             fala: "Uma pra cada emoção humana." },
      { t: "Áudio que ninguém ouviu",  d: "fone",     p: { audio: 3 },            fala: "Um dia vira podcast." },
      { t: "Vídeo urgente de 2014",    d: "projetor", p: { noticia: 3 },          fala: "URGENTE! Só que faz tempo." } ] },
    { tipo: "escuro", fundo: "#1C1A33", q: "Criaram outro grupo sem você. Por quê?", dica: "Alguém apagou as provas. Procura aí", op: [
      { t: "Cansaram das notícias",        d: "livro",     p: { noticia: 3 }, fala: "Compartilhe antes que apaguem!" },
      { t: "Esqueceram que eu existia",    d: "relogio",   p: { visu: 3 },    fala: "A última mensagem sua é de 2021." },
      { t: "Sobrou áudio",                 d: "microfone", p: { audio: 3 },   fala: "Faltou ouvido." },
      { t: "Fui eu que criei",             d: "festa",     p: { figu: 3 },    fala: "Só figurinha. Que lugar lindo." } ] }
  ]
});
