import type {
  AudioItem,
  DocumentDivision,
  DocumentItem,
  Favorite,
  GalleryFolder,
  GalleryItem,
  Memorial,
  MemorialAlbum,
  RecentUpdate,
  RemembranceDay,
  RepertoireItem,
  Story,
  TimelineEvent,
  Tribute,
  VideoItem,
} from "@/types/memorial";

export const memorialInfo: Memorial = {
  name: "Canto Coral",
  birthDate: "",
  deathDate: "",
  birthPlace: "",
  deathPlace: "",
  quote:
    "Pois arquivar a própria vida é definitivamente uma maneira de publicar a própria vida, é escrever o livro da própria vida que sobreviverá ao tempo e à morte.",
  biography: [],
  familyCredit: "",
};
export const memorialInfo2: Memorial = {
  name: "Canto Coral",
  birthDate: "",
  deathDate: "",
  birthPlace: "",
  deathPlace: "",
  quote:
    "[...] a arte de guardar que compõe a essência da existência dos acervos torna-se necessária no intuito de não apenas preservar memórias, mas também de servir de fonte/documentos à produção historiográfica",
  biography: [],
  familyCredit: "",
};
export const memorialInfo3: Memorial = {
  name: "Canto Coral",
  birthDate: "",
  deathDate: "",
  birthPlace: "",
  deathPlace: "",
  quote: "Vanessa Weber de Castro  Rio de Janeiro, outubro de 2026",
  biography: [],
  familyCredit: "",
};
export const memorialInfo4: Memorial = {
  name: "Canto Coral",
  birthDate: "",
  deathDate: "",
  birthPlace: "",
  deathPlace: "",
  quote:
    "Toda história é contemporânea, na medida em que o passado é  apreendido no presente e responde, portanto, a seus interesses, o que não só é inevitável como legítimo. Pois que a história é duração, o            passado é ao mesmo tempo passado e presente (Le Goff, 2013,p. 53).",
  biography: [],
  familyCredit: "",
};
export const memorialInfo5: Memorial = {
  name: "Canto Coral",
  birthDate: "",
  deathDate: "",
  birthPlace: "",
  deathPlace: "",
  quote:
    "Eu fui criando meu próprio estilo... Com voz branca, sem impostação, sem vibrato. [...] Sempre trabalhei com alunos de escola pública. Sempre fui uma pessoa muito simples, nunca fui vaidosa, sempre trabalhei, sempre reconheci as minhas dificuldades e todos foram assim também, foram ficando, foram aprendendo... Por que em primeiro lugar em sempre fui educadora.”Solange Pinto Mendonça, 2011",
  biography: [],
  familyCredit: "",
};

export const timelineEvents: TimelineEvent[] = [
  {
    date: "1933",
    title: "Nascimento",
    description:
      "Nascimento de Solange Pinto Mendonça em 29 de outubro. Início de uma história marcada por afeto, curiosidade e generosidade.",
  },
  {
    date: "1965",
    title: "Aprovação ",
    description:
      "Aprovação de Solange no Concurso para professor de Educação Musical do Estado da Guanabara",
  },
  {
    date: "1966",
    title: "Atividade docente",
    description:
      "Início da atividade docente de Solange no Ginásio Tobias Monteiro",
  },
  {
    date: "1971",
    title: "Fundação",
    description: "Fundou o Coral Harmonia",
  },
  {
    date: "1971­",
    title: "Premiação",
    description:
      "1º lugar na categoria B (Coros Mistos) no 2º Concurso de Corais Escolares da Guanabara com o Coral Harmonia.",
  },
  {
    date: "1972",
    title: "Premiação",
    description:
      "1º lugar na categoria D (Corais universitários de vozes mistas) no 3º Concurso de Corais Escolares da Guanabara com o Coral Harmonia.",
  },
  {
    date: "1973",
    title: "Premiação",
    description:
      " 3ª colocada no I Concurso de Corais na Televisão: MEC – Funarte – TV Globo com o Coral Harmonia.",
  },
  {
    date: "1973­",
    title: "Participação especial",
    description:
      " Participou da gravação do LP do Concurso de Corais Escolares – JB.",
  },
  {
    date: "1974",
    title: "Participação especial",
    description:
      "Participou como hors concours do 4º Concurso de Corais da Guanabara com o Coral Harmonia.",
  },
  {
    date: "1976",
    title: "Premiação",
    description:
      " 2º lugar na categoria C (corais juvenis e vozes mistas) no 5º Concurso de Corais do Rio de Janeiro com o Coral do Colégio Estadual Brigadeiro Schorcht.",
  },
  {
    date: "1978",
    title: "Premiação",
    description:
      "3ª colocada no II Concurso de Corais na Televisão: MEC – Funarte – TV Globo com o Coral Harmonia.",
  },
  {
    date: "1980",
    title: "Premiação",
    description:
      "1º lugar na categoria C (corais juvenis e vozes mistas) no 7º Concurso de Corais do Rio de Janeiro com o Coral do Colégio Estadual Brigadeiro Schorcht.",
  },
  {
    date: "1982",
    title: "Premiação",
    description:
      "2º lugar na categoria C (corais juvenis e vozes mistas) no 8º Concurso de Corais do Rio de Janeiro com o Coral do Colégio Estadual Brigadeiro Schorcht.",
  },
  {
    date: "1984",
    title: "Gravação",
    description: "Gravou o primeiro LP do Coral Harmonia.",
  },
  {
    date: "1984­",
    title: "Premiação",
    description:
      "1º lugar na categoria C (corais juvenis e vozes mistas) no 9º Concurso de Corais do Rio de Janeiro com o Coral do Colégio Estadual Brigadeiro Schorcht.",
  },
  {
    date: "1986",
    title: "Regência ",
    description: "Assumiu a regência do Orfeão Carlos Gomes.",
  },
  {
    date: "1987",
    title: "Fundação",
    description: "Fundou o Coral Harte Vocal.",
  },
  {
    date: "1987­",
    title: "Premiação",
    description:
      "2º lugar no I Concurso Nacional de Corais do Museu de Arte Moderna com o Orfeão Carlos Gomes.",
  },
  {
    date: "1988",
    title: "Premiação",
    description:
      " 1º lugar na categoria B (corais juvenis de vozes mistas) no 11º Concurso de Corais do Rio de Janeiro com o Coral Harte Vocal.",
  },
  {
    date: "1995",
    title: "Gravação",
    description:
      "Gravou CD ao vivo na Sala Cecília Meireles com o Coral Harte Vocal.",
  },
  {
    date: "1996",
    title: "Pérolas e Corais",
    description:
      "O Coral Harte Vocal participou da série  Pérolas e Corais promovido pelo Centro Cultural Banco do Brasil (CCBB) em um concerto com Francis Hime",
  },
  {
    date: "2000",
    title: "Participação",
    description:
      "Participou do VIII Festival de Corais de Atenas com o Coral Harte Vocal e foi premiada como Melhor Coral Folclórico, além de receber Medalha de Bronze na Categoria Corais Mistos e Medalhe de Bronze na categoria Coros de Câmara.",
  },
  {
    date: "2007",
    title: "Estreia",
    description:
      "Estreou as peças Ave Maria Pater Noster (Lúcio Zandonade), Exéquias (Potiguar Menezes) e Ladainha na XVII Bienal de Música Contemporânea, na Sala Cecília Meireles no Rio de Janeiro no dia 27/10/2007.",
  },
  {
    date: "2009",
    title: "Estreia",
    description:
      "Estreou as peças “É madrugada”, “O Rei mandou chamar João”, “Duas líricas brasileiras”  e “Vida Viração” por encomenda da Funarte para o projeto “Série Coro Juvenil”.",
  },
  {
    date: "2011",
    title: "Comemoração",
    description:
      "Realizou um grande concerto em comemoração aos seus 40 anos de regência.",
  },
  {
    date: "2016",
    title: "Falecimento",
    description:
      "Solange Pinto Mendonça falece no Rio de Janeiro em 01 de agosto.",
  },
];

export const favorites: Favorite[] = [
  {
    label: "Jardinagem",
    description: "Flores, sementes e tardes cuidando do jardim.",
  },
  {
    label: "Literatura",
    description: "Romances, poesia e livros compartilhados.",
  },
  {
    label: "Música",
    description: "Canções que acompanhavam os encontros em família.",
  },
  {
    label: "Café da tarde",
    description: "Um pequeno ritual para conversar e ouvir histórias.",
  },
  {
    label: "Caminhadas",
    description: "Passeios tranquilos por lugares conhecidos.",
  },
  {
    label: "Tradições",
    description: "Receitas e costumes preservados entre gerações.",
  },
];

export const galleryFolders: GalleryFolder[] = [
  {
    id: "folder-1",
    title: "Galeria de fotos",
    date: "",
    comment: "",
    items: [
      {
        id: "img-1",
        title: "Coral Harmonia ",
        description: "Coral Harmonia do DER em março de 1974.",
        date: "1974",
        imageUrl: "/images/galeria/_fotos/pba/a1.jpg",
      },
      {
        id: "img-2",
        title: "Coral Harmonia e Coral Julia Pardini",
        description:
          "Coral Harmonia e Coral Julia Pardini  na Igreja São Francisco de Assis em Ouro Preto em 30/3/1975.",
        date: "1975",
        imageUrl: "/images/galeria/_fotos/pba/a2.jpg",
      },
      {
        id: "img-3",
        title: "Coral Harmonia",
        description: "Coral Harmonia em setembro de 1975",
        date: "1975",
        imageUrl: "/images/galeria/_fotos/pba/a3.jpg",
      },
      {
        id: "img-222",
        title: "Coral Harmonia",
        description: "Coral Harmonia em Paraíba do Sul em 11/6/1977",
        date: "1977",
        imageUrl: "/images/galeria/_fotos/pba/a4.jpg",
      },
      {
        id: "img-5",
        title: "Primeiro aniversário dos filhos",
        description:
          "Festa no quintal de casa com bolo caseiro e sorrisos sinceros.",
        date: "1971",
        images: [
          "/images/galeria/_fotos/gp1/a7.jpg",
          "/images/galeria/_fotos/gp1/a8.jpg",
        ],
      },
      {
        id: "img-4",
        title: "Harte Vocal",
        description: "Harte Vocal na Sala Cecília Meireles em 1987.",
        date: "1987",
        images: [
          "/images/galeria/_fotos/a5.jpg",
          "/images/galeria/_fotos/a6.jpg",
        ],
      },
      {
        id: "img-6",
        title: "Encontro com José Vieira",
        description:
          "Coral Harte Vocal em julho de 1991 no Conservatório Brasileiro de Música em homenagem a José Vieira Brandão ",
        date: "1991",
        imageUrl: "/images/galeria/_fotos/a9.jpg",
      },
      {
        id: "img-7",
        title: "Coral Harte Vocal",
        description:
          "Coral Harte Vocal no Paço Imperial no Projeto Montrealbank em 1992.",
        date: "1992",
        imageUrl: "/images/galeria/_fotos/b1.jpg",
      },
      {
        id: "img-8",
        title: "Coral Harte Vocal",
        description: "Coral Harte Vocal em 1994 ",
        date: "1994",
        imageUrl: "/images/galeria/_fotos/b2.jpg",
      },
      {
        id: "img-9",
        title: "Coral Harte Vocal",
        description: "Coral Harte Vocal em 1994 ",
        date: "1994",
        images: [
          "/images/galeria/_fotos/gp2/b3.jpg",
          "/images/galeria/_fotos/gp2/b4.jpg",
          "/images/galeria/_fotos/gp2/b4a.jpg",
        ],
      },
      {
        id: "img-10",
        title: "Coral Harte Vocal",
        description:
          "Harte Vocal na Série Vesperal em 04/8/1995 na Sala Cecília Meireles.",
        date: "1995",
        images: [
          "/images/galeria/_fotos/gp3/b5.jpg",
          "/images/galeria/_fotos/gp3/b6.jpg",
          "/images/galeria/_fotos/gp3/b7.jpg",
        ],
      },
      {
        id: "img-11",
        title: "Harte Vocal",
        description:
          "Harte Vocal com Francis Hime na série “Pérolas e Corais” no CCBB em 26/3/1996.",
        date: "1996",
        images: [
          "/images/galeria/_fotos/gp4/b8.jpg",
          "/images/galeria/_fotos/gp4/b9.jpg",
          "/images/galeria/_fotos/gp4/c1.jpg",
          "/images/galeria/_fotos/gp4/c2.jpg",
          "/images/galeria/_fotos/gp4/c3.jpg",
          "/images/galeria/_fotos/gp4/c4.jpg",
        ],
      },
      {
        id: "img-12",
        title: "Harte Vocal",
        description:
          "Concerto de 10 anos do Harte Vocal em 29/11/1998 na Sala Cecília Meireles.",
        date: "1998",
        imageUrl: "/images/galeria/_fotos/c5.jpg",
      },
      {
        id: "img-13",
        title: "Harte Vocal",
        description:
          "Coral Harte Vocal no 11º Concurso de Corais do Rio de Janeiro em 1988.",
        date: "1988",
        images: [
          "/images/galeria/_fotos/gp5/c6.jpg",
          "/images/galeria/_fotos/gp5/c7.jpg",
          "/images/galeria/_fotos/gp5/c8.jpg",
          "/images/galeria/_fotos/gp5/c9.jpg",
        ],
      },
      {
        id: "img-14",
        title: "Harte Vocal",
        description: "Coral Harte Vocal no Jardim Botânico em 1995.",
        date: "1995",
        images: [
          "/images/galeria/_fotos/pbc/c9a.jpg",
          "/images/galeria/_fotos/pbc/c9b.jpg",
          "/images/galeria/_fotos/pbc/c9c.jpg",
          "/images/galeria/_fotos/pbc/c9d.jpg",
          "/images/galeria/_fotos/pbc/c9e.jpg",
        ],
      },
      {
        id: "img-15",
        title: "Harte Vocal",
        description: "Harte Vocal na Bienal de Música em 1999 no CCBB.",
        date: "1999",
        images: [
          "/images/galeria/_fotos/gp6/d1.jpg",
          "/images/galeria/_fotos/gp6/d2.jpg",
        ],
      },
      {
        id: "img-16",
        title: "Harte Vocal",
        description:
          "Coral Harte Vocal no VIII Festival de Corais de Atenas no ano 2000.",
        date: "2000",
        images: [
          "/images/galeria/_fotos/gp7/d3.jpg",
          "/images/galeria/_fotos/gp7/d4.jpg",
          "/images/galeria/_fotos/gp7/d5.jpg",
          "/images/galeria/_fotos/gp7/d6.jpg",
          "/images/galeria/_fotos/gp7/d7.jpg",
          "/images/galeria/_fotos/gp7/d8.jpg",
        ],
      },
      {
        id: "img-17",
        title: "Harte Vocal",
        description:
          "Coral Harte Vocal na Sala Cecília Meireles em 14/12/2000.",
        date: "2000",
        images: [
          "/images/galeria/_fotos/gp8/d9.jpg",
          "/images/galeria/_fotos/gp8/e1.jpg",
        ],
      },
      {
        id: "img-18",
        title: "Harte Vocal",
        description:
          "Coral Harte Vocal na Igreja de N.S. da Glória do Outeiro em 07/11/2001.",
        date: "2001",
        images: [
          "/images/galeria/_fotos/gp9/e2.jpg",
          "/images/galeria/_fotos/gp9/e3.jpg",
        ],
      },
      {
        id: "img-19",
        title: "Concerto comemorativo",
        description:
          "Concerto comemorativo pelos 30 anos de regência de Solange Pinto Mendonça no Salão Leopoldo Miguez da Escola de Música da UFRJ com participação de José Vieira Brandão  em 24/11/2001.",
        date: "2001",
        images: [
          "/images/galeria/_fotos/gp10/e4.jpg",
          "/images/galeria/_fotos/gp10/e5.jpg",
          "/images/galeria/_fotos/gp10/e6.jpg",
          "/images/galeria/_fotos/gp10/e7.jpg",
          "/images/galeria/_fotos/gp10/e8.jpg",
          "/images/galeria/_fotos/gp10/e9.jpg",
          "/images/galeria/_fotos/gp10/f1.jpg",
        ],
      },
      {
        id: "img-20",
        title: "Concerto comemorativo",
        description:
          "Concerto comemorativo pelos 30 anos de regência de Solange Pinto Mendonça no Salão Leopoldo Miguez da Escola de Música da UFRJ em 24/11/2001.",
        date: "2001",
        images: [
          "/images/galeria/_fotos/gp11/f2.jpg",
          "/images/galeria/_fotos/gp11/f3.jpg",
          "/images/galeria/_fotos/gp11/f4.jpg",
          "/images/galeria/_fotos/gp11/f5.jpg",
          "/images/galeria/_fotos/gp11/f6.jpg",
        ],
      },
      {
        id: "img-21",
        title: "Lorenzo Fernandes",
        description:
          "Coral Lorenzo Fernandes no IX Febacor – Festival Bach de Corais em São Lourenço em 2001.",
        date: "2001",
        images: [
          "/images/galeria/_fotos/gp12/f7.jpg",
          "/images/galeria/_fotos/gp12/f8.jpg",
          "/images/galeria/_fotos/gp12/f9.jpg",
          "/images/galeria/_fotos/gp12/g1.jpg",
          "/images/galeria/_fotos/gp12/g2.jpg",
        ],
      },
      {
        id: "img-22",
        title: "Harte Vocal",
        description: "Harte Vocal em Campos em 28/7/2001.",
        date: "2001",
        imageUrl: "/images/galeria/_fotos/g3.jpg",
      },
      {
        id: "img-23",
        title: "Harte Vocal",
        description: "Coral Harte Vocal no CBM em 2001.",
        date: "2001",
        imageUrl: "/images/galeria/_fotos/g4.jpg",
      },
      {
        id: "img-24",
        title: "Harte Vocal",
        description: "Coral Harmonia na Capela de S. Conrado.",
        date: "",
        imageUrl: "/images/galeria/_fotos/g5.jpg",
      },
      {
        id: "img-25",
        title: "Harte Vocal",
        description: "Coral Harmonia.",
        date: "",
        imageUrl: "/images/galeria/_fotos/g6.jpg",
      },
      {
        id: "img-26",
        title: "Harte Vocal",
        description:
          "Coral Harte Vocal, Solange Pinto Mendonça e José Vieira Brandão ",
        date: "",
        imageUrl: "/images/galeria/_fotos/g7.jpg",
      },
      {
        id: "img-27",
        title: "Harte Vocal",
        description: "Coral Harte Vocal no Palácio de Cristal em Petrópolis.",
        date: "",
        imageUrl: "/images/galeria/_fotos/g8.jpg",
      },
      {
        id: "img-28",
        title: "Lorenzo Fernandes",
        description:
          "Coral Lorenzo Fernandes no Auditório do Conservatório Brasileiro de Música",
        date: "",
        imageUrl: "/images/galeria/_fotos/g9.jpg",
      },
      {
        id: "img-29",
        title: "Lorenzo Fernandes",
        description: "Coral Lorenzo Fernandes",
        date: "",
        imageUrl: "/images/galeria/_fotos/h1.jpg",
      },
      {
        id: "img-30",
        title: "Harte Vocal",
        description: "Coral Harte Vocal em São Lourenzo ",
        date: "2001",
        images: [
          "/images/galeria/_fotos/gp13/h2.jpg",
          "/images/galeria/_fotos/gp13/h3.jpg",
        ],
      },
      {
        id: "img-31",
        title: "Colégio Estadual Brigadeiro Schorcht",
        description:
          "Coral do Colégio Estadual Brigadeiro Schorcht na Sala Cecília Meireles ",
        date: "",
        imageUrl: "/images/galeria/_fotos/h4.jpg",
      },
      {
        id: "img-32",
        title: "Orfeão Carlos Gomes ",
        description: "Orfeão Carlos Gomes ",
        date: "",
        imageUrl: "/images/galeria/_fotos/h5.jpg",
      },
      {
        id: "img-33",
        title: "Solange Pinto Mendoça",
        description: "Solange Pinto Mendoça",
        date: "",
        imageUrl: "/images/galeria/_fotos/h6.jpg",
      },
      {
        id: "img-34",
        title: "Solange Pinto Mendoça",
        description:
          "Solange Pinto Mendonça e José Vieira Brandão na Sala Cecília Meireles ",
        date: "",
        imageUrl: "/images/galeria/_fotos/h7.jpg",
      },
      {
        id: "img-35",
        title: "Harte Vocal",
        description: "Coral Harte Vocal no SESC Tijuca  ",
        date: "",
        imageUrl: "/images/galeria/_fotos/h8.jpg",
      },
    ],
  },
  // {
  //   id: "folder-2",
  //   title: "Harte Vocal",
  //   date: "1987-1991",
  //   comment:
  //     "O início de uma linda jornada, Encontro de Coros em Brasília .",
  //   items: [
  //     {
  //       id: "img-4",
  //       title: "Harte Vocal",
  //       description:
  //         "Harte Vocal na Sala Cecília Meireles em 1987.",
  //       date: "1987",
  //       images: [
  //         "/images/galeria/_fotos/a5.jpg",
  //         "/images/galeria/_fotos/a6.jpg",
  //       ],
  //     },
  //     {
  //       id: "img-5",
  //       title: "Primeiro aniversário dos filhos",
  //       description:
  //         "Festa no quintal de casa com bolo caseiro e sorrisos sinceros.",
  //       date: "1971",
  //       images: [
  //         "/images/galeria/_fotos/gp1/a7.jpg",
  //         "/images/galeria/_fotos/gp1/a8.jpg",
  //       ],
  //     },
  //     {
  //       id: "img-6",
  //       title: "Encontro com José Vieira",
  //       description:
  //         "Coral Harte Vocal em julho de 1991 no Conservatório Brasileiro de Música em homenagem a José Vieira Brandão ",
  //       date: "1991",
  //       imageUrl:"/images/galeria/_fotos/a9.jpg",
  //     },
  //   ],
  // },
  // {
  //   id: "folder-3",
  //   title: "O Jardim & Tardes Especiais",
  //   date: "1986 — 2015",
  //   comment:
  //     "Flores, café fresquinho, reuniões dominicais e a dedicação única a cada cantinho do lar.",
  //   items: [
  //     {
  //       id: "img-7",
  //       title: "Cuidando das hortênsias",
  //       description:
  //         "O momento favorito da tarde entre as mudas de flores e a terra molhada.",
  //       date: "1992",
  //       imageUrl:"/images/galeria/_fotos/e3.jpg",
  //     },
  //     {
  //       id: "img-8",
  //       title: "Café da tarde de domingo",
  //       description:
  //         "A mesa posta com carinho para receber todos que chegavam sem pressa.",
  //       date: "2004",
  //       imageUrl:"/images/galeria/_fotos/f3.jpg",
  //     },
  //     {
  //       id: "img-9",
  //       title: "Com os netos no jardim",
  //       description:
  //         "Contando histórias do passado sob a copa da grande árvore.",
  //       date: "2012",
  //       imageUrl:"/images/galeria/_fotos/g3.jpg",
  //     },
  //   ],
  // },
];

export const galleryItems: GalleryItem[] = galleryFolders.flatMap(
  (folder) => folder.items,
);

export const memorialAudios: AudioItem[] = [
  // {
  //   id: "audio-500anos-1",
  //   title: "CD 500 anos de Música Coral",
  //   speaker: "Acervo memorial",
  //   date: "",
  //   duration: "38:17",
  //   comment:
  //     "CD 500 anos de Música Coral do Orfeão Carlos Gomes, coral do Instituto Superior de Educação do Rio de Janeiro, gravado em 2000.",
  //   audioUrl: "/images/galeria/_audio/500Anos_Audio1.mp4",
  // },
  // {
  //   id: "audio-01",
  //   title: "Lasciate mi morire (C. Monteverdi)",
  //   date: "",
  //   duration: "1:45",
  //   speaker: "Acervo musical",
  //   comment: "Uma lembrança preservada em áudio.",
  //   soundcloudUrl: "https://soundcloud.com/legado-solange/track-1-1?in=legado-solange/sets/comemoracao-dos-30-anos-de&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
  // },
  // {
  //   id: "audio-02",
  //   title: "Sometimes I feel like a motherless child (N. Spiritual - Arr. Pamela",
  //   date: "",
  //   duration: "4:28",
  //   speaker: "Acervo musical",
  //   comment: "Uma lembrança preservada em áudio.",
  //   soundcloudUrl: "https://soundcloud.com/legado-solange/track-2-2?in=legado-solange/sets/comemoracao-dos-30-anos-de&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
  // },{
  //   id: "audio-03",
  //   title: "My funny valentine (Rodgers e Hart - Arr. Kirby Shaw)",
  //   date: "",
  //   duration: "2:53",
  //   speaker: "Acervo musical",
  //   comment: "Uma lembrança preservada em áudio.",
  //   soundcloudUrl: "https://soundcloud.com/legado-solange/track-3-3?in=legado-solange/sets/comemoracao-dos-30-anos-de&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
  // },{
  //   id: "audio-04",
  //   title: "Explode Coração (Gonzaguinha - Arr. Solange Pinto Mendonça)",
  //   date: "",
  //   duration: "4:44",
  //   speaker: "Acervo musical",
  //   comment: "Uma lembrança preservada em áudio.",
  //   soundcloudUrl: "https://soundcloud.com/legado-solange/track-4-4?in=legado-solange/sets/comemoracao-dos-30-anos-de&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
  // },{
  //   id: "audio-05",
  //   title: "Tambatajá (Waldemar Henrique - Arr. Nilda Miranda)",
  //   date: "",
  //   duration: "2:16",
  //   speaker: "Acervo musical",
  //   comment: "Uma lembrança preservada em áudio.",
  //   soundcloudUrl: "https://soundcloud.com/legado-solange/track-5-5?in=legado-solange/sets/comemoracao-dos-30-anos-de&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
  // },{
  //   id: "audio-06",
  //   title: "Música Porquê (Péricles Cavalcante - Arr. Samuel Kerr)",
  //   date: "",
  //   duration: "1:57",
  //   speaker: "Acervo musical",
  //   comment: "Uma lembrança preservada em áudio.",
  //   soundcloudUrl: "https://soundcloud.com/legado-solange/track-6-6?in=legado-solange/sets/comemoracao-dos-30-anos-de&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
  // },
  // {
  //   id: "audio-07",
  //   title: "Maria, Maria (Milton Nascimento e Fernando Brant - Arr. José Pedro",
  //   date: "",
  //   duration: "2:07",
  //   speaker: "Acervo musical",
  //   comment: "Uma lembrança preservada em áudio.",
  //   soundcloudUrl: "https://soundcloud.com/legado-solange/track-7-7?in=legado-solange/sets/comemoracao-dos-30-anos-de&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
  // },
  // {
  //   id: "audio-08",
  //   title: "Quadrilha (José Vieira Brandão)",
  //   date: "",
  //   duration: "2:16",
  //   speaker: "Acervo musical",
  //   comment: "Uma lembrança preservada em áudio.",
  //   soundcloudUrl: "https://soundcloud.com/legado-solange/track-8-8?in=legado-solange/sets/comemoracao-dos-30-anos-de&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
  // },
  // {
  //   id: "audio-09",
  //   title: "Engenho Novo (Folclore Alagoano - Arr. José Vieira Brandão)",
  //   date: "",
  //   duration: "1:55",
  //   speaker: "Acervo musical",
  //   comment: "Uma lembrança preservada em áudio.",
  //   soundcloudUrl: "https://soundcloud.com/legado-solange/track-9-9?in=legado-solange/sets/comemoracao-dos-30-anos-de&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
  // },
  // {
  //   id: "audio-010",
  //   title: "Lua, lua, lua (Esther Scliar e Lucia Candall)",
  //   date: "",
  //   duration: "1:51",
  //   speaker: "Acervo musical",
  //   comment: "Uma lembrança preservada em áudio.",
  //   soundcloudUrl: "https://soundcloud.com/legado-solange/track-10-10?in=legado-solange/sets/comemoracao-dos-30-anos-de&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
  // },
  // {
  //   id: "audio-011",
  //   title: "Climb'in up the mountain (N. Spiritual)",
  //   date: "",
  //   duration: "2:30",
  //   speaker: "Acervo musical",
  //   comment: "Uma lembrança preservada em áudio.",
  //   soundcloudUrl: "https://soundcloud.com/legado-solange/track-11-11?in=legado-solange/sets/comemoracao-dos-30-anos-de&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
  // },
  // {
  //   id: "audio-012",
  //   title: "Valsa de uma cidade (Antônio Maria e Ismael Neto - Arr. Solange",
  //   date: "",
  //   duration: "1:50",
  //   speaker: "Acervo musical",
  //   comment: "Uma lembrança preservada em áudio.",
  //   soundcloudUrl: "https://soundcloud.com/legado-solange/track-12-12?in=legado-solange/sets/comemoracao-dos-30-anos-de&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
  // },
  // {
  //   id: "audio-013",
  //   title: "Canide Ioune (Heitor Villa-Lobos)",
  //   date: "",
  //   duration: "2:10",
  //   speaker: "Acervo musical",
  //   comment: "Uma lembrança preservada em áudio.",
  //   soundcloudUrl: "https://soundcloud.com/legado-solange/track-13-13?in=legado-solange/sets/comemoracao-dos-30-anos-de&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
  // },
  // {
  //   id: "audio-014",
  //   title: "Lasciate mi morire (C. Monteverdi)",
  //   date: "",
  //   duration: "2:31",
  //   speaker: "Acervo musical",
  //   comment: "Uma lembrança preservada em áudio.",
  //   soundcloudUrl: "https://soundcloud.com/legado-solange/track-14-14?in=legado-solange/sets/comemoracao-dos-30-anos-de&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
  // },
  // {
  //   id: "audio-015",
  //   title: "Venid a sospirar (Anônimo Português - Séc XVI)",
  //   date: "",
  //   duration: "1:34",
  //   speaker: "Acervo musical",
  //   comment: "Uma lembrança preservada em áudio.",
  //   soundcloudUrl: "https://soundcloud.com/legado-solange/track-15-15?in=legado-solange/sets/comemoracao-dos-30-anos-de&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
  // },
  // {
  //   id: "audio-016",
  //   title: "Tourdion (Renascença Francesa - Anônimo)",
  //   date: "",
  //   duration: "1:27",
  //   speaker: "Acervo musical",
  //   comment: "Uma lembrança preservada em áudio.",
  //   soundcloudUrl: "https://soundcloud.com/legado-solange/track-16-16?in=legado-solange/sets/comemoracao-dos-30-anos-de&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
  // },
  // {
  //   id: "audio-017",
  //   title: "Tzena (Folclore Israelita)",
  //   date: "",
  //   duration: "2:22",
  //   speaker: "Acervo musical",
  //   comment: "Uma lembrança preservada em áudio.",
  //   soundcloudUrl: "https://soundcloud.com/legado-solange/track-17-17?in=legado-solange/sets/comemoracao-dos-30-anos-de&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
  // },
  // {
  //   id: "audio-018",
  //   title: "Canoeiro (Dorival Caymmi - Arr. Lucília Guimarães Villa-Lobos)",
  //   date: "",
  //   duration: "1:34",
  //   speaker: "Acervo musical",
  //   comment: "Uma lembrança preservada em áudio.",
  //   soundcloudUrl: "https://soundcloud.com/legado-solange/track-18-18?in=legado-solange/sets/comemoracao-dos-30-anos-de&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
  // },
];

export const memorialAlbums: MemorialAlbum[] = [
  {
    id: "album1",
    title: "CD “500 Anos de Música Coral Brasileira”",
    speaker: "",
    date: "2000",
    comment:
      "A diversidade, as cores, a exuberância da Natureza. O mar, as montanhas, as florestas. Um povo moreno que jamais perde a esperança de dias melhores.Antes que tudo se perca, precisamos reinventar o Brasil, conhece-lo de verdade, ouvir suas histórias, suas canções.Para isso, nada melhor do que o Canto Coral alma sonora desse imenso país romântico, sensível, em constante estado de poesia para representar a meiguice e a grandeza de nossa gente.Conheça o Brasil! Ele cabe inteirinho no CD do Orfeão Carlos Gomes!",
    playlistUrl:
      "https://soundcloud.com/legado-solange/sets/500-anos-de-musica-coral?utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
    coverImage: "/images/galeria/_audio/alb_1.jpg",
    tracks: [
      {
        id: "musica-1",
        title: "Hino Nacional Brasileiro ",
        url: "https://soundcloud.com/legado-solange/1-hino-nacional-brasileiro-letra-osorio-duque-estrada-musica-francisco-manuel-da-silva-1?in=legado-solange/sets/500-anos-de-musica-coral&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
      },
    ],
  },

  {
    id: "album2",
    title: "Gravado ao vivo",
    speaker: "",
    date: "2003",
    comment:
      "Gravado ao vivo na Igreja da Candelária em 28/9/2003. Corais participantes: Coro Feminino José Vieira Brandão, regência Solange Pinto Mendonça (faixas 1 e 2); Coral do Centro Educacional de Niterói, regência de Ermano Soares de Sá (faixas 3 e 4); Coral Jovem Pro-Arte, regência Julio Moretzohn (faixa 5 e 6); Coral Lorenzo Fernandes, regência Solange Pinto Mendonça (faixas 7 e 8); Grupo Laetare, regência Ermano Soares de Sá (faixas 9 e 10); Coral Canto em Canto, regência Elza Lakschevitz; Coral Harte Vocal, regência Solange Pìnto Mendonça (Faixas 13 e 14). Todos os corais (faixa 15)",
    playlistUrl:
      "https://soundcloud.com/legado-solange/sets/encontro-de-corais-homenagem?utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
    coverImage: "/images/galeria/_audio/alb_2.jpg",
    tracks: [
      {
        id: "musica-1",
        title: "Canção de Itabira",
        url: "https://soundcloud.com/legado-solange/1-cancao-de-itabira-jose-vieira-brandao-e-carlos-drummond-de-andrade-1?in=legado-solange/sets/encontro-de-corais-homenagem&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
      },
    ],
  },
  {
    id: "album3",
    title:
      "Repertório que apresentou no Concurso Internacional de Corais de Atenas",
    speaker: "",
    date: "2000",
    comment:
      "Cantando o repertório que apresentou no Concurso Internacional de Corais de Atenas. Este CD não tem finalidade comercial e foi concebido om base na gravação realizada no concerto do Coral Harte Vocal na Sala Cecília Meireles em 14/12/2000. Com o objetivo de registro do evento, forma mantidos os ruídos do ambiente, as participações das crianças da plateia nas palmas do Sabiá e a maravilhosa acústica daquela sala de concertos",
    playlistUrl:
      "https://soundcloud.com/legado-solange/sets/harte-vocal?utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
    coverImage: "/images/galeria/_audio/alb_3.jpg",
    tracks: [
      {
        id: "musica-1",
        title: "Ave Maria",
        url: "https://soundcloud.com/legado-solange/1-ave-maria-javier-busto-1?in=legado-solange/sets/harte-vocal&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
      },
    ],
  },
  {
    id: "album4",
    title: "Concerto gravado ao vivo no Salão Leopoldo Miguez",
    speaker: "",
    date: "2001",
    comment:
      "Concerto gravado ao vivo no dia 24/11/2001 no Salão Leopoldo Miguez, realizado como parte das comemorações dos 30 anos de regência coral de Solange Pinto Mendonça contando com a participação dos integrantes e ex-integrantes do seus corais. Mais de uma centena de cantores participaram desta gravação. CD comemorativo - sem objetivos comerciais.",
    playlistUrl:
      "https://soundcloud.com/legado-solange/sets/comemoracao-dos-30-anos-de-2?utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
    coverImage: "/images/galeria/_audio/alb_4.jpg",
    tracks: [
      {
        id: "musica-1",
        title: "Locutor",
        url: "https://soundcloud.com/legado-solange/1abf4670-c38c-4a25-b11c-c7d8773e7c15?in=legado-solange/sets/comemoracao-dos-30-anos-de-2&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
      },
    ],
  },
  {
    id: "album5",
    title: "Concerto gravado ao vivo no Outeiro da Glória",
    speaker: "",
    date: "2001",
    comment:
      "Concerto gravado ao vivo no Outeiro da Glória no dia 07/11/2001, realizado como parte das comemorações dos 30 anos de regência de Solange Pinto Mendonça. Participaram da gravação o Coro de Cãmara Vocalis - CBM Tijuca, regido por Solange Pinto Mendonça; o Conjunto de Flautas, regido por Valéria Mendonça; e o Coral Harte Vocal, regido por Solange Pinto Mendonça. CD Comemorativo - Sem objetivo comercial.",
    playlistUrl:
      "https://soundcloud.com/legado-solange/sets/comemoracao-dos-30-anos-de-1?utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
    coverImage: "/images/galeria/_audio/alb_5.jpg",
    tracks: [
      {
        id: "musica-1",
        title: "Lasciate mi morire",
        url: "https://soundcloud.com/legado-solange/7e73673a-280b-4125-8669-ec6064f4eca3?in=legado-solange/sets/comemoracao-dos-30-anos-de-1&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
      },
    ],
  },
  {
    id: "album6",
    title:
      "Concerto gravado ao vivo no Auditório do Conservatório Brasileiro de Música",
    speaker: "",
    date: "2001",
    comment:
      "Concerto gravado ao vivo no Auditório do Conservatório Brasileiro de Música no dia 01/10/2001, realizado como parte das comemorações dos 30 anos de regência coral de Solange Pinto Mendonça. Participaram da gravação: o Coro de Câmara Vocalis - CBM Tijuca, regido por Solange Pinto Mendonça; o Orfeão Carlos Gomes - ISERJ, regido por Solange Pinto Mendonça; e o Coral Lorenzo Fernandes - CBM Centro, regido por Solange Pinto Mendonça. CD Comemorativo - Sem objetivo comercial.",
    playlistUrl:
      "https://soundcloud.com/legado-solange/sets/comemoracao-dos-30-anos-de?utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
    coverImage: "/images/galeria/_audio/alb_6.jpg",
    tracks: [
      {
        id: "musica-1",
        title: " Lasciate mi morire (C. Monteverdi)",
        url: "https://soundcloud.com/legado-solange/track-1-1?in=legado-solange/sets/comemoracao-dos-30-anos-de&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
      },
    ],
  },
  {
    id: "album7",
    title:
      "LP gravado pela Fundação Nacional de Arte",
    speaker: "",
    date: "1983",
    comment:
      "LP gravado em 1983 pela Fundação Nacional de Arte (Funarte).Produção: Funarte Supervisão: Edino Krieger Coordenação:Nestor de Holanda Cavalcanti Técnico de gravação: Toninho Barbosa Estúdio: Sono-Viso Rio de Janeiro 1982Edição: Departamento de Editoração da Funarte Projeto Gráfico: Paula Nogueira",
    playlistUrl:
      "https://soundcloud.com/legado-solange/sets/coral-harmonia?utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
    coverImage: "/images/galeria/_audio/alb_7.jpg",
    tracks: [
      {
        id: "musica-1",
        title: "A Velha Cotó (Francisco Mignone)",
        url: "https://soundcloud.com/legado-solange/1-a-velha-coto-francisco-mignone-127-1?in=legado-solange/sets/coral-harmonia&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
      },
    ],
  },
  {
    id: "album8",
    title:
      "Concerto na Sala Cecília Meireles",
    speaker: "",
    date: "1995",
    comment:
      "Inicialmente, o concerto na Sala Cecília Meireles foi gravado apenas como forma de registro, muito embora já houvesse a intenção latente de buscar o lançamento do primeiro CD do Coral. O resultado final do concerto e da gravação entusiasmou a todos nós. Havia também o compromisso de comemorar de forma significativa as bodas de prata da Solange com a regência coral. Somaram-se o entusiasmo e a obrigação, resultando na realização de um sonho conjunto como, aliás, são nossas vozes. O CD foi concebido sem retoques ou maquiagens, de forma autêntica, ao vivo, com todos os ruídos do ambiente. Apesar de tudo, o canto coral continua vivo graças a pessoas como Solange. Ass. Harte Vocal. Concerto gravado ao vivo em 04/8/1995 na Sala Cecília Meireles. Integrantes: Soprano - Carla Lourenço, Daniele Castro, Débora Campos, Flaise Miranda, Luciana Caiado, Nancy Nonato, Tânia Lopes, Vera Lúcia Melo. Contraltos - Ana Cristina Nunes, Célia Silva, Cristiane Lacerda, Érica Campos, Fabíola Farias, Jacilene Eller, Leonor Cardoso, Márcia Leal, Sueli Nonato, Sandra Márcia Carvalho. Tenores - Antônio Lyrio, Eduardo Carvalho, Márcio Monteiro, Jair Dias, Marcelo Duque Estrada, Paulo José da Costa, Renato Selvini. Baixos - Carlos Eduardo Castro, Leandro Oliveira, Luiz Otávio Vogel, Marcos Maselli, Nilton dos Santos.",
    playlistUrl:
      "https://soundcloud.com/legado-solange/sets/harte-vocal-ao-vivo-na-sala?utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
    coverImage: "/images/galeria/_audio/alb_8.jpg",
    tracks: [
      {
        id: "musica-1",
        title: "Calme des nuits (C. Saint-Saëns)",
        url: "https://soundcloud.com/legado-solange/7ab5bf2c-c729-4298-8ae7-5d3603e3b323?in=legado-solange/sets/harte-vocal-ao-vivo-na-sala&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
      },
    ],
  },
];

export const memorialVideos: VideoItem[] = [
  {
    id: "video-1",
    title: "Harte Vocal – Série Vesperal",
    date: "04 de agosto de 1995",
    youtubeId: "tBpbEM2j1-U",
    comment:
      "Concerto do Coral Harte Vocal na Sala Cecília Meireles – Rio de Janeiro (Vídeo convertido de VHS) ",
  },
  {
    id: "video-2",
    title: "Concerto Comemorativo dos 10 anos do Coral Harte Vocal",
    date: "29 de novembro de 1998",
    youtubeId: "toxGVXsD55E",
    comment:
      "Concerto realizado no dia 29 de novembro de 1998 às 18h na Sala Cecília Meireles. Vídeo convertido de VHS.",
  },
  {
    id: "video-3",
    title: "Coral Harte Vocal na Grécia - Arbole, Arbole",
    date: "outubro de 2000",
    youtubeId: "7tm8fecjby8",
    comment:
      "Apresentação do Coral Harte Vocal no Festival Internacional de Corais de Atenas em outubro de 2000. Música: Arbole, Arbole (Miguel Letelier)",
  },
  {
    id: "video-4",
    title: "Coral Harte Vocal na Grécia - Embraceable you",
    date: "outubro de 2000",
    youtubeId: "7tm8fecjby8",
    comment:
      "Apresentação do Coral Harte Vocal no Festival Internacional de Corais de Atenas em outubro de 2000. Música: Embraceable you (George Gershwin / Ira Gershwin - Arr. Teena Chinn )",
  },
  {
    id: "video-5",
    title: "Coral Harte Vocal - Sala Cecília Meireles",
    date: "14 de dezembro de 2000 ",
    youtubeId: "oIlIvd-gzEw",
    comment:
      "Concerto realizado em 14 de dezembro de 2000 na Sala Cecília Meireles, cantando o repertório que apresentou no Festival Internacional de Corais de Atenas.",
  },
  {
    id: "video-6",
    title: "Concerto comemorativo dos 15 anos do Coral Harte Vocal",
    date: "2004",
    youtubeId: "dPgKipFkc2U",
    comment:
      "Concerto comemorativo dos 15 anos do Coral Harte Vocal realizado no Clube Naval do Rio de Janeiro em 2004. Vídeo convertido de VHS.",
  },
  {
    id: "video-7",
    title: "Coro de Câmara Vocalis - Não dá mais pra segurar (Explode Coração)",
    date: "18 de agosto de 2004",
    youtubeId: "O187uCGBnp4",
    comment:
      "Encontro de Corais no BNDES em 18/8/2004. Música: Não dá mais pra segurar (Explode Coração) (Gonzaguinha - Arr.: Solange Pinto Mendonça). Gravação: LR Produções & Eventos (original em DVD)",
  },
  {
    id: "video-8",
    title: "Coro de Câmara Vocalis - Sometimes I fell like a motherless child ",
    date: "18 de agosto de 2004",
    youtubeId: "Mwmq2Yq0wgk",
    comment:
      "Encontro de Corais no BNDES em 18/8/2004. Música: Sometimes I fell like a motherless child (Negro Spirituals - Arr.: Pamela Baskin-Watson). Gravação: LR Produções & Eventos (original em DVD)",
  },
  {
    id: "video-9",
    title: "Coro de Câmara Vocalis - My funny valentine",
    date: "18 de agosto de 2004",
    youtubeId: "lRvjoRiijkI",
    comment:
      "Encontro de Corais no BNDES em 18/8/2004. Música: My funny valentine (Richard Rodgers e Lorentz Hart - Arr.: Kirby Shaw). Gravação: LR Produções & Eventos (original em DVD)",
  },
  {
    id: "video-10",
    title: "Coro de Câmara Vocalis - La Blanche Neige",
    date: "18 de agosto de 2004",
    youtubeId: "9ZMYBts18XA",
    comment:
      "Encontro de Corais no BNDES em 18/8/2004. Música: La Blanche Neige (Francis Poulenc e Guillaume Apollinaire). Gravação: LR Produções & Eventos (original em DVD)",
  },
  {
    id: "video-11",
    title: "Coro de Câmara Vocalis - Lasciate mi morire",
    date: "18 de agosto de 2004",
    youtubeId: "1Q_qSEwZ94c",
    comment:
      "Encontro de Corais no BNDES em 18/8/2004. Música: Lasciate mi morire (Claudio Monteverdi). Gravação: LR Produções & Eventos (original em DVD)",
  },
  {
    id: "video-12",
    title: "Encontro dos Corais de Solange Pinto Mendonça",
    date: "07 de julho de 2007",
    youtubeId: "v823D-Zn3Kg",
    comment:
      "Encontro entre os Coral Lorenzo Fernandes, Coro de Câmara Vocalis, Coro Feminino José Vieira Brandão e Coral Harte Vocal no Recreio dos Anciãos em 07 de julho de 2007.",
  },
  {
    id: "video-13",
    title:
      "Concerto comemorativo dos 40 anos de regência de Solange Pinto Mendonça",
    date: "03 de dezembro de 2011",
    youtubeId: "lbwXO1yz-Fk",
    comment:
      "Concerto comemorativo dos 40 anos de regência de Solange Pinto Mendonça, realizado em 03 de dezembro de 2011 no Salão Leopoldo Miguez da Escola de Música da UFRJ.",
  },
  {
    id: "video-14",
    title: "Coro de Câmara Vocalis na ASA ",
    date: "03 de dezembro de 2015",
    youtubeId: "gHldM_iC5fo",
    comment:
      "Concerto do Coro de Câmara Vocalis na Associação Scholem Aleichem (ASA) em 03 de outubro de 2015.",
  },
];

export const stories: Story[] = [
  {
    id: "story-1",
    title: "A trajetória de Solange Pinto Mendonça",
    author: "CASTRO, V. W.; KROGER, M. M.",
    date: "2022",
    summary:
      "A trajetória de Solange Pinto Mendonça nos Concursos de Corais do Jornal do Brasil: construção da excelência no canto coral carioca. Trabalho de conclusão de Curso (TCC) – Universidade Federal da Bahia, Curso de Especialização em Regência Coral",
    image: "/images/documentos/doc1.png",
    url: "https://drive.google.com/file/d/1Ytq1LsIKonrUYyHSNRGxW44rajcgkMBO/view?usp=sharing",
  },
  {
    id: "story-2",
    title: "Caderno de planejamento",
    author: "CASTRO, V. W.",
    date: "2023",
    summary:
      "Caderno de planejamento: testemunho da prática docente de uma professora de música no Estado da Guanabara em 1970. In: CONGRESSO NACIONAL DA ABEM, XXVI, 2023, Ouro Preto/MG.  Anais... Ouro Preto/MG, 2023.",
    image: "/images/documentos/doc2.png",
    url: "https://drive.google.com/file/d/1zZcqB0EOJRC7pCiH_kWjkkszA8RpXb2S/view?usp=sharing",
  },
  {
    id: "story-3",
    title: "O arquivo pessoal de Solange Pinto Mendonça",
    author: "CASTRO, V. W. ",
    date: "2023",
    summary:
      "O arquivo pessoal de Solange Pinto Mendonça e a memória do canto coral brasileiro. In: IV Seminário do Grupo de Pesquisa Educação de Mulheres nos séculos XIX e XX: II Encontro do Grupo de Pesquisa Arquivos Pessoais, Patrimônio e Educação, 2023, Rio de Janeiro. Anais IV Seminário do Grupo de Pesquisa Educação de Mulheres nos séculos XIX e XX: II Encontro do Grupo de Pesquisa Arquivos Pessoais, Patrimônio e Educação. Fortaleza: EdUECE, 2023. p. 255-255.",
    image: "/images/documentos/doc3.png",
    url: "https://drive.google.com/file/d/1epAcreppO1VcWTv8sShl_sOW8d4GRM3u/view?usp=sharing",
  },
  {
    id: "story-4",
    title: "A trajetória de Solange Pinto Mendonça",
    author: "CASTRO, V. W.; KROGER, M. M.",
    date: "2025",
    summary:
      "A trajetória de Solange Pinto Mendonça nos Concursos de Corais do Jornal do Brasil: construção da excelência no canto coral carioca. In: GARBUIO, R. L.; BRANDÃO, J. M. V. (Org.). Um panorama coral brasileiro: reflexões sobre a prática na atualidade. 1ed.Salvador: EDUFBA, 2025, v. , p. 133-150.Observação: Este capítulo corresponde ao TCC apresentado ao curso de especialização em Regência Coral da UFBA com algumas alterações.",
    image: "/images/documentos/doc4.png",
    url: "https://repositorio.ufba.br/bitstream/ri/43552/1/um-panorama-coral-brasileiro-RI.pdf",
  },
];

export const initialTributes: Tribute[] = [
  {
    id: "tribute-1",
    author: "Margaret Hart",
    message:
      "Sua bondade continua presente em cada história que compartilhamos.",
    createdAt: "20 de março de 2026",
  },
  {
    id: "tribute-2",
    author: "Thomas Reed",
    message:
      "Sempre lembraremos do cuidado, da calma e da alegria que Eleanor levava consigo.",
    createdAt: "28 de março de 2026",
  },
];

export const recentUpdates: RecentUpdate[] = [
  {
    type: "tributo",
    title: "Novo tributo publicado por Helen",
    date: "2 de abril de 2026",
  },
  {
    type: "fotografia",
    title: "Nova fotografia adicionada à galeria",
    date: "30 de março de 2026",
  },
  {
    type: "historia",
    title: "Nova história: Domingos em família",
    date: "2 de abril de 2026",
  },
];

export const remembranceDays: RemembranceDay[] = [
  {
    label: "Aniversário",
    date: "14 de maio",
    description: "Um dia para celebrar a vida e as histórias que ficaram.",
  },
  {
    label: "Aniversário de falecimento",
    date: "18 de março",
    description: "Um dia de lembrança e carinho.",
  },
  {
    label: "Dia especial da família",
    date: "12 de outubro",
    description: "Uma tradição importante para os encontros da família.",
  },
];

export const documentDivisions: DocumentDivision[] = [
  {
    id: "cartazes",
    title: "Cartazes de concertos",
    description:
      "Cartazes, panfletos e programas originais de apresentações musicais, recitais e concertos marcantes.",
    dateRange: "",
    items: [
      {
        id: "doc-cartaz-1",
        title: "Encontro com a Harte e a Unirio.",
        description: "I Encontro com a Harte e a Unirio em 18/10/1990.",
        date: "18/10/1990",
        category: "cartazes",
        notes: "",
        imageUrl: "/images/galeria/_cartazes/A1.jpg",
      },
      {
        id: "doc-cartaz-2",
        title: "Concerto do Coral Harte Vocal no Museu Villa-Lobos ",
        description:
          "Concerto do Coral Harte Vocal no Museu Villa-Lobos em 25/9/1993.",
        date: "25/9/1993",
        category: "cartazes",
        notes: "",
        imageUrl: "/images/galeria/_cartazes/A2.jpg",
      },
      {
        id: "doc-cartaz-3",
        title:
          "Participação do Coral Harte Vocal na série “Pérolas e Corais” do Centro Cultural Banco do Brasil",
        description:
          "A apresentação foi intitulada “Pérolas e Corais: Francis Hime e Coral Harte Vocal – Fantasia Carioca”",
        date: "26/3/1996",
        category: "cartazes",
        notes: "A apresentação aconteceu em dois horários: 12h30 e 18h30.",
        images: [
          "/images/galeria/_cartazes/A3a.jpg",
          "/images/galeria/_cartazes/A3b.jpg",
          "/images/galeria/_cartazes/A3c.jpg",
          "/images/galeria/_cartazes/A3d.jpg",
        ],
      },
      {
        id: "doc-cartaz-4",
        title:
          "Concerto de 10 anos do Coral Harte Vocal, realizado na Sala Cecília Meireles.",
        description:
          "Concerto de 10 anos do Coral Harte Vocal, realizado na Sala Cecília Meireles, em 29/11/1998.",
        date: "29/11/1998",
        category: "cartazes",
        notes: "",
        imageUrl: "/images/galeria/_cartazes/A4.jpg",
      },
      {
        id: "doc-cartaz-5",
        title: "Concerto em comemoração aos 40 anos de regência.",
        description:
          "Realizado em 03/12/2011 no Salão Leopoldo Miguez da Escola de Música da UFRJ.",
        date: "29/11/1998",
        category: "cartazes",
        notes: "40 anos de regência de Solange Pinto Mendonça",
        imageUrl: "/images/galeria/_cartazes/A5.jpg",
      },
      {
        id: "doc-cartaz-6",
        title: "Concerto do Coral Harmonia",
        description:
          "Concerto do Coral Harmonia no Auditório do CT (Bloco A) em 25/4 ",
        date: "25/4 ",
        category: "cartazes",
        notes: "",
        imageUrl: "/images/galeria/_cartazes/A6.jpg",
      },
      {
        id: "doc-cartaz-7",
        title: "Concerto do Harte Vocal na Sala Sidney Müller ",
        description:
          "Concerto do Harte Vocal na Sala Sidney Müller na Funarte em 29/8 ",
        date: "29/8  ",
        category: "cartazes",
        notes: "",
        imageUrl: "/images/galeria/_cartazes/A7.jpg",
      },
      {
        id: "doc-cartaz-8",
        title: "Apresentação do Coral Harte Vocal no projeto Som Vocal",
        description:
          "Apresentação do Coral Harte Vocal no projeto Som Vocal no Rio Jazz Club em 01/10 ",
        date: "01/10",
        category: "cartazes",
        notes: "",
        imageUrl: "/images/galeria/_cartazes/A8.jpg",
      },
      {
        id: "doc-cartaz-9",
        title: "Apresentação do Coral Harte Vocal no projeto Humaitá Canta",
        description:
          "Apresentação do Coral Harte Vocal no projeto Humaitá Canta, no Espaço Cultural Sérgio Porto, em 22/9 ",
        date: "22/9 ",
        category: "cartazes",
        notes: "",
        images: [
          "/images/galeria/_cartazes/A9a.jpg",
          "/images/galeria/_cartazes/A9b.jpg",
        ],
      },
      {
        id: "doc-cartaz-10",
        title: "Concerto do Coral Harte Vocal",
        description: "Concerto do Coral Harte Vocal na Sala Cecília Meireles ",
        date: "04/8",
        category: "cartazes",
        notes: "",
        imageUrl: "/images/galeria/_cartazes/B1.jpg",
      },
      {
        id: "doc-cartaz-11",
        title: "Participação do Coral Harte Vocal no Festival Villa-Lobos",
        description:
          "Participação do Coral Harte Vocal no Festival Villa-Lobos em 17/11 na Sala Cecília Meireles",
        date: "17/11",
        category: "cartazes",
        notes: "",
        imageUrl: "/images/galeria/_cartazes/B2.jpg",
      },
    ],
  },
  {
    id: "convites",
    title: "Certificados",
    description:
      "Convites solenes, celebrações em família e marcos acadêmicos guardados com afeto.",
    dateRange: "",
    items: [
      {
        id: "doc-convite-1",
        title: "Participação do Coral Harmonia no Projeto Corais ",
        description:
          "Participação do Coral Harmonia no Projeto Corais promovido pelo Departamento de Assuntos Culturais da Secretaria de Educação e Cultura do Governo do Estado do Rio de Janeiro .",
        date: "11/11/1972",
        category: "certificados",
        notes: "",
        imageUrl: "/images/galeria/_certificados/A1.jpg",
      },
      {
        id: "doc-convite-9",
        title: "Harmonia no Carmela Dutra",
        description:
          "Participação do Conjunto Harmonia na Semana de Aniversário da Escola Normal Carmela Dutra .",
        date: "18/6/1975",
        category: "convites",
        notes: "",
        imageUrl: "/images/galeria/_certificados/A1a.jpg",
      },
      {
        id: "doc-convite-10",
        title: "Harmonia na Semana da Música",
        description:
          "Participação do Conjunto de Flauta Doce “Harmonia” na XXVIII Semana da Música.",
        date: "23/10/1975",
        category: "convites",
        notes: "",
        imageUrl: "/images/galeria/_certificados/A1b.jpg",
      },
      {
        id: "doc-convite-11",
        title: "Coral Harmonia em Encontro de Corais",
        description:
          "Participação do Coral Harmonia no Primeiro Encontro de Corais do Rio de Janeiro.",
        date: "13/4/1976",
        category: "convites",
        notes: "",
        imageUrl: "/images/galeria/_certificados/A1c.jpg",
      },
      {
        id: "doc-convite-2",
        title: "Participação do Coral do C. E. Brigadeiro Schorcht",
        description:
          "Participação do Coral do C. E. Brigadeiro Schorcht no II Encontro de Corais promovido pelo Colégio Estadual Gomes Freire de Andrade.",
        date: " em 30/5/1981",
        category: "certificados",
        notes: "",
        imageUrl: "/images/galeria/_certificados/A2.jpg",
      },
      {
        id: "doc-convite-3",
        title: "Participação no II Painel Funarte de Regência Coral",
        description:
          "Participação de Solange Pinto Mendonça no II Painel Funarte de Regência Coral, promovido pelo Projeto Villa-Lobos do Instituto Nacional de Música e realizado em Brasília (DF).  ",
        date: "7 e 12/6/1982",
        category: "convites",
        notes: "",
        imageUrl: "/images/galeria/_certificados/A3.jpg",
      },
      {
        id: "doc-convite-4",
        title: "Moção recebida pelo Coral",
        description:
          "Moção recebida pelo Coral do C. E. Brigadeiro Schorcht proposta pelo Vereador Moacyr Bastos e aprovada pela mesa diretora da Câmara Municipal do Rio de Janeiro. ",
        date: "27/8/1982",
        category: "convites",
        notes: "",
        imageUrl: "/images/galeria/_certificados/A4.jpg",
      },
      {
        id: "doc-convite-5",
        title: "Certificado atribuído a Solange",
        description:
          "Certificado atribuído a Solange Pinto Mendonça por sua atuação no “Treinamento para Regentes” promovido pelo Orfeão de Santa Cecília – Centro de Cultura de Campos e pela Prefeitura Municipal de Campos entre os dias .",
        date: "11, 12 e 13/11/1982",
        category: "convites",
        notes: "",
        imageUrl: "/images/galeria/_certificados/A5.jpg",
      },
      {
        id: "doc-convite-6",
        title: "Participação do Coral Harte Vocal",
        description:
          "Participação do Coral Harte Vocal no III Encontro de Corais promovido pelo SESC – Três Rios.",
        date: "13/9/1992",
        category: "convites",
        notes: "",
        imageUrl: "/images/galeria/_certificados/A6.jpg",
      },
      {
        id: "doc-convite-7",
        title: "Participação de Solange na condição de regente",
        description:
          "Participação de Solange Pinto Mendonça, na condição de regente do Coral Harte Vocal, no Encontro de Corais promovido pelo SESC – Tijuca .",
        date: "16/10/1993",
        category: "convites",
        notes: "",
        imageUrl: "/images/galeria/_certificados/A7.jpg",
      },
      {
        id: "doc-convite-8",
        title: "Participação de Solange",
        description:
          "Participação de Solange Pinto Mendonça, membro do Coral Harte Vocal, no 5º Encontro Nacional de Corais realizado durante a II Semana de Arte e Folclore de Santa Teresa-ES.",
        date: "29/4/1995",
        category: "convites",
        notes: "",
        imageUrl: "/images/galeria/_certificados/A8.jpg",
      },
    ],
  },
  {
    id: "correspondencias",
    title: "Convites",
    description:
      "Cartas manuscritas, cartões postais de viagens e bilhetes de carinho trocados ao longo das décadas.",
    dateRange: "",
    items: [
      {
        id: "doc-corr-1",
        title: "Convite realizado pelos Corais Julia Pardini e Harmonia",
        description:
          "Convite para concerto realizado pelos Corais Julia Pardini e Harmonia na Igreja de São Francisco de Assis em Ouro Preto (MG) .",
        date: "30/3/1975",
        category: "correspondencias",
        notes: "",
        imageUrl: "/images/galeria/_convites/A1.jpg",
      },
      {
        id: "doc-corr-2",
        title: "Convite para o coquetel comemorativo",
        description:
          "Convite para o coquetel comemorativo pelo 6º Aniversário do Coral Harmonia .",
        date: "27/5/1977",
        category: "correspondencias",
        notes: "",
        imageUrl: "/images/galeria/_convites/A2.jpg",
      },
      {
        id: "doc-corr-3",
        title: "Convite do Conservatório Brasileiro de Música",
        description:
          "Convite do Conservatório Brasileiro de Música para lançamento do CD “A obra de José Vieira Brandão”.",
        date: "29/9/1995",
        category: "correspondencias",
        notes: "Do qual o Coral Harte Vocal fez parte",
        imageUrl: "/images/galeria/_convites/A3.jpg",
      },
      {
        id: "doc-corr-4",
        title: "Convite para o coquetel de comemoração",
        description:
          "Convite para o coquetel de comemoração dos 25 anos de regência coral de Solange Pinto Mendonça .",
        date: "26/10/1996",
        category: "correspondencias",
        notes: "",
        imageUrl: "/images/galeria/_convites/A4.jpg",
      },
    ],
  },
  {
    id: "correspondencias_cartas",
    title: "Correspondências",
    description:
      "Cartas, ofícios e correspondências trocadas ao longo da trajetória do coral.",
    dateRange: "",
    items: [
      {
        id: "doc-carta-1",
        title: "Ofício ao Coral Harmonia",
        description:
          "Ofício da Diretora do Departamento de Difusão Cultural da Universidade Federal Fluminense ao Coral Harmonia por ocasião do fim do ano de 1975.",
        date: "08/12/1975 ",
        category: "correspondencias",
        notes: "",
        imageUrl: "/images/galeria/_correspondencias/A1.jpg",
      },
      {
        id: "doc-carta-2",
        title: "Carta ao Orfeão Carlos Gomes",
        description:
          "Carta do Orfeão Carlos Gomes a Solange Pinto Mendonça por ocasião de seu aniversário ",
        date: "",
        category: "correspondencias",
        notes: "",
        imageUrl: "/images/galeria/_correspondencias/A2.jpg",
      },
      {
        id: "doc-carta-3",
        title: "Cartão de Natal",
        description: "Cartão de Natal assinado por José Vieira Brandão.",
        date: "17/12/1994",
        category: "correspondencias",
        notes: "",
        images: [
          "/images/galeria/_correspondencias/A3a.jpg",
          "/images/galeria/_correspondencias/A3b.jpg",
        ],
      },
      {
        id: "doc-carta-4",
        title: "Carta de José Vieira Brandão",
        description:
          "Carta de José Vieira Brandão a Solange Pinto Mendonça por ocasião do concerto do Coral Harte Vocal em 12/8/1995.",
        date: "14/8/1995 ",
        category: "correspondencias",
        notes: "",
        imageUrl: "/images/galeria/_correspondencias/A4.jpg",
      },
      {
        id: "doc-carta-5",
        title: "Carta a Solange Pinto Mendonça",
        description:
          "Carta de Antonio Carlos a Solange Pinto Mendonça por ocasião da apresentação do Coral Harte Vocal no Rio Jazz Club, com demonstração de carinho e admiração.",
        date: "02/10/1995",
        category: "correspondencias",
        notes: "",
        images: [
          "/images/galeria/_correspondencias/A5a.jpg",
          "/images/galeria/_correspondencias/A5b.jpg",
        ],
      },
      {
        id: "doc-carta-6",
        title: "Carta de José Vieira Brandão (CD)",
        description: "Carta",
        date: "13/11/1995 José Vieira Brandão a Solange Pinto Mendonça por ocasião da gravação de suas obras em CD produzido pelo Conservatório Brasileira de Música.",
        category: "correspondencias",
        notes: "",
        imageUrl: "/images/galeria/_correspondencias/A4.jpg",
      },
      {
        id: "doc-carta-7",
        title: "Cartão de agradecimento",
        description:
          "Cartão de agradecimento da Instituição Legionários de Maria ao Coral Lorenzo Fernandes, sob regência de Solange Pinto Mendonça.",
        date: "",
        category: "correspondencias",
        notes: "",
        images: [
          "/images/galeria/_correspondencias/A7a.jpg",
          "/images/galeria/_correspondencias/A7b.jpg",
          "/images/galeria/_correspondencias/A7c.jpg",
        ],
      },
    ],
  },
  {
    id: "programas",
    title: "Programas de concerto",
    description:
      "Programas distribuídos nos concertos e apresentações do Coral Harte Vocal ao longo dos anos.",
    dateRange: "",
    items: [
      {
        id: "doc-prog-1",
        title: "Concerto do Coral do Colégio Estadual Brigadeiro Schorcht ",
        description:
          "Programa do Concerto do Coral do Colégio Estadual Brigadeiro Schorcht no Concerto Didático na Sala Cecília Meireles em 07/10/1980.",
        date: "1980",
        category: "programas",
        notes: "",
        imageUrl: "/images/galeria/_programas/A1.jpg",
      },
      {
        id: "doc-prog-2",
        title: "Concerto do Coral do Colégio Estadual Brigadeiro Schorcht ",
        description:
          "Programa do Concerto do Coral do Colégio Estadual Brigadeiro Schorcht no Concerto Didático na Sala Cecília Meireles em 09/6/1981.",
        date: "1981",
        category: "programas",
        notes: "",
        images: [
          "/images/galeria/_programas/A2a1.jpg",
          "/images/galeria/_programas/A2a2.jpg",
          "/images/galeria/_programas/A2a3.jpg",
        ],
      },
      {
        id: "doc-prog-3",
        title: "Coral Harmonia nos Sessenta Anos da Semana de Arte Moderna",
        description:
          "Programa das atividades comemorativas dos Sessenta Anos da Semana de Arte Moderna, com participação do Coral Harmonia em 05/4/1982.",
        date: "1982",
        category: "programas",
        notes: "vozes femininas em coro oculto",
        images: [
          "/images/galeria/_programas/A3a1.jpg",
          "/images/galeria/_programas/A3a2.jpg",
          "/images/galeria/_programas/A3a3.jpg",
          "/images/galeria/_programas/A3a4.jpg",
          "/images/galeria/_programas/A3a5.jpg",
          "/images/galeria/_programas/A3a6.jpg",
        ],
      },
      {
        id: "doc-prog-4",
        title: "Coral Harmonia na Igreja São José",
        description:
          "Programa do concerto do Coral Harmonia na Igreja São José na série “Música no Corredor Cultural” em 14/4/1982",
        date: "1982",
        category: "programas",
        notes: "",
        imageUrl: "/images/galeria/_programas/A4.jpg",
      },
      {
        id: "doc-prog-5",
        title: "Coral Harmonia no Salão Leopoldo Miguez",
        description:
          "Programa do concerto do Coral Harmonia no Salão Leopoldo Miguez, na “Temporada Oficial de 1986” em 11/11/1986.",
        date: "1986",
        category: "programas",
        notes: "",
        imageUrl: "/images/galeria/_programas/A5.jpg",
      },
      {
        id: "doc-prog-6",
        title: "4º Encontro de Coros no Teatro Nacional de Brasília",
        description:
          "Programa do 4º Encontro de Coros realizado no Teatro Nacional de Brasília com participação do Coral Harte Vocal na “Noite dos convidados especiais” em 03/6/1989.",
        date: "1989",
        category: "programas",
        notes: "Sala Martins Penna",
        images: [
          "/images/galeria/_programas/A6a1.jpg",
          "/images/galeria/_programas/A6a2.jpg",
          "/images/galeria/_programas/A6a3.jpg",
        ],
      },
      {
        id: "doc-prog-7",
        title: "Encontro com a Harte 1989",
        description:
          "Programa do Encontro com a Harte 1989, com a partipação do Orfeão Carlos Gomes, do Coral Harte Vocal, realizado na Casa Rosa (SESC Tijuca) em 30/8/1989",
        date: "1989",
        category: "programas",
        notes: "apresentações independentes piano, violão e vozes",
        imageUrl: "/images/galeria/_programas/A7.jpg",
      },
      {
        id: "doc-prog-8",
        title: " I Encontro de Corais da Escola Naval",
        description:
          "Programa do I Encontro de Corais da Escola Naval com participação do Coral Harte Vocal em 03/5/1990.",
        date: "1990",
        category: "programas",
        notes: "",
        images: [
          "/images/galeria/_programas/A8a1.jpg",
          "/images/galeria/_programas/A8a2.jpg",
          "/images/galeria/_programas/A8a3.jpg",
          "/images/galeria/_programas/A8a4.jpg",
        ],
      },
      {
        id: "doc-prog-9",
        title: "I Encontro com a Harte e a Uni-Rio",
        description:
          "Programa do I Encontro com a Harte e a Uni-Rio com participação do Coral Harte Vocal em 18/10/1990.",
        date: "1990",
        category: "programas",
        notes: "",
        images: [
          "/images/galeria/_programas/A9a1.jpg",
          "/images/galeria/_programas/A9a2.jpg",
          "/images/galeria/_programas/A9a3.jpg",
          "/images/galeria/_programas/A9a4.jpg",
          "/images/galeria/_programas/A9a5.jpg",
          "/images/galeria/_programas/A9a6.jpg",
        ],
      },
      {
        id: "doc-prog-10",
        title: "Coral Harte Vocal no Projeto MontrealBank",
        description:
          "Programa do concerto do Coral Harte Vocal no Paço Imperial promovido pelo Projeto MontrealBank em 28/5/1992.",
        date: "1992",
        category: "programas",
        notes: "",
        images: [
          "/images/galeria/_programas/B1a1.jpg",
          "/images/galeria/_programas/B1a2.jpg",
          "/images/galeria/_programas/B1a3.jpg",
          "/images/galeria/_programas/B1a4.jpg",
        ],
      },
      {
        id: "doc-prog-11",
        title: "30º Aniversário do Coral do Centro Educacional de Niterói",
        description:
          "Programa do Encontro de Corais comemorativo do 30º Aniversário do Coral do Centro Educacional de Niterói, com participação do Coral Harte Vocal em 22/10/1992",
        date: "1992",
        category: "programas",
        notes: "",
        images: [
          "/images/galeria/_programas/B2a1.jpg",
          "/images/galeria/_programas/B2a2.jpg",
          "/images/galeria/_programas/B2a3.jpg",
          "/images/galeria/_programas/B2a4.jpg",
          "/images/galeria/_programas/B2a5.jpg",
          "/images/galeria/_programas/B2a6.jpg",
        ],
      },
      {
        id: "doc-prog-12",
        title: "Encontro de Corais da Escola Naval",
        description:
          "Programa do Encontro de Corais da Escola Naval com participação do Coral Harte Vocal em 13/5/1993.",
        date: "1993",
        category: "programas",
        notes: "",
        images: [
          "/images/galeria/_programas/B3a1.jpg",
          "/images/galeria/_programas/B3a2.jpg",
          "/images/galeria/_programas/B3a3.jpg",
        ],
      },
      {
        id: "doc-prog-13",
        title: "Série Sábados Musicais",
        description:
          "Programa do concerto do Coral Harte Vocal na Série Sábados Musicais do Museu Villa-Lobos em 23/9/1993.",
        date: "1993",
        category: "programas",
        notes: "",
        images: [
          "/images/galeria/_programas/B4a1.jpg",
          "/images/galeria/_programas/B4a2.jpg",
          "/images/galeria/_programas/B4a3.jpg",
          "/images/galeria/_programas/B4a4.jpg",
        ],
      },
      {
        id: "doc-prog-14",
        title: "Encontro de Corais da Casa Rosa (SESC Tijuca)",
        description:
          "Programa do Encontro de Corais da Casa Rosa (SESC Tijuca) com participação do Coral Harte Vocal em 16/10/1993.",
        date: "1993",
        category: "programas",
        notes: "",
        images: [
          "/images/galeria/_programas/B5a1.jpg",
          "/images/galeria/_programas/B5a2.jpg",
          "/images/galeria/_programas/B5a3.jpg",
          "/images/galeria/_programas/B5a4.jpg",
        ],
      },
      {
        id: "doc-prog-15",
        title: "Coral Harte Vocal no Projeto MontrealBank ",
        description:
          "Programa do concerto do Coral Harte Vocal no Paço Imperial promovido pelo Projeto MontrealBank em 16/12/1993.",
        date: "1993",
        category: "programas",
        notes: "",
        images: [
          "/images/galeria/_programas/B6a1.jpg",
          "/images/galeria/_programas/B6a2.jpg",
          "/images/galeria/_programas/B6a3.jpg",
          "/images/galeria/_programas/B6a4.jpg",
        ],
      },
      {
        id: "doc-prog-16",
        title: "I Encontro de Corais do Museu Villa-Lobos",
        description:
          "Programa do I Encontro de Corais do Museu Villa-Lobos, com participação do Coral Entrecanto e do Coral Harte Vocal em 13/4/1994.",
        date: "1994",
        category: "programas",
        notes: "",
        images: [
          "/images/galeria/_programas/B7a1.jpg",
          "/images/galeria/_programas/B7a2.jpg",
          "/images/galeria/_programas/B7a3.jpg",
          "/images/galeria/_programas/B7a4.jpg",
          "/images/galeria/_programas/B7a5.jpg",
        ],
      },
      {
        id: "doc-prog-17",
        title: "Movimento Artístico Lúcia Branco",
        description:
          "Programa do concerto do Coral Harte Vocal na Apresentação do Movimento Artístico Lúcia Branco em 15/4/1994, realizado na Sala da Congregação da Escola de Música da UFRJ.",
        date: "1994",
        category: "programas",
        notes: "",
        images: [
          "/images/galeria/_programas/B8a1.jpg",
          "/images/galeria/_programas/B8a2.jpg",
          "/images/galeria/_programas/B8a3.jpg",
        ],
      },
      {
        id: "doc-prog-18",
        title: "Coral Harte Vocal no Paço Imperial",
        description:
          "Programa do concerto do Coral Harte Vocal no Paço Imperial em 28/4/1994.",
        date: "1994",
        category: "programas",
        notes: "",
        imageUrl: "/images/galeria/_programas/B9.jpg",
      },
      {
        id: "doc-prog-20",
        title: "Quintas feiras musicais” no Projeto Cultural CCF Brasil",
        description:
          "Programa da apresentação do Coral CBM-Centro na série “Quintas feiras musicais” no Projeto Cultural CCF Brasil em 22/12/1994 no Paço Imperial.",
        date: "1994",
        category: "programas",
        notes: "",
        images: [
          "/images/galeria/_programas/C1a1.jpg",
          "/images/galeria/_programas/C1a2.jpg",
        ],
      },
      {
        id: "doc-prog-21",
        title: "Rio Jazz Club",
        description:
          "Programa do concerto do Coral Harte Vocal no Rio Jazz Club em 01/10/1995.",
        date: "1995",
        category: "programas",
        notes: "",
        imageUrl: "/images/galeria/_programas/C3.jpg",
      },
      {
        id: "doc-prog-22",
        title: "Série Vesperal",
        description:
          "Programa do concerto do Coral Harte Vocal na Série Vesperal em 04/8/1995 na Sala Cecília Meireles.",
        date: "1995",
        category: "programas",
        notes: "",
        images: [
          "/images/galeria/_programas/C4a1.jpg",
          "/images/galeria/_programas/C4a2.jpg",
          "/images/galeria/_programas/C4a3.jpg",
          "/images/galeria/_programas/C4a4.jpg",
        ],
      },
      {
        id: "doc-prog-23",
        title: "Série “Humaitá Canta”",
        description:
          "Programa do concerto do Coral Harte Vocal no Rio Jazz Club em 01/10/1995.",
        date: "1995",
        category: "programas",
        notes: "",
        imageUrl: "/images/galeria/_programas/C5.jpg",
      },
      {
        id: "doc-prog-24",
        title: "“Pérolas e Corais” no CCBB",
        description:
          "Programa da série “Pérolas e Corais” promovido pelo Centro Cultural Banco do Brasil com participação do Coral Harte Vocal em 26/3/1996.",
        date: "1996",
        category: "programas",
        notes: "",
        images: [
          "/images/galeria/_programas/C6a1.jpg",
          "/images/galeria/_programas/C6a2.jpg",
          "/images/galeria/_programas/C6a3.jpg",
          "/images/galeria/_programas/C6a4.jpg",
          "/images/galeria/_programas/C6a5.jpg",
          "/images/galeria/_programas/C6a6.jpg",
          "/images/galeria/_programas/C6a7.jpg",
          "/images/galeria/_programas/C6a8.jpg",
          "/images/galeria/_programas/C6a9.jpg",
          "/images/galeria/_programas/C6a10.jpg",
          "/images/galeria/_programas/C6a11.jpg",
          "/images/galeria/_programas/C6a12.jpg",
          "/images/galeria/_programas/C6a13.jpg",
          "/images/galeria/_programas/C6a14.jpg",
        ],
      },
      {
        id: "doc-prog-25",
        title: "10 anos do Coral Harte Vocal",
        description:
          "Programa do concerto comemorativo dos 10 anos do Coral Harte Vocal realizado na Sala Cecília Meires em 29/11/1998.",
        date: "1998",
        category: "programas",
        notes: "",
        imageUrl: "/images/galeria/_programas/C7.jpg",
      },
      {
        id: "doc-prog-26",
        title: "Festival de Música Internacional de Inverno de Campos-R",
        description:
          "Programa do Festival de Música Internacional de Inverno de Campos-RJ com participação do Coral Harte Vocal no Encontro Nacional de Coros realizado em 28/7/2001 no Teatro do Censa (p. 23)",
        date: "2001",
        category: "programas",
        notes: "",
        images: [
          "/images/galeria/_programas/C8a1.jpg",
          "/images/galeria/_programas/C8a2.jpg",
          "/images/galeria/_programas/C8a3.jpg",
          "/images/galeria/_programas/C8a4.jpg",
          "/images/galeria/_programas/C8a5.jpg",
          "/images/galeria/_programas/C8a6.jpg",
          "/images/galeria/_programas/C8a7.jpg",
          "/images/galeria/_programas/C8a8.jpg",
          "/images/galeria/_programas/C8a9.jpg",
          "/images/galeria/_programas/C8a10.jpg",
          "/images/galeria/_programas/C8a11.jpg",
          "/images/galeria/_programas/C8a12.jpg",
          "/images/galeria/_programas/C8a13.jpg",
          "/images/galeria/_programas/C8a14.jpg",
          "/images/galeria/_programas/C8a15.jpg",
          "/images/galeria/_programas/C8a16.jpg",
          "/images/galeria/_programas/C8a17.jpg",
          "/images/galeria/_programas/C8a18.jpg",
          "/images/galeria/_programas/C8a19.jpg",
          "/images/galeria/_programas/C8a20.jpg",
          "/images/galeria/_programas/C8a21.jpg",
          "/images/galeria/_programas/C8a22.jpg",
          "/images/galeria/_programas/C8a23.jpg",
          "/images/galeria/_programas/C8a24.jpg",
          "/images/galeria/_programas/C8a25.jpg",
          "/images/galeria/_programas/C8a26.jpg",
          "/images/galeria/_programas/C8a27.jpg",
          "/images/galeria/_programas/C8a28.jpg",
        ],
      },
      {
        id: "doc-prog-27",
        title: "30 anos de regência de Solange Pinto Mendonça",
        description:
          "Programa do concerto comemorativo dos 30 anos de regência de Solange Pinto Mendonça com participação do Coro de Câmara Vocalis – CBM Tijuca e do Coral Harte Vocal em 07/11/2001 no Outeiro da Glória.",
        date: "2001",
        category: "programas",
        notes: "",
        imageUrl: "/images/galeria/_programas/C9.jpg",
      },
      {
        id: "doc-prog-28",
        title: "I Mostra Arte Nacional de Canto Coral",
        description:
          "Programa da I Mostra Arte Nacional de Canto Coral com participação do Coral Harte Vocal em 04/11 ",
        date: "",
        category: "programas",
        notes: "",
        images: [
          "/images/galeria/_programas/D1a1.jpg",
          "/images/galeria/_programas/D1a2.jpg",
          "/images/galeria/_programas/D1a3.jpg",
          "/images/galeria/_programas/D1a4.jpg",
          "/images/galeria/_programas/D1a5.jpg",
        ],
      },
      {
        id: "doc-prog-29",
        title: "VI Encontro de Corais do Grajaú Country Club",
        description:
          "Programa do VI Encontro de Corais do Grajaú Country Club, com participação do Coral Harte Vocal em 04/11 ",
        date: "",
        category: "programas",
        notes: "",
        images: [
          "/images/galeria/_programas/D2a1.jpg",
          "/images/galeria/_programas/D2a2.jpg",
          "/images/galeria/_programas/D2a3.jpg",
          "/images/galeria/_programas/D2a4.jpg",
          "/images/galeria/_programas/D2a5.jpg",
          "/images/galeria/_programas/D2a6.jpg",
        ],
      },
      {
        id: "doc-prog-30",
        title: "Projeto Som Vocal",
        description:
          "Programa do concerto do Coral Harte Vocal no projeto Som Vocal ",
        date: "",
        category: "programas",
        notes: "",
        images: [
          "/images/galeria/_programas/D3a1.jpg",
          "/images/galeria/_programas/D3a2.jpg",
          "/images/galeria/_programas/D3a3.jpg",
          "/images/galeria/_programas/D3a4.jpg",
        ],
      },
      {
        id: "doc-prog-31",
        title: "2º Encontro de Corais da Associação de Canto Coral",
        description:
          "Programação do 2º Encontro de Corais da Associação de Canto Coral com participação do Coral Harte Vocal ",
        date: "",
        category: "programas",
        notes: "",
        imageUrl: "/images/galeria/_programas/D4.jpg",
      },
      {
        id: "doc-prog-32",
        title: "“Ciclo de apresentações de Orfeões Escolares” do CEPAM",
        description:
          "Programa da apresentação do Orfeão do Ginásio Estadual Tobias Monteiro no “Ciclo de apresentações de Orfeões Escolares” do CEPAM em 28/8 no Auditório do Instituto de Educação.",
        date: "",
        category: "programas",
        notes: "",
        images: [
          "/images/galeria/_programas/D5a1.jpg",
          "/images/galeria/_programas/D5a2.jpg",
        ],
      },
    ],
  },
  {
    id: "dedicatorias",
    title: "Dedicatórias",
    description: "Em reconhecimento e gratidão",
    dateRange: "",
    items: [
      {
        id: "doc-cartaz-1",
        title: "Guerra Peixe",
        description: "Dedicatória de Guerra Peixe à Solange e ao Coral Harmonia na partitura de Série Xavante, em 1973.",
        date: "1973",
        category: "cartazes",
        notes: "",
        images: [
          "/images/documentos/_dedicatorias/a1a.jpg",
          "/images/documentos/_dedicatorias/a1b.jpg",
        ],
      },
      {
        id: "doc-cartaz-2",
        title: "Ricardo Tacuchian",
        description:
          "Dedicatória de Ricardo Tacuchian à Solange e ao Coral Harmonia na partitura de A anunciação, em 1977.",
        date: "1977",
        category: "cartazes",
        notes: "",
        images: [
          "/images/documentos/_dedicatorias/a2a.jpg",
          "/images/documentos/_dedicatorias/a2b.jpg",
        ],
      },
      {
        id: "doc-cartaz-3",
        title:
          "Henrique David Korenchendler  1",
        description:
          "Dedicatória de Henrique David Korenchendler  ao Coral Harmonia na partitura de Canto de Desespero em forma de oração (Cantata nº 8, op. 57), em 1978.",
        date: "1978",
        category: "cartazes",
        notes: "",
        images: [
          "/images/documentos/_dedicatorias/a3a.jpg",
          "/images/documentos/_dedicatorias/a3b.jpg",
        ],
      },
      {
        id: "doc-cartaz-4",
        title:
          "Henrique David Korenchendler  2",
        description:
          "Dedicatória de Henrique David Korenchendler  ao Coral Harmonia na partitura de Mural (op. 58), em 1978.",
        date: "1978",
        category: "cartazes",
        notes: "",
        images: [
          "/images/documentos/_dedicatorias/a4a.jpg",
          "/images/documentos/_dedicatorias/a4b.jpg",
        ],
      },
      {
        id: "doc-cartaz-5",
        title: "Cacilda Borges Barbosa",
        description:
          "Dedicatória de Cacilda Borges Barbosa à Solange na partitura de Diorama, em 1981.",
        date: "1981",
        category: "cartazes",
        notes: "",
        images: [
          "/images/documentos/_dedicatorias/a5a.jpg",
          "/images/documentos/_dedicatorias/a5b.jpg",
        ],
      },
      {
        id: "doc-cartaz-6",
        title: "Marlos Nobre 1",
        description:
          "Dedicatória de Marlos Nobre à Solange e ao Coral Harmonia na partitura de Agô Lonã, em 1982.",
        date: "1982",
        category: "cartazes",
        notes: "",
        images: [
          "/images/documentos/_dedicatorias/a6a.jpg",
          "/images/documentos/_dedicatorias/a6b.jpg",
        ],
      },
      {
        id: "doc-cartaz-7",
        title: "Marlos Nobre 2",
        description:
          "Dedicatória de Marlos Nobre à Solange e ao Coral Harmonia na partitura de 3 Coros de Natal, em 1982.",
        date: "1982",
        category: "cartazes",
        notes: "",
        images: [
          "/images/documentos/_dedicatorias/a7a.jpg",
          "/images/documentos/_dedicatorias/a7b.jpg",
        ],
      },
      {
        id: "doc-cartaz-8",
        title: "Ronaldo Miranda 1",
        description:
          "Dedicatória de Ronaldo Miranda à Solange e ao Coral Harmonia na partitura de Belo Belo, com um bilhete anexado, em 1983.",
        date: "1983",
        category: "cartazes",
        notes: "",
        images: [
          "/images/documentos/_dedicatorias/a8a.jpg",
          "/images/documentos/_dedicatorias/a8b.jpg",
          "/images/documentos/_dedicatorias/a8c.jpg",
          "/images/documentos/_dedicatorias/a8d.jpg",
        ],
      },
      {
        id: "doc-cartaz-9",
        title: "Ronaldo Miranda 2",
        description:
          "Dedicatória de Ronaldo Miranda à Solange e ao Coral Harmonia na partitura de Suíte Nordestina, em 1983.",
        date: "1983",
        category: "cartazes",
        notes: "",
        images: [
          "/images/documentos/_dedicatorias/a9a.jpg",
          "/images/documentos/_dedicatorias/a9b.jpg",
        ],
      },
      {
        id: "doc-cartaz-10",
        title: "Ronaldo Miranda 3",
        description: "Dedicatória de Ronaldo Miranda à Solange e ao Coral Harmonia na partitura de Aleluia, em 1985.",
        date: "1985",
        category: "cartazes",
        notes: "",
        images: [
          "/images/documentos/_dedicatorias/b1aa.jpg",
          "/images/documentos/_dedicatorias/b1ba.jpg",
        ],
      },
      {
        id: "doc-cartaz-11",
        title: "Esther Scliar",
        description:
          "Dedicatória de Esther Scliar à Solange na partitura de Beira Mar ",
        date: "",
        category: "cartazes",
        notes: "",
        images: [
          "/images/documentos/_dedicatorias/b2aa.jpg",
          "/images/documentos/_dedicatorias/b2ba.jpg",
        ],
      },
    ],
  },
  {
    id: "reportagens",
    title: "Reportagens",
    description:
      "Recortes de jornais, matérias em revistas, entrevistas e registros publicados na imprensa.",
    dateRange: "",
    items: [
      {
        id: "doc-reportagem-a1",
        title: "Jornal do Brasil, 11/10/1976",
        description:
          "Reportagem sobre o V Concurso de Corais do Rio de Janeiro patrocinado pelo Jornal do Brasil e Rádio Jornal do Brasil com menção ao Coral do Colégio Estadual Brigadeiro Schorcht no Jornal do Brasil (Caderno B) de 11/10/1976 (p. 8).",
        date: "11/10/1976",
        category: "reportagens",
        notes: "",
        images: [
          "/images/documentos/_reportagens/A1a.jpg",
          "/images/documentos/_reportagens/A1b.jpg",
        ],
      },
      {
        id: "doc-reportagem-a2",
        title: "Jornal do Brasil, 18/10/1976",
        description:
          "Reportagem sobre a final do 5º Concurso de Corais do Rio de Janeiro patrocinado pelo Jornal do Brasil e Rádio Jornal do Brasil com menção ao Coral do Colégio Estadual Brigadeiro Schorcht no Jornal do Brasil (1º Caderno) de 18/10/1976 (p. 14).",
        date: "18/10/1976",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/A2.jpg"],
      },
      {
        id: "doc-reportagem-a3",
        title: "Jornal do Brasil, 20/10/1976",
        description:
          "Reportagem sobre o V Concurso de Corais do Rio de Janeiro patrocinado pelo Jornal do Brasil e Rádio Jornal do Brasil com crítica musical de Edino Krieger e menção ao Coral do Colégio Estadual Brigadeiro Schorcht no Jornal do Brasil (Caderno B) de 20/10/1976 (p. 4).",
        date: "20/10/1976",
        category: "reportagens",
        notes: "",
        images: [
          "/images/documentos/_reportagens/A3a.jpg",
          "/images/documentos/_reportagens/A3b.jpg",
        ],
      },
      {
        id: "doc-reportagem-a4",
        title: "O Globo, 3/4/1982",
        description:
          "Divulgação do concerto em comemoração aos 60 anos da Semana de Arte Moderna com participação do Coral Harmonia no Jornal O Globo de 3/4/1982 (p. 8).",
        date: "3/4/1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/A4.jpg"],
      },
      {
        id: "doc-reportagem-a5",
        title: "O Globo, 4/4/1982",
        description:
          "Divulgação do concerto em comemoração aos 60 anos da Semana de Arte Moderna com participação do Coral Harmonia no Jornal O Globo de 4/4/1982 (p. 9).",
        date: "4/4/1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/A5.jpg"],
      },
      {
        id: "doc-reportagem-a6",
        title: "O Globo, 5/4/1982 (p. 21)",
        description:
          "Divulgação do concerto em comemoração aos 60 anos da Semana de Arte Moderna com participação do Coral Harmonia no Jornal O Globo de 5/4/1982 (p. 21).",
        date: "5/4/1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/A6.jpg"],
      },
      {
        id: "doc-reportagem-a7",
        title: "O Globo, 5/4/1982 (p. 24)",
        description:
          "Divulgação do concerto em comemoração aos 60 anos da Semana de Arte Moderna com participação do Coral Harmonia no Jornal O Globo de 5/4/1982 (p. 24).",
        date: "5/4/1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/A7.jpg"],
      },
      {
        id: "doc-reportagem-a8",
        title: "Jornal do Brasil, 5/4/1982",
        description:
          "Divulgação do concerto em homenagem a Villa-Lobos dentro das comemorações dos 60 anos da Semana de Arte Moderna com participação do Coral Harmonia no Jornal do Brasil (Caderno B) 5/4/1982 (p. 4).",
        date: "5/4/1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/A8.jpg"],
      },
      {
        id: "doc-reportagem-a9",
        title: "Jornal O Globo, 11/4/1982",
        description:
          "Divulgação do concerto do Coral Harmonia na Igreja de São José em 14/4/1982 no Jornal O Globo de 11/4/1982 [s.p.].",
        date: "11/4/1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/A9.jpg"],
      },
      {
        id: "doc-reportagem-b1",
        title: "Jornal O Globo, 12/4/1982 (p. 17)",
        description:
          "Divulgação do concerto do Coral Harmonia na Igreja de São José em 14/4/1982 no Jornal O Globo de 11/4/1982 [p. 17].",
        date: "12/4/1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/B1.jpg"],
      },
      {
        id: "doc-reportagem-b2",
        title: "Jornal O Globo, 12/4/1982",
        description:
          "Divulgação do concerto do Coral Harmonia na Igreja de São José em 14/4/1982 no Jornal O Globo de 11/4/1982 [s.p.].",
        date: "12/4/1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/B2.jpg"],
      },
      {
        id: "doc-reportagem-b3",
        title: "Jornal do Brasil, 12/4/1982",
        description:
          "Coluna de Luiz Paulo Horta mencionando o concerto do Coral Harmonia na Igreja de São José no Jornal do Brasil (Caderno B) de 12/4/1982 [s.p.].",
        date: "12/4/1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/B3.jpg"],
      },
      {
        id: "doc-reportagem-b4",
        title: "Jornal O Globo, 13/4/1982",
        description:
          "Divulgação do concerto do Coral Harmonia na Igreja de São José em 14/4/1982 no Jornal O Globo de 13/4/1982 [s.p.].",
        date: "13/4/1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/B4.jpg"],
      },
      {
        id: "doc-reportagem-b5",
        title: "Jornal O Globo, 14/4/1982",
        description:
          "Divulgação do concerto do Coral Harmonia na Igreja de São José em 14/4/1982 no Jornal O Globo de 14/4/1982 [s.p.].",
        date: "14/4/1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/B5.jpg"],
      },
      {
        id: "doc-reportagem-b6",
        title: "Jornal do Brasil, 14/4/1982",
        description:
          "Divulgação da participação do Coral Harmonia no Projeto Música no Corredor Cultural com apresentação na Igreja de São José no Jornal do Brasil (Caderno B) de 14/4/1982 (p. 8).",
        date: "14/4/1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/B6.jpg"],
      },
      {
        id: "doc-reportagem-b7",
        title: "Jornal O Globo, 14/4/1982 (p. 33)",
        description:
          "Divulgação do concerto do Coral Harmonia na Igreja de São José no Jornal O Globo de 13/4/1982 [p. 33].",
        date: "14/4/1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/B7.jpg"],
      },
      {
        id: "doc-reportagem-b8",
        title: "Jornal do Brasil, 27/4/1982",
        description:
          "Grade da programação da TVE (Canal 2) com a participação do Coral Harmonia no Programa Maestro no Jornal do Brasil (Caderno B) de 27/4/1982 (p. 5).",
        date: "27/4/1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/B8.jpg"],
      },
      {
        id: "doc-reportagem-b9",
        title: "Jornal dos Sports, 27/4/1982",
        description:
          "Grade da programação da TVE (Canal 2) com a participação do Coral Harmonia no Programa Maestro no Jornal dos Sports de 27/4/1982 (p. 9).",
        date: "27/4/1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/B9.jpg"],
      },
      {
        id: "doc-reportagem-c1",
        title: "Jornal do Brasil, 3/6/1982",
        description:
          "Divulgação do concerto de abertura do I Concurso Sul América de Música no qual o Coral Harmonia e o Coral Brigadeiro Schorcht participarão com a Camerata Sesc em um recorte do Jornal do Brasil (Caderno B) de 3/6/1982 (p. 7).",
        date: "3/6/1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/C1.jpg"],
      },
      {
        id: "doc-reportagem-c2",
        title: "Jornal O Globo, 3/6/1982",
        description:
          "Divulgação do concerto inaugural do Concurso Jovens Concertistas Brasileiros no qual o Coral Harmonia participará com a Camerata Sesc de São Paulo em um recorte do Jornal O Globo de 3/6/1982 (p. 46).",
        date: "3/6/1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/C2.jpg"],
      },
      {
        id: "doc-reportagem-c3",
        title: "Jornal do Brasil, 4/6/1982",
        description:
          "Divulgação do concerto de abertura do I Concurso Sul América de Música no qual o Coral Harmonia e o Coral Brigadeiro Schorcht participarão com a Orquestra Camerata Sesc em um recorte do Jornal do Brasil (Caderno B) de 4/6/1982 (p. 9).",
        date: "4/6/1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/C3.jpg"],
      },
      {
        id: "doc-reportagem-c4",
        title: "Jornal do Brasil, 29/8/1982",
        description:
          "Divulgação do concerto do Coral Harmonia na série de concertos “Segunda Primavera Musical” promovida pela Aliança Francesa do Rio em 01/9/1982 em um recorte do Jornal do Brasil de 29/8/1982 [s.p.].",
        date: "29/8/1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/C4.jpg"],
      },
      {
        id: "doc-reportagem-c5",
        title: "Jornal do Brasil, 30/8/1982",
        description:
          "Coluna de Luiz Paulo Horta com menção à participação do Coral Harmonia na série de concertos “Segunda Primavera Musical” promovida pela Aliança Francesa do Rio em um recorte do Jornal do Brasil de 30/8/1982 [s.p.].",
        date: "30/8/1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/C5.jpg"],
      },
      {
        id: "doc-reportagem-c6",
        title: "O Estado, 28/10/1982",
        description:
          "Reportagem sobre Ester Scliar na qual consta que o Coral Harmonia participará do concerto em sua homenagem interpretando seis obras da compositora em um recorte do jornal O Estado (Florianópolis) de 28/10/1982 (p. 29).",
        date: "28/10/1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/C6.jpg"],
      },
      {
        id: "doc-reportagem-c7",
        title: "Recorte sem identificação, 1982",
        description:
          "Divulgação do concerto do Coral Harmonia na Igreja de São José em 14/4/1982 em um recorte sem identificação de 1982.",
        date: "1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/C7.jpg"],
      },
      {
        id: "doc-reportagem-c8",
        title: "Recorte sem identificação, 1982",
        description:
          "Divulgação da participação do Coral Harmonia no Projeto Música no Corredor Cultural com apresentação na Igreja de São José em um recorte sem identificação que presume-se ser de 1982.",
        date: "1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/C8.jpg"],
      },
      {
        id: "doc-reportagem-c9",
        title: "Recorte sem identificação, 1982",
        description:
          "Divulgação da participação do Coral Harmonia no Projeto Música no Corredor Cultural em um recorte sem identificação que presume-se ser de 1982.",
        date: "1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/C9.jpg"],
      },
      {
        id: "doc-reportagem-d1",
        title: "Recorte sem identificação, 1982",
        description:
          "Nota sobre a participação do Coral Harmonia no Programa Maestro da TVE em um recorte sem identificação que presume-se ser de 1982.",
        date: "1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/D1.jpg"],
      },
      {
        id: "doc-reportagem-d2",
        title: "Recorte sem identificação, 1982",
        description:
          "Grade da programação da TVE (Canal 2) com a participação do Coral Harmonia no Programa Maestro em um recorte sem identificação que presume-se ser de 1982.",
        date: "1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/D2.jpg"],
      },
      {
        id: "doc-reportagem-d3",
        title: "Recorte sem identificação, 1982",
        description:
          "Reportagem sobre o I Concurso Sul América de Jovens Concertistas Brasileiros no qual o Coral Harmonia participará da abertura na música “Terras de Manirema” de Ronaldo Miranda em um recorte sem identificação e que presume-se ser de 1982.",
        date: "1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/D3.jpg"],
      },
      {
        id: "doc-reportagem-d4",
        title: "Recorte sem identificação, 1982",
        description:
          "Divulgação do concerto de abertura do Concurso Jovens Concertistas Brasileiros no qual o Coral Harmonia participará com a Camerata Sesc de São Paulo em um recorte sem identificação e que presume-se ser de 1982.",
        date: "1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/D4.jpg"],
      },
      {
        id: "doc-reportagem-d5",
        title: "Recorte sem identificação, 1982",
        description:
          "Coluna de Luiz Paulo Horta com menção ao concerto de abertura do I Concurso Sul América de Jovens Concertistas Brasileiros no qual o Coral Harmonia e o Coral Brigadeiro Schorcht participarão em um recorte sem identificação e que presume-se ser de 1982.",
        date: "1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/D5.jpg"],
      },
      {
        id: "doc-reportagem-d6",
        title: "Recorte sem identificação, 1982",
        description:
          "Divulgação do concerto do Coral Harmonia na série de concertos “Segunda Primavera Musical” promovida pela Aliança Francesa do Rio em 01/9 em um recorte sem identificação, mas que presume-se ser de 1982.",
        date: "1982",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/D6.jpg"],
      },
      {
        id: "doc-reportagem-d7",
        title: "Jornal do Brasil, 10/3/1984",
        description:
          "Divulgação do concerto do Coral Harmonia na Aliança Francesa do Méier no dia 15/3/1984.",
        date: "10/3/1984",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/D7.jpg"],
      },
      {
        id: "doc-reportagem-d8",
        title: "Jornal do Brasil, 11/3/1984",
        description:
          "Divulgação do concerto do Coral Harmonia na Aliança Francesa do Méier no dia 15/3/1984.",
        date: "11/3/1984",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/D8.jpg"],
      },
      {
        id: "doc-reportagem-d9",
        title: "O Globo, 21/9/1984",
        description:
          "Divulgação do concerto do Coral Harmonia em conjunto com o Coral da Pro Arte na Funarte. Publicação do O Globo (Segundo Caderno) de 21/9/1984 (p. 5).",
        date: "21/9/1984",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/D9.jpg"],
      },
      {
        id: "doc-reportagem-e1",
        title: "O Globo, 22/9/1984",
        description:
          "Divulgação do concerto do Coral Harmonia em conjunto com o Coral da Pro Arte na Funarte. Publicação do O Globo (Segundo Caderno) de 22/9/1984 (p. 5).",
        date: "22/9/1984",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/E1.jpg"],
      },
      {
        id: "doc-reportagem-e2",
        title: "O Globo, 23/9/1984",
        description:
          "Divulgação do concerto do Coral Harmonia em conjunto com o Coral da Pro Arte na Funarte. Publicação do O Globo (Segundo Caderno) de 23/9/1984 (p. 4).",
        date: "23/9/1984",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/E2.jpg"],
      },
      {
        id: "doc-reportagem-e3",
        title: "O Globo, 24/9/1984",
        description:
          "Notícia sobre o concerto do Coral Harmonia em conjunto com o Coral da Pro Arte na Funarte como parte integrante do Festival Villa-Lobos.",
        date: "24/9/1984",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/E3.jpg"],
      },
      {
        id: "doc-reportagem-e4",
        title: "O Globo, 24/9/1984 (Segundo Caderno)",
        description:
          "Divulgação do concerto do Coral Harmonia em conjunto com o Coral da Pro Arte na Funarte. Publicação do O Globo (Segundo Caderno) de 24/9/1984 (p. 5).",
        date: "24/9/1984",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/E4.jpg"],
      },
      {
        id: "doc-reportagem-e5",
        title: "Jornal do Brasil, 4 a 7/10/1984 e O Globo, 07/10/1984",
        description:
          "Divulgações do concerto do Coral Harmonia na Sala Cecília Meireles no dia 07/10/1984.",
        date: "4 a 7/10/1984 e 07/10/1984",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/E5.jpg"],
      },
      {
        id: "doc-reportagem-e6",
        title: "Jornal do Brasil, 26/10/1984",
        description:
          "Notícia sobre o lançamento do LP do Coral Harmonia no dia 26/10/1984 na Sala Cecília Meireles.",
        date: "26/10/1984",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/E6.jpg"],
      },
      {
        id: "doc-reportagem-e7",
        title: "Jornal do Brasil, 30/10/1984",
        description:
          "Reportagem de Ronaldo Miranda sobre 9º Concurso de Corais do Jornal do Brasil, no qual o Coral do Colégio Brigadeiro Schorcht ganhou o primeiro prêmio na categoria corais de vozes mistas.",
        date: "30/10/1984",
        category: "reportagens",
        notes: "",
        images: [
          "/images/documentos/_reportagens/E7a.jpg",
          "/images/documentos/_reportagens/E7b.jpg",
        ],
      },
      {
        id: "doc-reportagem-e8",
        title: "Jornal do Brasil, 14/11/1984",
        description:
          "Divulgação de recital no Salão Leopoldo Miguez da Escola de Música da UFRJ com a participação do Coral Harmonia.",
        date: "14/11/1984",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/E8.jpg"],
      },
      {
        id: "doc-reportagem-e9",
        title: "Jornal do Brasil, 28/11/1984",
        description:
          "Coluna de Luiz Paulo Horta com divulgação de concerto do Coral Harmonia no Teatro Maison de France no dia 29/11/1984 às 19h.",
        date: "28/11/1984",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/E9.jpg"],
      },
      {
        id: "doc-reportagem-f1",
        title: "Jornal do Brasil, 29/11/1984",
        description:
          "Divulgação de concerto do Coral Harmonia no Teatro Maison de France no dia 29/11/1984 às 19h.",
        date: "29/11/1984",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/F1.jpg"],
      },
      {
        id: "doc-reportagem-f2",
        title: "Jornal do Brasil, 2/12/1984",
        description:
          "Coluna de Luiz Paulo Horta com divulgação de concerto do Coral Harmonia no Maxim’s no dia 03/12/1984.",
        date: "2/12/1984",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/F2.jpg"],
      },
      {
        id: "doc-reportagem-f3",
        title: "Jornal do Brasil, 3/12/1984",
        description:
          "Divulgação de concerto do Coral Harmonia na série Les Concerts du Maxim’s no dia 03/12/1984 às 16h.",
        date: "3/12/1984",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/F3.jpg"],
      },
      {
        id: "doc-reportagem-f4",
        title: "Recorte sem identificação, 1984",
        description:
          "Coluna de Luiz Paulo Horta sobre Francisco Mignone, na qual o Coral Harmonia é mencionado como um dos grupos que participaram da série de concertos do Projeto Mignone promovido pela UFF (pela reportagem, presume-se que foi publicada em 1984).",
        date: "1984",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/F4.jpg"],
      },
      {
        id: "doc-reportagem-f5",
        title: "Recorte sem identificação, 1984",
        description:
          "Coluna de Luiz Paulo Horta sobre Francisco Mignone, na qual o Coral Harmonia é mencionado como um dos grupos que participaram da série de concertos do Projeto Mignone promovido pela UFF (pela reportagem, presume-se que foi publicada em 1984).",
        date: "1984",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/F5.jpg"],
      },
      {
        id: "doc-reportagem-f6",
        title: "Recorte sem identificação, 1984",
        description:
          "Notícia sobre a participação do Coral Harmonia no Festival Villa-Lobos em um concerto conjunto com o Conjunto da ProArte (presume-se que seja de 1984 em função de notícias de mesmo teor encontrada em outros recortes desse ano).",
        date: "1984",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/F6.jpg"],
      },
      {
        id: "doc-reportagem-f7",
        title: "Recorte sem identificação, 1984",
        description:
          "Divulgação do concerto do Coral Harmonia em conjunto com o Coral da Pro Arte na Funarte (presume-se que seja de 1984 em função de notícias de mesmo teor encontrada em outros recortes desse ano).",
        date: "1984",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/F7.jpg"],
      },
      {
        id: "doc-reportagem-f8",
        title: "Jornal Vale dos Sinos, 7/10/1985",
        description:
          "Chamada de reportagem sobre o concerto “Vozes na Primavera” realizado no Instituto Concórdia no qual o Coral Harmonia foi um grupo convidado.",
        date: "7/10/1985",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/F8.jpg"],
      },
      {
        id: "doc-reportagem-f9",
        title: "Jornal Vale dos Sinos, 7/10/1985 (Sapucaia)",
        description:
          "Notícia sobre a visita do Coral Harmonia à Prefeitura de Sapucaia.",
        date: "7/10/1985",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/F9.jpg"],
      },
      {
        id: "doc-reportagem-g1",
        title: "Jornal do Brasil, 7/4/1994",
        description:
          "Reportagem sobre o Encontro de Corais promovido pelo Museu Villa-Lobos com participação do Coral Harte Vocal no Jornal do Brasil (Caderno B) de 07/4/1994 (p. 2).",
        date: "7/4/1994",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/G1.jpg"],
      },
      {
        id: "doc-reportagem-g2",
        title: "O Fluminense, 11/4/1994",
        description:
          "Reportagem sobre o Encontro de Corais promovido pelo Museu Villa-Lobos com participação do Coral Entrecanto e do Coral Harte Vocal no Jornal O Fluminense (2º Caderno) de 11/4/1994 (p. 6).",
        date: "11/4/1994",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/G2.jpg"],
      },
      {
        id: "doc-reportagem-g3",
        title: "Veja Rio, 13/4/1994",
        description:
          "Divulgação de Encontro de Corais no Museu Villa-Lobos com participação do Coral Entrecanto e do Coral Harte Vocal na revista Veja Rio de 13/4/1994 (p. 43).",
        date: "13/4/1994",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/G3.jpg"],
      },
      {
        id: "doc-reportagem-g4",
        title: "Veja Rio, 2/8/1995",
        description:
          "Divulgação do concerto do Coral Harte Vocal na Sala Cecília Meireles em 04/8/1995 na Revista Veja Rio de 02/8/1995 (p. 45).",
        date: "2/8/1995",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/G4.jpg"],
      },
      {
        id: "doc-reportagem-g5",
        title: "Veja Rio, 27/3/1996",
        description:
          "Divulgação do concerto “Pérolas e Corais” de Francis Hime e Coral Harte Vocal na Revista Veja Rio de 27/3/1996 (p. 46).",
        date: "27/3/1996",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/G5.jpg"],
      },
      {
        id: "doc-reportagem-g6",
        title: "Recorte sem identificação, s.d.",
        description:
          "Divulgação do concerto do Coral Harmonia no Instituto Bennett em um recorte sem identificação e sem data.",
        date: "",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/G6.jpg"],
      },
      {
        id: "doc-reportagem-g7",
        title: "Recorte sem identificação, s.d.",
        description:
          "Notícia sobre a participação de Solange Pinto Mendonça em atividade de formação para regentes corais de Campos, atividade promovida pelo Orfeão Santa Cecília (sem ano identificado).",
        date: "",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/G7.jpg"],
      },
      {
        id: "doc-reportagem-g8",
        title: "Recorte sem identificação, s.d.",
        description:
          "Divulgação do concerto do Coral Harmonia no Ibam. O grupo é descrito como o que “tem importantes prêmios nacionais”.",
        date: "",
        category: "reportagens",
        notes: "",
        images: ["/images/documentos/_reportagens/G8.jpg"],
      },
    ],
  },
];

// Acervo visual do Repertório — cada imagem da pasta /public/images/repertorio
// aparece como um item individual da galeria, em ordem alfabética.
// Exemplo de item:
// {
//   id: "rep-1",
//   title: "Título do programa/repertório",
//   description: "Descrição opcional exibida no card e no modal.",
//   date: "1990",
//   images: ["/images/repertorio/rep1a.jpg", "/images/repertorio/rep1b.jpg"],
// },
function buildRepertoireItems(): RepertoireItem[] {
  const files = [
    "A", "B", "C", "D", "E", "F", "G", "I", "J",
    "L", "M", "N", "O", "P", "Q", "R", "S", "T",
    "U", "V", "W", "X", "Y", "Z",
  ];

  return files.map((letter) => ({
    id: `rep-${letter.toLowerCase()}`,
    title: `Repertório ${letter}`,
    imageUrl: `/images/repertorio/${letter}.png`,
  }));
}

export const repertoireItems: RepertoireItem[] = buildRepertoireItems();
