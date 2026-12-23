/* acertei. | conteúdo
   Todo texto de pergunta, perfil e bilhete mora aqui. O app.js só sabe tocar o jogo.
   Palavras trocadas na hora:
   {nome} sua mãe / Marta      {Nome} com maiúscula     {denome} da sua mãe / de Marta
   {ela}  ela / ele            {dela} dela / dele       {voc}    Mãe / Marta (abre o bilhete)
   */

const CONFIG = {
  marca: "acertei.",
  endereco: "https://acertei.peneiragrupos.com.br/", // endereço final do site, com https://. A medição e o pixel só ligam nesse endereço
  // Lojas, na ordem em que aparecem. Links de cada produto: js/links.js
  tagAmazon: "peneiraofer0a-20",   // marca de afiliado. Entra sozinha em todo link da Amazon
  soComComissao: true,   // true = esconde loja que ainda não tem link de afiliado naquele produto
  pixelMeta: "2164419164443796",   // pixel do acertei.
  goatcounter: "acertei"           // nome da conta no GoatCounter
};

/* ---------- Pra quem ---------- */
const PESSOAS = {
  mae:      { rot: "Mãe",       nome: "sua mãe",       g: "f", voc: "Mãe",    fala: "Mãe finge que gosta de tudo. Vamos caprichar.", cara: { jeito: "flor", cor: "rosa", boca: "sorriso", olhos: "aberto" } },
  pai:      { rot: "Pai",       nome: "seu pai",       g: "m", voc: "Pai",    fala: "O famoso “não precisa de nada”.", cara: { jeito: "chef", cor: "azul", boca: "sorriso", olhos: "aberto" } },
  namorada: { rot: "Namorada",  nome: "sua namorada",  g: "f", voc: "Amor",   fala: "Sem pressão. Mentira, tem um pouco.", cara: { jeito: "coracao", cor: "coral", boca: "sorriso", olhos: "aberto" } },
  namorado: { rot: "Namorado",  nome: "seu namorado",  g: "m", voc: "Amor",   fala: "Sem pressão. Mentira, tem um pouco.", cara: { jeito: "coracao", cor: "menta", boca: "sorriso", olhos: "riso" } },
  esposa:   { rot: "Esposa",    nome: "sua esposa",    g: "f", voc: "Amor",   fala: "Eletrodoméstico, só se foi pedido por escrito.", cara: { jeito: "explorador", cor: "lilas", boca: "aberto", olhos: "aberto" } },
  marido:   { rot: "Marido",    nome: "seu marido",    g: "m", voc: "Amor",   fala: "Hoje não vai ser meia.", cara: { jeito: "aconchego", cor: "caramelo", boca: "sorriso", olhos: "sono" } },
  amiga:    { rot: "Amiga",     nome: "sua amiga",     g: "f", voc: "Amiga",  fala: "Essa sabe coisas demais sobre você.", cara: { jeito: "humor", cor: "amarelo", boca: "aberto", olhos: "riso" } },
  amigo:    { rot: "Amigo",     nome: "seu amigo",     g: "m", voc: "Amigo",  fala: "Esse sabe coisas demais sobre você.", cara: { jeito: "audio", cor: "ceu", boca: "sorriso", olhos: "aberto" } },
  irma:     { rot: "Irmã",      nome: "sua irmã",      g: "f", voc: "Mana",   fala: "Depois de tudo que vocês brigaram, olha você aqui.", cara: { jeito: "estilo", cor: "rosa", boca: "sorriso", olhos: "aberto" } },
  irmao:    { rot: "Irmão",     nome: "seu irmão",     g: "m", voc: "Mano",   fala: "Depois de tudo que vocês brigaram, olha você aqui.", cara: { jeito: "susto", cor: "menta", boca: "o", olhos: "aberto" } },
  sogra:    { rot: "Sogra",     nome: "sua sogra",     g: "f", voc: "Sogra",  fala: "Missão diplomática. Respira.", cara: { jeito: "estilo", cor: "lilas", boca: "reto", olhos: "aberto" } },
  sogro:    { rot: "Sogro",     nome: "seu sogro",     g: "m", voc: "Sogro",  fala: "Missão diplomática. Respira.", cara: { jeito: "cafe", cor: "caramelo", boca: "reto", olhos: "aberto" } },
  avo:      { rot: "Avó",       nome: "sua avó",       g: "f", voc: "Vó",     fala: "Aposto que volta com bolo.", cara: { jeito: "cultura", cor: "ceu", boca: "sorriso", olhos: "aberto" } },
  avoo:     { rot: "Avô",       nome: "seu avô",       g: "m", voc: "Vô",     fala: "Vai render história boa.", cara: { jeito: "pratico", cor: "azul", boca: "sorriso", olhos: "riso" } },
  colega:   { rot: "Colega",    nome: "essa pessoa",   g: "n", voc: "Oi",     fala: "Amigo secreto? Eu te entendo.", cara: { jeito: "pix", cor: "amarelo", boca: "sorriso", olhos: "aberto" } }
};

/* ---------- Os nove perfis ----------
   Os títulos não têm gênero de propósito: servem pra qualquer pessoa.                    */
const PERFIS = {
  cuida: {
    titulo: "Já Já Eu Sento", cor: "lima", olhos: "aberto", boca: "sorriso",
    outro: "{Nome} disse “já já eu sento” faz umas três horas. De lá pra cá resolveu tudo, cuidou de todo mundo e ainda perguntou se você comeu.",
    eu: "Você disse “já já eu sento” faz umas três horas. De lá pra cá resolveu tudo, cuidou de todo mundo e ainda perguntou quem não comeu.",
    bilhetes: ["{voc}, você faz tanto por todo mundo que eu quis fazer isso por você.", "{voc}, esse presente tem uma regra: precisa sentar pra usar.", "{voc}, agora senta. É sério."]
  },
  aconchego: {
    titulo: "Patrimônio do Sofá", cor: "lilas", olhos: "sono", boca: "sorriso",
    outro: "{Nome} não cancela o rolê por preguiça. Cancela por convicção. Manta, silêncio e luz baixa: está tudo resolvido.",
    eu: "Você não cancela o rolê por preguiça. Cancela por convicção. Manta, silêncio e luz baixa: está tudo resolvido.",
    bilhetes: ["{voc}, pra você descansar do jeito que gosta: sem hora pra levantar.", "{voc}, com isso você ganha mais um motivo pra não sair de casa. De nada.", "{voc}, descansa. Você merece."]
  },
  chef: {
    titulo: "Fica Pra Jantar", cor: "coral", olhos: "aberto", boca: "sorriso",
    outro: "Ninguém sai com fome da casa {denome}. Nem sem um potinho pra levar. E é melhor devolver o pote.",
    eu: "Ninguém sai com fome da sua casa. Nem sem um potinho pra levar. E é melhor devolverem o pote.",
    bilhetes: ["{voc}, sua comida tem gosto de volta sempre. Esse aqui é pra sua cozinha.", "{voc}, é um presente totalmente desinteressado. Que horas sai o almoço?", "{voc}, pra sua mesa, que sempre tem lugar pra mais alguém."]
  },
  pratico: {
    titulo: "Deixa Que Eu Resolvo", cor: "azul", olhos: "aberto", boca: "sorriso",
    outro: "Rangeu, pingou ou travou? Chama {nome}. Tem ferramenta pra tudo e um orgulho silencioso de cada conserto.",
    eu: "Rangeu, pingou ou travou? Chamam você. Tem ferramenta pra tudo e um orgulho silencioso de cada conserto.",
    bilhetes: ["{voc}, você vive facilitando a vida de todo mundo. Esse é pra facilitar a sua.", "{voc}, antes que você pergunte: guardei a nota. E não, não precisa consertar.", "{voc}, é útil e tem carinho. Lembrei de você na hora."]
  },
  cafe: {
    titulo: "Só Depois do Café", cor: "caramelo", olhos: "sono", boca: "reto",
    outro: "Antes da primeira xícara, {nome} ainda não chegou. Depois dela, a conversa rende a tarde inteira.",
    eu: "Antes da primeira xícara, você ainda não chegou. Depois dela, a conversa rende a tarde inteira.",
    bilhetes: ["{voc}, que toda manhã sua comece com calma e um café bom.", "{voc}, favor usar antes de falar com qualquer ser humano.", "{voc}, guarda uma xícara pra mim."]
  },
  estilo: {
    titulo: "Bom Gosto Crônico", cor: "rosa", olhos: "aberto", boca: "sorriso",
    outro: "{Nome} repara no tecido, no cheiro e na embalagem. Se for bonito mesmo, guarda até a caixa.",
    eu: "Você repara no tecido, no cheiro e na embalagem. Se for bonito mesmo, guarda até a caixa.",
    bilhetes: ["{voc}, escolhi pensando em cada detalhe, porque sei que você repara em todos.", "{voc}, pode guardar a caixa. Eu sabia que você ia guardar a caixa.", "{voc}, bonito assim, só podia ser seu."]
  },
  explorador: {
    titulo: "Mala Sempre Pronta", cor: "menta", olhos: "aberto", boca: "aberto",
    outro: "{Nome} ainda nem desfez a última mala e já tem outra aba aberta com passagem.",
    eu: "Você ainda nem desfez a última mala e já tem outra aba aberta com passagem.",
    bilhetes: ["{voc}, que esse vá junto em muita viagem boa. E que você sempre volte com história.", "{voc}, leva na próxima viagem. Melhor: me leva na próxima viagem.", "{voc}, boa viagem. Qualquer uma."]
  },
  humor: {
    titulo: "Risada Que Se Ouve da Rua", cor: "amarelo", olhos: "riso", boca: "aberto",
    outro: "Dá pra saber que {nome} chegou antes de ver. O rolê só começa quando essa risada passa pela porta.",
    eu: "Dá pra saber que você chegou antes de ver. O rolê só começa quando essa risada passa pela porta.",
    bilhetes: ["{voc}, a vida fica mais leve com você por perto. Esse é pra render mais risada.", "{voc}, se você não rir, devolve que eu uso.", "{voc}, nunca perde essa risada."]
  },
  cultura: {
    titulo: "Só Mais Um Capítulo", cor: "ceu", olhos: "aberto", boca: "sorriso",
    outro: "{Nome} jurou que ia dormir às onze. Eram três da manhã e faltavam só vinte páginas.",
    eu: "Você jurou que ia dormir às onze. Eram três da manhã e faltavam só vinte páginas.",
    bilhetes: ["{voc}, pra muitas noites dessas em que você perde a hora e não se arrepende.", "{voc}, aproveita. E sem spoiler.", "{voc}, só mais um capítulo. Prometo."]
  }
};

/* ---------- As cinco cenas ----------
   Cada pergunta tem um jeito próprio de responder (tipo):
   cena  quadros ilustrados     escuro  a tela apaga e a pessoa ilumina com o dedo
   chat  mensagens de grupo     mesa    objetos soltos, espalhados     postal  cartões-postais
   t = a resposta, curta e concreta   quem = que tipo de pessoa é essa, pra decidir rápido
   d = desenho   s = desenho da pista, quando a resposta não tem desenho   p = pontos por perfil
   fala = o que o pacote comenta   prova = vira "as provas" e o "por que esse" do presente
   Regra: pensar em gente de verdade (mãe, pai, avó, colega). Se alguém comum não se acha em nenhuma, falta opção. */
const CENAS = [
  {
    id: "domingo", tipo: "cena", fundo: "#FFD66B",
    outro: "Domingo, dez da manhã. Cadê {nome}?", eu: "Domingo, dez da manhã. Cadê você?",
    op: [
      { t: "Dormindo ainda",     quem: "Domingo é pra isso",         d: "cama",       p: { aconchego: 3 },             fala: "Respeito muito.", prova: "Domingo às dez: dormindo ainda." },
      { t: "Arrumando a casa",   quem: "Só senta no final",    d: "vassoura",   p: { cuida: 3 },                 fala: "E ai de quem pisar no molhado.", prova: "Domingo às dez: arrumando a casa." },
      { t: "Fazendo o almoço",   quem: "Gosta de mesa cheia",        d: "panela",     p: { chef: 3, humor: 1 },        fala: "Já senti o cheiro daqui.", prova: "Domingo às dez: já fazendo o almoço." },
      { t: "Vendo TV",           quem: "Série, filme ou jogo",       d: "tv",         p: { cultura: 3, aconchego: 2 }, fala: "E o controle é de quem? Exato.", prova: "Domingo às dez: já na frente da TV." },
      { t: "Já na rua",          quem: "Não para em casa",           d: "tenis",      p: { explorador: 3 },            fala: "Cansei só de imaginar.", prova: "Domingo às dez: na rua faz tempo." },
      { t: "Consertando algo",   quem: "Dá jeito em tudo", d: "ferramenta", p: { pratico: 3 },               fala: "E ficou melhor do que era, né?", prova: "Domingo às dez: consertando alguma coisa." }
    ]
  },
  {
    id: "luz", tipo: "escuro", fundo: "#1C1A33",
    outro: "Ih, acabou a luz. O que {nome} faz?", eu: "Ih, acabou a luz. O que você faz?",
    dica: "Passa o dedo pra iluminar. Toca pra escolher.",
    op: [
      { t: "Pega a lanterna",       quem: "É quem sempre resolve",      d: "lanterna", p: { pratico: 3, explorador: 1 }, fala: "Voltou! Toda casa precisa de alguém assim.", prova: "Acabou a luz: já tinha lanterna na mão." },
      { t: "Vai ver os outros",     quem: "“Tá tudo bem aí?”",          d: "lar",      p: { cuida: 3 },                  fala: "Voltou! E tá todo mundo inteiro.", prova: "Acabou a luz: foi ver se todo mundo estava bem." },
      { t: "Acende uma vela",       quem: "Gosta de tudo bonito",       d: "vela",     p: { estilo: 3, aconchego: 1 },   fala: "Voltou! E ficou um cheirinho bom.", prova: "Acabou a luz: acendeu uma vela e achou lindo." },
      { t: "Vai dormir",            quem: "Era só a desculpa",          d: "lua",      p: { aconchego: 3 },              fala: "Voltou! Mas shhh, já dormiu.", prova: "Acabou a luz: foi dormir sem reclamar." },
      { t: "Inventa um jogo",       quem: "Anima qualquer lugar",       d: "cartas",   p: { humor: 3, chef: 1 },         fala: "Voltou! Mas ninguém quer parar o jogo.", prova: "Acabou a luz: virou campeonato de baralho." },
      { t: "Fica no celular",       quem: "Até acabar a bateria",       d: "celular",  p: { cultura: 3 },                fala: "Voltou! Com 2% de bateria.", prova: "Acabou a luz: ficou no celular até acabar a bateria." }
    ]
  },
  {
    id: "grupo", tipo: "chat", fundo: "#A9E2CB",
    outro: "Qual mensagem é a cara {denome}?", eu: "Qual mensagem é a sua cara?",
    op: [
      { t: "Me avisa quando chegar, tá?",    quem: "Se preocupa com todo mundo",   h: "19:40", s: "celular",   p: { cuida: 3 },                       fala: "E só dorme depois do “cheguei”.", prova: "No grupo: “Me avisa quando chegar, tá?”" },
      { t: "Fiz bolo! Quem vem?",            quem: "Demonstra amor com comida",    h: "15:02", s: "bolo",      p: { chef: 3, cafe: 1 },               fala: "Tô a caminho.", prova: "No grupo: “Fiz bolo! Quem vem?”" },
      { t: "Agora não dá, tô no trabalho",   quem: "Vive na correria",             h: "10:18", s: "laptop",    p: { pratico: 2, cuida: 2, cafe: 1 },  fala: "E a reunião podia ser um e-mail.", prova: "No grupo: “Agora não dá, tô no trabalho”" },
      { t: "kkkkkkkk olha esse vídeo",       quem: "Manda besteira o dia todo",    h: "23:47", s: "microfone", p: { humor: 3 },                       fala: "É o quinto de hoje.", prova: "No grupo: “kkkkkk olha esse vídeo”" },
      { t: "Só falo depois do café",         quem: "Acorda aos poucos",            h: "07:31", s: "xicara",    p: { cafe: 3 },                        fala: "Prudente. Eu também esperaria.", prova: "No grupo: “Só falo depois do café”" },
      { t: "Vejam essa série HOJE",          quem: "Sempre tem uma dica boa",      h: "00:31", s: "tv",        p: { cultura: 3 },                     fala: "E amanhã vai cobrar.", prova: "No grupo: “Vejam essa série HOJE”" }
    ]
  },
  {
    id: "bolsa", tipo: "mesa", fundo: "#FFB9CE",
    outro: "Sem o que {nome} não sai de casa?", eu: "Sem o que você não sai de casa?",
    op: [
      { t: "Perfume",             quem: "Gosta de se arrumar",       d: "perfume", p: { estilo: 3 },               fala: "O perfume chega antes.", prova: "Não sai de casa sem perfume." },
      { t: "Um café",             quem: "Só funciona com ele", d: "caneca",  p: { cafe: 3 },                 fala: "Sem ele, nem bom dia.", prova: "Não sai de casa sem um café." },
      { t: "Um lanchinho",        quem: "Vai que dá fome",           d: "marmita", p: { chef: 3 },                 fala: "Melhor companhia de viagem.", prova: "Não sai de casa sem um lanchinho." },
      { t: "Um casaco",           quem: "Sente frio em todo lugar",  d: "casaco",  p: { aconchego: 2, cultura: 1 }, fala: "E ainda leva um pra você.", prova: "Não sai de casa sem um casaco." },
      { t: "Remédio",             quem: "Tem pra qualquer dor",    d: "maleta",  p: { pratico: 3, cuida: 2 },    fala: "Band-aid, dipirona, agulha e linha.", prova: "Não sai de casa sem um remédio, vai que alguém precisa." },
      { t: "Garrafa de água",     quem: "Vive em movimento",         d: "garrafa", p: { explorador: 3 },           fala: "Dois litros por dia, religiosamente.", prova: "Não sai de casa sem a garrafa de água." }
    ]
  },
  {
    id: "folga", tipo: "postal", fundo: "#A8D8F8",
    outro: "{Nome} ganhou um dia de folga. O que faz?", eu: "Você ganhou um dia de folga. O que faz?",
    op: [
      { t: "Arruma o que fazer",  quem: "Não sabe ficar à toa",   d: "lista",         p: { cuida: 3, pratico: 1 },   fala: "Folga? Nunca nem vi.", prova: "Dia de folga: arrumou o que fazer." },
      { t: "Não faz nada",        quem: "E faz muito bem feito",      d: "poltrona",      p: { aconchego: 3, cultura: 2 }, fala: "É um talento.", prova: "Dia de folga: não fez nada, e fez bem feito." },
      { t: "Café e conversa",     quem: "Fala horas a fio",   d: "xicara",        p: { cafe: 3 },                fala: "Uma xícara vira três.", prova: "Dia de folga: café e conversa sem hora." },
      { t: "Bate perna em loja",  quem: "“É só uma olhadinha”",       d: "sacola",        p: { estilo: 3 },              fala: "Voltou com três sacolas.", prova: "Dia de folga: “só uma olhadinha” nas lojas." },
      { t: "Chama a turma",       quem: "Churrasco e risada",  d: "churrasqueira", p: { humor: 3, chef: 2 },      fala: "O vizinho que lute.", prova: "Dia de folga: juntou a turma toda." },
      { t: "Pega a estrada",      quem: "Qualquer passeio serve",     d: "estrada",       p: { explorador: 3 },          fala: "A playlist é por minha conta.", prova: "Dia de folga: pegou a estrada." }
    ]
  }
];

/* ---------- Só no quiz de presente pra outra pessoa: sobre vocês dois ----------
   PERTO  dois pacotes que a pessoa aproxima. Calibra: longe = aposta segura, perto = pode ousar
   SENTIR um cartão pra completar. Escolhe o presente e abre o bilhete
          t = frase no cartão   l = a frase quando vocês ainda não são próximos
          fim / fiml = o que entra no bilhete   r = pontos por reação do presente   p = pontos por perfil */
const PERTO = {
  id: "perto", tipo: "perto", fundo: "#A8E0DC", botao: "É bem isso",
  outro: "Qual é a distância entre vocês hoje?", dica: "Arrasta e vai aproximando",
  op: [
    { t: "Oi, tudo bem?",       s: "O assunto é quase sempre o tempo",     v: 1, fala: "Presente bom também aproxima." },
    { t: "Conversa boa",        s: "Dá pra rir junto, ainda não pra chorar", v: 2, fala: "Falta pouco pra virar amizade velha." },
    { t: "Perto de verdade",    s: "Pela voz já dá pra saber que tem algo errado", v: 3, fala: "Então dá pra ousar um pouco." },
    { t: "Grude",               s: "Um termina a frase do outro",          v: 4, fala: "Aí eu posso caprichar sem medo." }
  ]
};
const SENTIR = {
  id: "sentir", tipo: "sentir", fundo: "#CDBEFA",
  outro: "O que você quer que {nome} sinta?", cartao: "{voc}, quero que você sinta que…",
  op: [
    { v: "conhece",  t: "eu te conheço de verdade",        l: "eu prestei atenção em você",
      fim: "Eu te conheço de verdade, e gosto de tudo que conheço.", fiml: "Prestei atenção, viu?",
      r: { surpresa: 20, carinho: 5 }, p: {}, fala: "Então nada de presente genérico." },
    { v: "cuidado",  t: "tem alguém cuidando de você",     l: "você pode contar comigo",
      fim: "É pra você lembrar que tem alguém cuidando de você.", fiml: "E pode contar comigo.",
      r: { carinho: 20, util: 3 }, p: { aconchego: 5, cafe: 2 }, fala: "Um abraço em forma de caixa. Deixa comigo." },
    { v: "obrigado", t: "eu reparo em tudo que você faz",  l: "eu agradeço de verdade",
      fim: "É o meu jeito de dizer que eu reparo em tudo que você faz.", fiml: "É um obrigado de verdade.",
      r: { util: 20, carinho: 5 }, p: { pratico: 3, chef: 2 }, fala: "Tem coisa que a gente esquece de falar, né?" },
    { v: "riso",     t: "com você a vida tem mais graça",  l: "a gente ainda vai rir muito junto",
      fim: "E ainda temos muita risada pela frente.", fiml: "A gente ainda vai rir muito disso.",
      r: { riso: 24, surpresa: 3 }, p: { humor: 5 }, fala: "Vou caprichar na bobagem." },
    { v: "saudade",  t: "eu tô por perto, mesmo de longe", l: "eu quero te conhecer melhor",
      fim: "Mesmo de longe, eu tô por perto.", fiml: "Vamos marcar aquele café?",
      r: { carinho: 18, riso: 5 }, p: { cafe: 5, cultura: 3 }, fala: "Esse eu embrulho mais devagar." }
  ]
};
const BOLSO = {
  id: "bolso", tipo: "bolso", fundo: "#FFC79E", botao: "Fechar o pacote",
  outro: "Até onde vai o presente?",
  op: [
    { t: "Lembrancinha boa",        s: "até R$ 60",        v: 1, boca: "sorriso", olhos: "aberto" },
    { t: "Caprichei",               s: "até R$ 120",       v: 2, boca: "sorriso", olhos: "aberto" },
    { t: "Presentão",               s: "até R$ 250",       v: 3, boca: "aberto",  olhos: "aberto" },
    { t: "É uma data importante",   s: "até R$ 500",       v: 4, boca: "aberto",  olhos: "riso" },
    { t: "Perdi o juízo",           s: "mais de R$ 500",   v: 5, boca: "o",       olhos: "aberto" }
  ]
};

/* ---------- Quizzes avulsos ----------
   Cada arquivo da pasta quizzes/ se registra aqui e aparece sozinho na página. Como criar: COMO-CRIAR-QUIZ.md */
const QUIZZES = [];

/* ---------- Placar do desafio "você me conhece mesmo?" ---------- */
const PLACAR = [
  { t: "Vocês já se viram?", s: "Zero. Vale marcar um café e começar do começo." },
  { t: "Conhece de vista", s: "Um acerto já é um começo. Bem no começo." },
  { t: "Precisa prestar mais atenção", s: "Tem carinho aí, só falta escutar os áudios até o fim." },
  { t: "Conhece bem", s: "Passou de ano. Com uma recuperação aqui e ali." },
  { t: "Conhece demais", s: "Errou uma só pra não parecer que investiga." },
  { t: "Isso já é telepatia", s: "Cinco de cinco. Dá até um pouco de medo." }
];

/* O que o pacote responde quando alguém cutuca ele na abertura */
const CUTUCADAS = ["Ei! Ainda tô vazio.", "Faz cócega.", "Me diz pra quem é, vai.", "Meia eu não carrego.", "Se balançar, estraga a surpresa.", "Tá, você gosta mesmo de cutucar."];

/* ---------- Presentes ----------
   n nome | d desenho | p perfis (3 forte, 1 combina) | f faixa 1 a 5 | r reação que provoca
   b o que procurar nas lojas (o link certo de cada uma fica em links.js) | w por que combina
   intimo: não sugerir pra colega nem sogros | so: "f" ou "m" quando não serve pra todo mundo
   fm: 1 quando o produto muda se é pra ela ou pra ele (no links.js: { f: "", m: "" }) */
const PRESENTES = [
  { id: "pantufa", n: "Pantufa bem fofa", d: "pantufa", p: { cuida: 3, aconchego: 3 }, f: 1, r: ["carinho", "util"], b: "pantufa pelucia adulto", w: "Pé quente, compromisso cancelado. É o uniforme oficial de quem leva descanso a sério.", intimo: 1 },
  { id: "vela", n: "Vela aromática", d: "vela", p: { cuida: 2, aconchego: 3, estilo: 1 }, f: 1, r: ["carinho"], b: "vela aromatica soja pote vidro", w: "A casa fica com cheiro de hotel e ninguém precisa sair dela." },
  { id: "manta", n: "Manta de sofá peluda", d: "manta", p: { cuida: 3, aconchego: 3, cultura: 1 }, f: 2, r: ["carinho", "util"], b: "manta sherpa sofa casal", w: "Vai morar no sofá junto com {nome}. Prepare-se pra disputar um pedaço." },
  { id: "luminaria", n: "Luminária de mesa sem fio", d: "luminaria", p: { cuida: 1, aconchego: 3, cultura: 2 }, f: 2, r: ["util", "surpresa"], b: "luminaria de mesa recarregavel sem fio", w: "Luz baixa pra série, pra livro ou pra não fazer absolutamente nada." },
  { id: "difusor", n: "Difusor de aromas", d: "difusor", p: { cuida: 3, aconchego: 2, estilo: 3 }, f: 2, r: ["carinho", "surpresa"], b: "difusor aromas ultrassonico", w: "Quem entrar vai perguntar que cheiro bom é esse. Toda vez." },
  { id: "roupao", n: "Roupão felpudo", d: "roupao", p: { cuida: 3, aconchego: 3, estilo: 1 }, f: 3, r: ["carinho"], b: "roupao felpudo microfibra adulto", w: "Banho, roupão e café. Um domingo inteiro resolvido.", intimo: 1 },
  { id: "massageador", n: "Massageador de pescoço", d: "massageador", p: { cuida: 3, aconchego: 3, pratico: 1 }, f: 3, r: ["util", "surpresa"], b: "massageador pescoco ombros shiatsu", w: "Dez minutos disso e {nome} esquece até o nome do chefe." },
  { id: "projetor", n: "Mini projetor", d: "projetor", p: { aconchego: 3, cultura: 2, humor: 1 }, f: 4, r: ["surpresa"], b: "projetor magcubic hy300 pro", w: "A parede da sala vira cinema. A fila da pipoca é por conta de vocês." },
  { id: "robo", n: "Robô aspirador", d: "robo", p: { cuida: 3, aconchego: 3, pratico: 2 }, f: 5, r: ["util", "surpresa"], b: "robo aspirador xiaomi s40c", w: "O chão se limpa sozinho e {nome} fica no sofá. É o futuro prometido." },

  { id: "tempero", n: "Kit de temperos especiais", d: "tempero", p: { chef: 3 }, f: 1, r: ["carinho", "util"], b: "kit temperos especiais presente", w: "Pra quem prova, pensa dois segundos e diz: “falta alguma coisa”." },
  { id: "colher", n: "Colher com balança", d: "colher", p: { chef: 3, pratico: 1 }, f: 1, r: ["util", "surpresa"], b: "colher balanca digital cozinha", w: "Mede em gramas direto na colher. Parece mentira, por isso é um presente bom." },
  { id: "tabua", n: "Tábua de frios com facas", d: "tabua", p: { chef: 3, estilo: 1, humor: 1 }, f: 2, r: ["carinho", "surpresa"], b: "tabua de queijos bambu com facas", w: "A visita chega e já tem mesa posta. {Nome} vai adorar se exibir com ela." },
  { id: "avental", n: "Avental reforçado", d: "avental", p: { chef: 3, pratico: 1 }, f: 2, r: ["util", "riso"], b: "avental churrasco sarja couro", w: "Com ele a pessoa não cozinha mais: ela assina o prato." },
  { id: "ferro", n: "Panela de ferro", d: "panela", p: { chef: 3 }, f: 3, r: ["util", "carinho"], b: "panela ferro fundido tampa", w: "Dura uma vida inteira e melhora com o tempo, igual às receitas {denome}." },
  { id: "faca", n: "Faca de chef", d: "faca", p: { chef: 3, pratico: 1 }, f: 3, r: ["util", "surpresa"], b: "faca do chef 8 polegadas profissional", w: "Uma faca boa muda a cozinha. Cobra uma moeda em troca, só pela tradição." },
  { id: "churrasqueira", n: "Churrasqueira portátil", d: "churrasqueira", p: { chef: 3, humor: 2, explorador: 1 }, f: 3, r: ["surpresa", "riso"], b: "churrasqueira portatil de mesa carvao", w: "Cabe na varanda, no sítio e em qualquer desculpa pra juntar gente." },
  { id: "airfryer", n: "Air fryer", d: "airfryer", p: { cuida: 3, chef: 3, pratico: 2 }, f: 4, r: ["util"], b: "air fryer mondial 4 litros", w: "Batata crocante numa terça-feira qualquer. É disso que se trata a felicidade." },
  { id: "batedeira", n: "Batedeira planetária", d: "batedeira", p: { chef: 3 }, f: 5, r: ["surpresa", "carinho"], b: "batedeira planetaria electrolux 750w", w: "Vai ganhar lugar de honra na bancada. E você ganha bolo." },

  { id: "ima", n: "Pulseira ímã pra ferramentas", d: "ima", p: { pratico: 3 }, f: 1, r: ["util", "surpresa"], b: "pulseira magnetica parafusos ferramentas", w: "Parafuso e prego grudam no pulso. Acabou a cena de segurar tudo na boca." },
  { id: "headlamp", n: "Lanterna de cabeça", d: "lanterna", p: { pratico: 3, explorador: 2 }, f: 1, r: ["util", "riso"], b: "lanterna de cabeca recarregavel", w: "Mãos livres pra consertar o que ninguém pediu, agora também de noite." },
  { id: "alicate", n: "Alicate multifunção", d: "alicate", p: { pratico: 3, explorador: 2 }, f: 2, r: ["util", "surpresa"], b: "alicate multifuncao canivete com estojo", w: "Uma oficina inteira no bolso. Vai ser usado antes de o papel de presente ir pro lixo." },
  { id: "chaves", n: "Kit de chaves de precisão", d: "chaves", p: { pratico: 3 }, f: 1, r: ["util"], b: "kit chaves de precisao", w: "Óculos, controle, celular, relógio. Nada mais na casa fica com parafuso solto." },
  { id: "rastreador", n: "Rastreador de chaves", d: "rastreador", p: { pratico: 2, explorador: 3 }, f: 2, r: ["surpresa", "util"], b: "xiaomi smart tag", w: "Pra achar a chave, a mala ou a própria mochila. Bem mais elegante que ligar pra si." },
  { id: "powerbank", n: "Carregador portátil", d: "powerbank", p: { pratico: 2, explorador: 2, humor: 1 }, f: 2, r: ["util"], b: "power bank i2go 10000mah", w: "Quem tem um desses vira a pessoa mais querida de qualquer rolê." },
  { id: "trena", n: "Trena a laser", d: "trena", p: { pratico: 3 }, f: 3, r: ["surpresa", "util"], b: "trena a laser digital 40m", w: "Mede a sala em um segundo. {Nome} vai medir a casa inteira, só porque pode." },
  { id: "parafusadeira", n: "Parafusadeira sem fio", d: "ferramenta", p: { pratico: 3 }, f: 4, r: ["util", "carinho"], b: "bosch gsr 120-li", w: "Aquela prateleira prometida desde março finalmente vai pra parede." },
  { id: "pulso", n: "Relógio esportivo com GPS", d: "pulso", p: { pratico: 2, explorador: 3 }, f: 5, r: ["util", "surpresa"], b: "garmin forerunner 55", w: "Conta passo, trilha, sono e corrida. E dá assunto pra semana toda." },

  { id: "coador", n: "Coador de inox", d: "coador", p: { cuida: 1, cafe: 3 }, f: 1, r: ["util", "carinho"], b: "coador cafe inox reutilizavel", w: "Sem filtro de papel. Toda manhã começa com um presente seu." },
  { id: "espumador", n: "Espumador de leite", d: "espumador", p: { cafe: 3, chef: 1 }, f: 1, r: ["surpresa", "riso", "util"], b: "espumador de leite eletrico portatil", w: "Quinze segundos e o café de casa ganha bigode de cafeteria." },
  { id: "cha", n: "Caneca com infusor de chá", d: "infusor", p: { cuida: 3, cafe: 2, aconchego: 2, estilo: 1 }, f: 1, r: ["carinho", "surpresa"], b: "caneca porcelana com infusor e tampa cha", w: "Pra depois das seis, quando mais um café já seria irresponsabilidade." },
  { id: "prensa", n: "Prensa francesa", d: "prensa", p: { cafe: 3, estilo: 1 }, f: 2, r: ["carinho", "util"], b: "prensa francesa inox vidro", w: "Quatro minutos de espera que viram o melhor momento do dia." },
  { id: "caneca", n: "Copo térmico de café", d: "caneca", p: { cuida: 2, cafe: 3, pratico: 1, explorador: 1 }, f: 1, r: ["util"], b: "copo termico cafe visor temperatura", w: "O café continua quente mesmo depois daquela conversa de duas horas." },
  { id: "moedor", n: "Moedor de café manual", d: "moedor", p: { cafe: 3 }, f: 3, r: ["surpresa", "util"], b: "moedor cafe manual ceramica inox", w: "Moer na hora muda tudo. Aviso: a partir daqui {nome} vira especialista." },
  { id: "chaleira", n: "Chaleira de bico fino", d: "chaleira", p: { cafe: 3, estilo: 1 }, f: 4, r: ["surpresa", "carinho"], b: "chaleira eletrica pescoco de ganso", w: "Temperatura exata e um fio de água hipnotizante. É café com plateia." },
  { id: "cafeteira", n: "Cafeteira de espresso", d: "cafeteira", p: { cuida: 2, cafe: 3 }, f: 5, r: ["carinho", "surpresa"], b: "nespresso essenza mini", w: "A cafeteria preferida {denome} agora abre às seis e fica na cozinha." },

  { id: "creme", n: "Creme bom pras mãos", d: "creme", p: { cuida: 3, estilo: 3, aconchego: 1 }, f: 1, r: ["carinho"], b: "natura ekos castanha creme maos", w: "Pequeno, cheiroso e com cara de caro. Vai morar na bolsa." },
  { id: "vaso", n: "Vaso de cerâmica", d: "vaso", p: { estilo: 3, aconchego: 1 }, f: 2, r: ["surpresa", "carinho"], b: "vaso ceramica decorativo", w: "{Nome} vai mudar de lugar umas quatro vezes até achar o canto perfeito." },
  { id: "flores", n: "Flores de LEGO", d: "flores", p: { estilo: 3, humor: 1, cultura: 1 }, f: 2, r: ["carinho", "surpresa", "riso"], b: "lego botanicals girassois 40524", w: "Flor que não murcha, e dá pra montar junto. Bem melhor que buquê de última hora." },
  { id: "necessaire", n: "Necessaire com gancho", d: "necessaire", p: { estilo: 2, explorador: 3 }, f: 1, r: ["util"], b: "necessaire viagem com gancho", w: "Pendura no banheiro do hotel e tudo tem lugar. Bonita até bagunçada." },
  { id: "portajoias", n: "Porta-joias de viagem", d: "portajoias", p: { estilo: 3 }, f: 2, r: ["carinho", "surpresa"], b: "porta joias viagem", w: "Acaba o colar embolado, essa tragédia silenciosa.", so: "f" },
  { id: "carteira", n: "Carteira de couro", d: "carteira", p: { estilo: 3, pratico: 1 }, f: 2, r: ["util", "carinho"], b: "carteira couro legitimo slim", w: "Fica mais bonita com o uso. Dá até gosto de pagar a conta." },
  { id: "perfume", n: "Um perfume novo", d: "perfume", p: { estilo: 3 }, f: 3, r: ["carinho", "surpresa"], b: "perfume eau de parfum nacional", fm: 1, w: "Todo elogio que {nome} receber no elevador vai ser um pouco seu.", intimo: 1 },
  { id: "tacas", n: "Jogo de taças de cristal", d: "tacas", p: { estilo: 3, chef: 2 }, f: 3, r: ["carinho"], b: "tacas cristal bohemia 6 pecas", w: "Até água fica chique. É perigoso, porque aí toda terça vira ocasião." },
  { id: "relogio", n: "Relógio de pulso clássico", d: "relogiopulso", p: { estilo: 3 }, f: 4, r: ["carinho", "surpresa"], b: "relogio pulso classico couro", fm: 1, w: "Combina com tudo e com qualquer idade. Presente de quem pensou no assunto." },
  { id: "importado", n: "Perfume importado", d: "perfume", p: { estilo: 3 }, f: 5, r: ["carinho", "surpresa"], b: "perfume importado eau de parfum 100ml", fm: 1, w: "Aquele que {nome} borrifa na loja, elogia e nunca leva.", intimo: 1 },

  { id: "soneca", n: "Almofada de viagem", d: "soneca", p: { explorador: 3, aconchego: 2 }, f: 1, r: ["carinho", "util"], b: "almofada de pescoco viagem", w: "{Nome} vai dormir a viagem inteira e chegar no destino sem o pescoço torto." },
  { id: "garrafa", n: "Garrafa térmica", d: "garrafa", p: { cuida: 2, explorador: 3, pratico: 1 }, f: 2, r: ["util"], b: "garrafa termica inox 750ml", w: "Vai pra trilha, pra praia e pra reunião chata. Água gelada em todas." },
  { id: "mapa", n: "Mapa-múndi de raspar", d: "mapa", p: { explorador: 3, cultura: 1 }, f: 3, r: ["surpresa", "carinho", "riso"], b: "mapa mundi raspadinha com moldura", w: "Cada viagem, um pedaço raspado. E uma parede inteira de planos." },
  { id: "rede", n: "Rede de camping", d: "rede", p: { explorador: 3, aconchego: 2 }, f: 3, r: ["surpresa", "carinho"], b: "rede camping mosquiteiro", w: "Duas árvores e pronto: chegou no destino." },
  { id: "mochila", n: "Mochila impermeável", d: "mochila", p: { explorador: 3, pratico: 2 }, f: 3, r: ["util"], b: "mochila impermeavel notebook viagem", w: "Aguenta chuva, ônibus e a mania de levar coisa demais." },
  { id: "mala", n: "Mala de bordo", d: "mala", p: { explorador: 3, estilo: 1 }, f: 4, r: ["util", "carinho"], b: "mala de bordo sestini 360", w: "Já que está sempre pronta, que seja uma mala boa." },
  { id: "camera", n: "Câmera instantânea", d: "camera", p: { explorador: 2, humor: 3, estilo: 1 }, f: 5, r: ["surpresa", "carinho", "riso"], b: "fujifilm instax mini 12", w: "A foto sai na hora, torta e perfeita. A geladeira vira álbum." },

  { id: "cartas", n: "Jogo de cartas pra rolê", d: "cartas", p: { humor: 3 }, f: 1, r: ["riso"], b: "perfil express grow", w: "Cinco minutos de regra, três horas de gritaria. Vizinhança avisada." },
  { id: "letreiro", n: "Letreiro de luz com letras", d: "letreiro", p: { humor: 3, estilo: 1 }, f: 1, r: ["riso", "surpresa"], b: "letreiro luminoso led letras cinema", w: "Toda semana uma frase nova. A primeira você já deixa escrita." },
  { id: "microfone", n: "Microfone de karaokê", d: "microfone", p: { humor: 3 }, f: 2, r: ["riso", "surpresa"], b: "microfone karaoke bluetooth", w: "Você sabe o que vai acontecer. E sabe qual música vai ser a primeira." },
  { id: "karaoke", n: "Caixa de som com microfone", d: "caixasom", p: { humor: 3 }, f: 3, r: ["riso", "surpresa"], b: "caixa de som com microfone karaoke bluetooth", w: "Todo churrasco vira show. {Nome} já sabe qual música abre a noite." },
  { id: "tabuleiro", n: "Jogo de tabuleiro", d: "tabuleiro", p: { humor: 3, cultura: 2 }, f: 3, r: ["riso", "carinho"], b: "war edicao especial grow", w: "Pra descobrir quem rouba. Spoiler: é {nome}." },
  { id: "coquetel", n: "Kit de drinks", d: "coquetel", p: { humor: 3, chef: 2, estilo: 1 }, f: 3, r: ["surpresa", "riso"], b: "kit coquetelaria coqueteleira", w: "O bar agora é na sala, e {nome} inventa o nome dos drinks." },
  { id: "pipoca", n: "Pipoqueira elétrica", d: "pipoca", p: { humor: 2, cultura: 3, aconchego: 2 }, f: 3, r: ["riso", "carinho"], b: "pipoqueira mondial popflix", w: "Três minutos e a casa inteira aparece na cozinha perguntando qual é o filme." },
  { id: "lego", n: "Orquídea de LEGO", d: "lego", p: { cultura: 3, humor: 2, estilo: 2 }, f: 4, r: ["surpresa", "carinho", "riso"], b: "lego botanicals orquidea 10311", w: "Uma noite inteira montando e uma flor que ninguém consegue matar. Nem esquecendo de regar." },
  { id: "caixasom", n: "Caixa de som à prova d’água", d: "caixasom", p: { humor: 3, explorador: 2 }, f: 4, r: ["surpresa", "util"], b: "jbl go 5", w: "Piscina, churrasco, banho. Nenhum lugar fica em silêncio com {nome} por perto." },

  { id: "luzleitura", n: "Luz de leitura", d: "luzleitura", p: { cultura: 3 }, f: 1, r: ["util", "carinho"], b: "luz de leitura clip recarregavel livro", w: "Pra ler até as três da manhã sem acordar ninguém." },
  { id: "caderno", n: "Caderno de capa dura", d: "caderno", p: { cultura: 3, estilo: 1 }, f: 1, r: ["carinho"], b: "caderno pontilhado capa dura", w: "Bonito a ponto de dar dó de usar. Escreve você a primeira página." },
  { id: "quebra", n: "Quebra-cabeça de mil peças", d: "quebracabeca", p: { cultura: 3, aconchego: 2 }, f: 2, r: ["carinho", "surpresa"], b: "quebra cabeca noite estrelada 1000 pecas", w: "A mesa da sala some por duas semanas e ninguém reclama." },
  { id: "bandeja", n: "Bandeja de café na cama", d: "bandeja", p: { cuida: 2, aconchego: 3, cultura: 2, chef: 1 }, f: 1, r: ["carinho", "util"], b: "bandeja cafe da manha cama bambu pes dobraveis", w: "Serve pro café, pro livro e pra série. Levantar deixa de fazer sentido." },
  { id: "box", n: "Box de livros", d: "livros", p: { cultura: 3 }, f: 3, r: ["carinho"], b: "trilogia o senhor dos aneis box", w: "Uma história inteira, na estante e na ordem certa. {Nome} vai cheirar as páginas." },
  { id: "fone", n: "Fone que isola barulho", d: "fone", p: { cuida: 1, cultura: 3, explorador: 1, pratico: 1 }, f: 4, r: ["util", "surpresa"], b: "edifier w800bt pro", w: "O mundo desliga e começa o próximo episódio." },
  { id: "leitor", n: "Leitor de livros digital", d: "leitor", p: { cultura: 3, explorador: 1 }, f: 5, r: ["carinho", "surpresa"], b: "kindle 16 gb", w: "Mil livros no peso de um. A frase “só mais um capítulo” nunca mais acaba." },
  { id: "vitrola", n: "Vitrola", d: "vitrola", p: { cultura: 3, estilo: 2, cafe: 1 }, f: 5, r: ["surpresa", "carinho"], b: "vitrola raveo studio", w: "Ouvir um disco inteiro, sem pular faixa. Esse é o luxo." }
];
