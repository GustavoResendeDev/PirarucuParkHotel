/**
 * DADOS DO SITE
 * ----------------------------------------------------------------------------
 * Preços, inclusos, regras e horários: tabela oficial do hotel (nov/2026).
 * Regras e capacidades: questionário respondido pela gerente em 24/11/2026.
 * Itens marcados como "a confirmar" ainda precisam de confirmação do hotel.
 */

export const HOTEL = {
  nome: "Pirarucu Park Hotel",
  cidade: "Itapuranga",
  uf: "GO",
  distancia: "164 km de Goiânia",
  endereco: "Fazenda Margem Esquerda do Rio Canastra",
  email: "pirarucuparkhotel@gmail.com",
  instagramUsuario: "@pirarucuparkhotel",
  instagramHotel: "https://www.instagram.com/pirarucuparkhotel/",
  instagramPesqueiro: "https://www.instagram.com/clubedepescarecantodopirarucu/",
  // WhatsApp oficial de reservas: (62) 99622-6450. Pode ser trocado por NEXT_PUBLIC_WHATSAPP.
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "5562996226450",
  whatsappExibicao: "(62) 99622-6450",
  checkin: "14h",
  checkout: "12h",
  cafe: "7h às 9h30",
  restaurante: "Terça a domingo",
  piscinas: "24 horas",
  sinalPercentual: 50,
  idadeCriancaGratis: 7, // crianças até 7 anos não pagam
  minimoDiariasFeriado: 2,
  mapsQuery: "Pirarucu Park Hotel, Itapuranga, GO",
};

/**
 * Rotas até o hotel. No celular, os links abrem o app (Waze ou Google Maps) já com a rota;
 * no computador abrem o site de cada um. Usam a busca pelo nome do hotel: quando houver as
 * coordenadas exatas da entrada, troque por `ll=lat,lng` (Waze) e `destination=lat,lng` (Maps).
 */
const destino = encodeURIComponent(HOTEL.mapsQuery);
export const ROTAS = {
  waze: `https://waze.com/ul?q=${destino}&navigate=yes`,
  googleMaps: `https://www.google.com/maps/dir/?api=1&destination=${destino}`,
  mapaEmbed: `https://www.google.com/maps?q=${destino}&output=embed`,
};

/** Como a diária é calculada. */
export type Tarifa =
  | { tipo: "por-ocupacao"; valores: Record<number, number>; camaExtra?: number } // preço fechado por nº de pessoas + cama extra
  | { tipo: "casal-mais-adicional"; casal: number; adicional: number }; // 2 pessoas + adicional por pessoa

export type Acomodacao = {
  slug: string;
  nome: string;
  subtitulo: string;
  descricao: string;
  capacidade: number;
  /** Quantos quartos desse tipo o hotel tem (questionário de 24/11/2026). */
  unidades: number;
  camas: string[];
  comodidades: string[];
  tarifa: Tarifa;
  destaques: string[];
  fotos: string[];
  paleta: [string, string];
};

export const ACOMODACOES: Acomodacao[] = [
  {
    slug: "executivo",
    unidades: 18,
    nome: "Executivo",
    subtitulo: "Individual, duplo ou triplo",
    descricao:
      "Quarto confortável e silencioso com vista para o lago, na medida para quem vem pescar ou passar poucos dias. Você paga pela ocupação, e cabe uma quarta pessoa com cama extra.",
    capacidade: 4,
    tarifa: { tipo: "por-ocupacao", valores: { 1: 220, 2: 330, 3: 430 }, camaExtra: 100 },
    camas: ["Individual: cama de casal ou de solteiro", "Duplo: 2 camas de solteiro", "Triplo: 1 casal + 1 solteiro, ou 3 de solteiro", "4ª pessoa: cama extra"],
    comodidades: ["Ar-condicionado", "TV", "Frigobar", "Wi-Fi", "Varanda", "Vista para o lago"],
    destaques: ["Vista para o lago", "Café da manhã incluso", "Até 4 pessoas"],
    fotos: ["/fotos/executivo-triplo-por-do-sol.webp", "/fotos/executivo-triplo-lago.webp", "/fotos/executivo-casal-000.webp", "/fotos/executivo-casal-006.webp", "/fotos/executivo-triplo-009.webp", "/fotos/executivo-triplo-008.webp", "/fotos/executivo-triplo-003.webp", "/fotos/executivo-casal-003.webp", "/fotos/executivo-casal-004.webp", "/fotos/executivo-casal-005.webp"],
    paleta: ["#56664f", "#222c25"],
  },
  {
    slug: "deluxe",
    unidades: 3,
    nome: "Deluxe Flat",
    subtitulo: "Sala e quarto",
    descricao:
      "Flat com sala e quarto separados e vista para o lago, mais espaço para a família ou para quem quer ficar mais dias. Diária para o casal, com valor por pessoa adicional.",
    capacidade: 4,
    tarifa: { tipo: "casal-mais-adicional", casal: 420, adicional: 120 },
    camas: ["Quarto: 1 cama de casal + 1 de solteiro", "Sala: 1 sofá-cama de casal"],
    comodidades: ["Ar-condicionado", "TV", "Frigobar", "Wi-Fi", "Varanda", "Sala separada", "Balcão com pia", "Vista para o lago"],
    destaques: ["Sala e quarto", "Vista para o lago", "Até 4 pessoas"],
    fotos: ["/fotos/deluxe-000.webp", "/fotos/deluxe-005.webp", "/fotos/deluxe-004.webp", "/fotos/deluxe-001.webp", "/fotos/deluxe-003.webp", "/fotos/deluxe-002.webp"],
    paleta: ["#9c8660", "#364339"],
  },
  {
    slug: "deluxe-banheira",
    unidades: 3,
    nome: "Deluxe Flat com Banheira",
    subtitulo: "Sala, quarto e banheira",
    descricao:
      "Nosso flat mais completo: sala, quarto e banheira para relaxar depois de um dia no lago. Diária para o casal, com valor por pessoa adicional.",
    capacidade: 4,
    tarifa: { tipo: "casal-mais-adicional", casal: 500, adicional: 150 },
    camas: ["Quarto: 1 cama de casal + 1 de solteiro", "Sala: 1 sofá-cama de casal"],
    comodidades: ["Banheira", "Ar-condicionado", "TV", "Frigobar", "Wi-Fi", "Varanda", "Sala separada", "Balcão com pia", "Vista para o lago"],
    destaques: ["Banheira", "Sala e quarto", "Vista para o lago", "Até 4 pessoas"],
    fotos: ["/fotos/deluxe-banheira-008.webp", "/fotos/deluxe-banheira-009.webp", "/fotos/deluxe-banheira-003.webp", "/fotos/deluxe-banheira-010.webp", "/fotos/deluxe-banheira-004.webp", "/fotos/deluxe-banheira-000.webp", "/fotos/deluxe-banheira-006.webp", "/fotos/deluxe-banheira-007.webp"],
    paleta: ["#70826a", "#1f2a22"],
  },
];

/**
 * Pesca no Clube de Pesca Recanto do Pirarucu, o pesqueiro ao lado do hotel (identidade própria, em azul).
 * É um serviço terceirizado: o site não mostra preços, só como funciona, e manda o cliente falar com o pesqueiro.
 */
export const PESCA = {
  nome: "Clube de Pesca Recanto do Pirarucu",
  nomeCurto: "Recanto do Pirarucu",
  descricao: "Pesque e solte, 24 horas para hóspedes.",
  dayUseHorario: "7h às 18h30", // visitantes que não estão hospedados
  instagramUsuario: "@clubedepescarecantodopirarucu",
  // A enviar pelo hotel: WhatsApp do pesqueiro (DDI + DDD + número, só dígitos). Vazio = o site usa o Instagram.
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_PESQUEIRO || "",
  estrutura: ["Aluguel de equipamentos", "Iscas à venda no local", "Suportes para varas"],
};

/** Day use para quem não está hospedado: cada opção é cobrada por pessoa e dá para combinar as duas. */
export const DAY_USE = {
  opcoes: [
    { id: "piscinas", nome: "Piscinas", preco: 30, texto: "Um dia nas piscinas aquecidas, com o lago ao lado." },
    { id: "cafe", nome: "Café da manhã", preco: 30, texto: "O café artesanal do hotel, feito na nossa cozinha." },
  ],
} as const;

export const REGRAS_PESCA = {
  iscasPermitidas: ["Guelra e cabeça de tilápia", "Tilapinhas vivas (pegas no barranco)", "Salsicha", "Massas", "Ração para ceva"],
  iscasProibidas: ["Couro de frango", "Sebo", "Lesma"],
  equipamentosProibidos: ["Linha multifilamento", "Anzol com fisga"],
  avisos: [
    "Todo peixe é devolvido ao lago: aqui a pesca é pesque e solte.",
    "Você pode trazer as suas iscas, dentro das permitidas, ou comprar no pesqueiro.",
    "Para manusear e soltar o pirarucu, chame a equipe no quiosque da pesca.",
    "Não tem vara? O pesqueiro aluga.",
    "O hotel não se responsabiliza por perdas ou equipamentos esquecidos nos quiosques e demais áreas.",
  ],
};

/**
 * Café da manhã: feito pela cozinha do próprio hotel, incluso na diária.
 * Destaque pedido na reunião de 12/2026: produção artesanal e preparo interno.
 */
export const CAFE = {
  horario: "7h às 9h30",
  itens: ["Pães, rosquinhas e bolos feitos na nossa cozinha", "Queijo artesanal e leite das nossas vacas", "Ovos mexidos e pratos quentes", "Waffles, panquecas e sanduíches", "Frutas fatiadas", "Sucos e café"],
  fotos: [
    { src: "/fotos/cafe-paes.webp", alt: "Rosquinhas de coco recém-assadas no buffet, com pães, manteiga e sucos ao fundo" },
    { src: "/fotos/cafe-quentes.webp", alt: "Réchaud com ovos mexidos, bacon e salsicha ao molho no buffet do café" },
    { src: "/fotos/cafe-waffles.webp", alt: "Waffles numa bandeja de madeira, com creme de avelã, geleia, mel e queijo branco artesanal" },
    { src: "/fotos/cafe-frutas.webp", alt: "Abacaxi, mamão, melão e melancia fatiados no buffet, com pães e sucos ao fundo" },
    { src: "/fotos/cafe-sucos.webp", alt: "Buffet do café com jarras de suco, garrafas térmicas, bolos, pães e sanduíches" },
    { src: "/fotos/cafe-buffet.webp", alt: "Sanduíches com tomatinhos, biscoitos e rosquinhas no buffet do café, com jarras de suco ao fundo" },
  ],
};

/**
 * Restaurante: funciona de forma independente do hotel. O site mostra algumas fotos,
 * o cardápio e o contato dele, sem misturar com a hospedagem.
 */
export const RESTAURANTE = {
  nome: "Restaurante Recanto do Pirarucu",
  funcionamento: "Terça a domingo",
  cardapio: "https://recanto-do-pirarucu.goomer.app/menu",
  // A enviar pelo hotel: WhatsApp do restaurante (só dígitos). Vazio = o botão de contato não aparece.
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_RESTAURANTE || "",
  fotos: [
    { src: "/fotos/prato-tambaqui-ao-molho.webp", alt: "Tambaqui ao molho na panela de barro com cheiro-verde, creme e pimenta" },
    { src: "/fotos/prato-ceviche.webp", alt: "Taça de ceviche com cebola roxa e pimenta, chips e limão, à beira da piscina" },
    { src: "/fotos/prato-file-de-pirarucu.webp", alt: "Tiras de pirarucu empanadas sobre folhas de alface" },
    { src: "/fotos/prato-picanha-grelhada.webp", alt: "Picanha grelhada na chapa com mandioca, farofa, arroz, vinagrete e salada" },
  ],
};

/** Acessibilidade: mostrada nas acomodações, no painel de informações e nas dúvidas. */
export const ACESSIBILIDADE = [
  { nome: "Elevador até os quartos", texto: "Acesso aos andares dos quartos sem precisar de escadas." },
  { nome: "Banheiros acessíveis", texto: "Banheiros adaptados para cadeirantes e idosos." },
  { nome: "Rampa até os lagos", texto: "Rampa de acesso aos lagos de pesca do Recanto do Pirarucu." },
];

/** Estrutura do hotel, mostrada no painel de informações da home. */
export const ESTRUTURA_HOTEL = [
  { nome: "24 acomodações", texto: "18 quartos Executivo, 3 Deluxe Flat e 3 Deluxe Flat com Banheira, todos com vista para o lago." },
  { nome: "Piscinas aquecidas", texto: "Abertas 24 horas para os hóspedes." },
  { nome: "Café da manhã", texto: `Artesanal, feito na cozinha do hotel, das ${CAFE.horario}. Incluso na diária.` },
  { nome: "Acessibilidade", texto: "Elevador até os quartos, banheiros acessíveis a cadeirantes e idosos e rampa de acesso aos lagos de pesca." },
  { nome: "Estacionamento e Wi-Fi", texto: "Estacionamento no hotel e Wi-Fi nos quartos, sem custo." },
  { nome: "Pesqueiro ao lado", texto: "O Recanto do Pirarucu fica na margem do lago, com cabanas de pesca." },
];

/**
 * História do seu Tião, fundador do hotel. Texto enviado pelo hotel em 12/2026 (usar como veio).
 */
export const HISTORIA = {
  titulo: "A história do seu Tião",
  nome: "Sebastião Antônio de Lima",
  paragrafos: [
    "Toda grande história começa com um sonho. A do Sr. Sebastião começou com coragem, trabalho e a determinação de quem nunca teve medo de ousar.",
    "Empresário, esposo, pai de quatro filhos e, acima de tudo, um homem de princípios, honestidade e integridade. Um homem que sempre teve na família seu maior valor e que acreditou que poderia construir algo muito além de um empreendimento.",
    "Foi assim que nasceu o Pirarucu Park Hotel: de um sonho que parecia grande demais, de um projeto que começou praticamente do nada, mas que carregava um propósito enorme: criar um lugar onde famílias pudessem se reunir, descansar, viver experiências e construir memórias.",
    "Um empreendimento ousado, que transformou uma ideia em realidade e mostrou que grandes conquistas nascem da coragem de acreditar.",
    "O Pirarucu Park Hotel não é apenas um hotel. É parte da história de um homem que decidiu transformar seu sonho em um lugar de acolhimento, lazer e união familiar.",
    "Porque, para o Sr. Tião, o verdadeiro sucesso não está apenas naquilo que se constrói, mas nas vidas que se alcança e nas histórias que se ajuda a escrever.",
  ],
  // frase que resume a história (não é uma fala dele): aparece em destaque, sem legenda
  citacao: "O Sr. Sebastião construiu muito mais do que um hotel. Construiu um lugar onde outras famílias podem viver aquilo que ele sempre considerou seu maior patrimônio: momentos juntos.",
  foto: "/fotos/seu-tiao.webp",
};

/**
 * Projetos futuros. As imagens da maquete 3D ainda vão ser enviadas pelo hotel:
 * enquanto o arquivo não existir, aparece a arte "foto em breve".
 */
export const PROJETOS = [
  {
    slug: "restaurante",
    nome: "Reforma do restaurante",
    resumo: "Um restaurante novo na beira do lago, aberto para a água.",
    texto: "O Recanto do Pirarucu vai ganhar um restaurante todo novo: cobertura de palha, forro de bambu, luminárias de rede de pesca, bar com churrasqueira, um aquário com o nome da casa e varandas abertas para o lago. As imagens são do projeto de arquitetura.",
    imagem: "/fotos/projeto-restaurante-fachada.webp",
    alt: "Projeto do novo restaurante ao entardecer: quiosques de palha, mesas no deck e o painel do Recanto do Pirarucu iluminado",
    paleta: ["#9c8660", "#364339"] as [string, string],
    // imagens do projeto (renderizações), na ordem da galeria
    galeria: [
      { src: "/fotos/projeto-restaurante-aerea.webp", alt: "Vista aérea do projeto: o restaurante na beira do lago, com varandas, ombrelones e fontes iluminadas na água" },
      { src: "/fotos/projeto-restaurante-varanda.webp", alt: "Varanda do novo restaurante com forro de bambu, pilares de pedra e vista para o lago" },
      { src: "/fotos/projeto-restaurante-salao.webp", alt: "Salão do novo restaurante com luminárias de rede de pesca, buffet e arcos de bambu abertos para o lago" },
      { src: "/fotos/projeto-restaurante-bar.webp", alt: "Bar do novo restaurante com balcão verde, churrasqueira e a parede laranja com o nome Pirarucu" },
      { src: "/fotos/projeto-restaurante-aquario.webp", alt: "Aquário com o nome Pirarucu entre arcos de bambu, com o lago e a mata ao fundo" },
    ],
    credito: "Projeto e imagens: @studio.lpbarquitetura e @casacarol.arq",
  },
  {
    slug: "banheiros",
    nome: "Novos banheiros",
    resumo: "Um prédio novo de banheiros, feminino e masculino.",
    texto: "Os banheiros vão ganhar um prédio novo, com fachada de madeira, bambu e pedra, ao lado da nova brinquedoteca. As imagens são do projeto de arquitetura.",
    imagem: "/fotos/projeto-banheiros-fachada.webp",
    alt: "Projeto da fachada dos novos banheiros, com letreiro verde, madeira e palmeiras, ao lado da brinquedoteca",
    paleta: ["#9c8660", "#364339"] as [string, string],
    galeria: [
      { src: "/fotos/projeto-banheiros-aerea.webp", alt: "Vista de cima do prédio dos banheiros e da brinquedoteca, com fachada de bambu e pedra" },
      { src: "/fotos/projeto-banheiros-entrada.webp", alt: "Entrada da brinquedoteca ao lado dos banheiros, com porta em arco e janelas redondas" },
    ],
    credito: "Projeto e imagens: @studio.lpbarquitetura e @casacarol.arq",
  },
  {
    slug: "brinquedoteca",
    nome: "Brinquedoteca",
    resumo: "Um espaço só para as crianças brincarem, com o pirarucu de tema.",
    texto: "A Brinquedoteca Pirarucu vai ter circuito de escalada com tubos e escorregador, piscina de bolinhas, aerohockey, cesta de basquete, bancada de ferramentas e cozinha de brincar, com uma árvore no meio do salão e peixinhos pendurados no teto. As imagens são do projeto de arquitetura.",
    imagem: "/fotos/projeto-brinquedoteca-salao.webp",
    alt: "Projeto da brinquedoteca: árvore no centro, circuito de escalada, cesta de basquete e mesinhas, com peixes pendurados no teto",
    paleta: ["#70826a", "#1f2a22"] as [string, string],
    galeria: [
      { src: "/fotos/projeto-brinquedoteca-arvore.webp", alt: "Árvore de madeira com copa no teto da brinquedoteca, com estantes de brinquedos e o circuito de escalada" },
      { src: "/fotos/projeto-brinquedoteca-janelas.webp", alt: "Paredes em arco amarela, rosa e verde com janelas, piscina de bolinhas, escorregador e bancada de ferramentas" },
      { src: "/fotos/projeto-brinquedoteca-jogos.webp", alt: "Mesa de aerohockey, mesinhas, TV e janelas redondas na brinquedoteca" },
    ],
    credito: "Projeto e imagens: @studio.lpbarquitetura e @casacarol.arq",
  },
  {
    slug: "praia",
    nome: "Praia privativa",
    resumo: "Uma faixa de areia na beira do lago, só para os hóspedes.",
    texto: "Uma praia de água doce às margens do lago, com areia, sombra e acesso direto à água, para aproveitar o dia sem sair do hotel.",
    imagem: "/fotos/projeto-praia.webp",
    alt: "Praia privativa: imagem do projeto",
    galeria: [] as { src: string; alt: string }[],
    credito: "",
    paleta: ["#70826a", "#1f2a22"] as [string, string],
  },
];

export const INCLUSOS = [`Café da manhã artesanal (${CAFE.horario})`, "Piscinas aquecidas, abertas 24 horas", "Estacionamento", "Wi-Fi"];

export const REGRAS = [
  "Check-in a partir das 14h e check-out até as 12h. Entrada antes ou saída depois sem custo, se houver vaga.",
  "A reserva é garantida com o pagamento de 50% do valor como sinal.",
  "Em feriados e alta temporada, o mínimo é de 2 diárias.",
  "Crianças até 7 anos não pagam.",
  "Não aceitamos animais de estimação.",
  "Visitas podem ficar até 15 minutos. Depois disso, é cobrada a taxa de hóspede adicional.",
  "Não é permitida a entrada de bebidas externas. Para trazer champanhe ou vinho, peça autorização à gerência antes.",
  "Cancelou? O valor pago vira crédito para usar em até 3 meses, exceto em feriados.",
  "A data da reserva pode ser alterada sem custo.",
];

export const FAQ = [
  {
    p: "Como faço a reserva?",
    r: `Fale com a nossa equipe pelo WhatsApp ${HOTEL.whatsappExibicao} ou pelo formulário desta página. Confirmamos a disponibilidade e passamos os dados para o sinal de ${HOTEL.sinalPercentual}%, que garante a reserva. Aceitamos PIX, transferência, dinheiro, débito e crédito à vista.`,
  },
  { p: "Criança paga?", r: `Crianças até ${HOTEL.idadeCriancaGratis} anos não pagam. A partir de 8 anos, contam como pessoa na diária.` },
  { p: "O que está incluso na diária?", r: `Café da manhã artesanal, das ${CAFE.horario}, piscinas aquecidas abertas 24 horas, estacionamento e Wi-Fi.` },
  { p: "A pesca está inclusa?", r: `Não. A pesca é no ${PESCA.nome}, ao lado do hotel, com atendimento próprio. Hóspedes podem pescar 24 horas, no sistema pesque e solte. Valores e aluguel de vara direto com o pesqueiro.` },
  { p: "Quem não está hospedado pode passar o dia?", r: `Sim. O day use nas piscinas custa R$ 30 por pessoa, e o café da manhã, das ${CAFE.horario}, também sai a R$ 30 por pessoa. Dá para combinar os dois. Para pescar, fale com o pesqueiro: o day use de pesca vai das ${PESCA.dayUseHorario}.` },
  { p: "O hotel é acessível?", r: "Sim. Temos elevador para o acesso aos quartos, banheiros acessíveis a cadeirantes e idosos e rampa de acesso aos lagos de pesca. Se precisar de algo específico, avise a nossa equipe na reserva." },
  { p: "E se eu precisar cancelar ou mudar a data?", r: "A mudança de data é sem custo. Se cancelar, o valor pago vira crédito para usar em até 3 meses, exceto em feriados." },
  { p: "Posso levar bebidas ou meu pet?", r: "Não é permitida a entrada de bebidas externas. Para trazer champanhe ou vinho, peça autorização à gerência antes. Não aceitamos animais de estimação." },
  { p: "E o almoço e o jantar?", r: `O restaurante funciona de forma independente, de ${RESTAURANTE.funcionamento.toLowerCase()}, aberto a hóspedes e visitantes. O cardápio está aqui no site, e o pagamento é feito direto no restaurante.` },
];
