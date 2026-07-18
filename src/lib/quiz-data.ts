export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  answer: number; // index of correct option
  explanation: string;
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: "q1",
    question: "Em que ano foi criado o Instituto Mineiro de Gestão das Águas (Igam)?",
    options: ["1993", "1997", "2000", "2003"],
    answer: 1,
    explanation:
      "O Igam foi criado em 1997, consolidando a gestão estadual dos recursos hídricos de Minas Gerais.",
  },
  {
    id: "q2",
    question: "Qual elemento é simbolizado pelas três gotas da identidade visual atual do Igam?",
    options: [
      "Os três rios mais importantes de Minas Gerais",
      "O movimento e o ciclo da água, formando um triângulo que remete à bandeira de Minas",
      "As três décadas de existência do Instituto",
      "Os três órgãos do Sistema Estadual de Meio Ambiente",
    ],
    answer: 1,
    explanation:
      "As três gotas representam o movimento e o ciclo da água, formando um triângulo que dialoga com o triângulo da bandeira mineira.",
  },
  {
    id: "q3",
    question: "Em que ano foi lançada a identidade visual atual do Igam?",
    options: ["2010", "2015", "2017", "2020"],
    answer: 2,
    explanation:
      "A identidade atual foi lançada em 2017, durante a Semana da Água, marcando uma virada conceitual da marca.",
  },
  {
    id: "q4",
    question: "Quem foi o primeiro diretor-geral do Igam?",
    options: [
      "João Bosco Senra",
      "Sebastião Virgílio de Almeida Figueiredo",
      "Willer Hudson Pós",
      "Paulo Teodoro de Carvalho",
    ],
    answer: 1,
    explanation:
      "Sebastião Virgílio de Almeida Figueiredo (in memoriam) conduziu o Instituto entre 1997 e 1999.",
  },
  {
    id: "q5",
    question: "Qual a cor-síntese que estrutura toda a identidade visual do Igam?",
    options: ["Verde", "Azul", "Amarelo", "Vermelho"],
    answer: 1,
    explanation:
      "O azul é a cor-síntese da marca por sua associação direta com o elemento água.",
  },
  {
    id: "q6",
    question:
      "Qual diretora-geral conduziu o Igam em duas gestões distintas ao longo da sua história?",
    options: [
      "Cleide Izabel Pedrosa de Melo",
      "Maria de Fátima Chagas Dias Coelho",
      "Marília Carvalho de Melo",
      "Nenhuma das anteriores",
    ],
    answer: 2,
    explanation:
      "Marília Carvalho de Melo ocupou o cargo em dois momentos: 2013—2015 e 2017—2020.",
  },
  {
    id: "q7",
    question:
      "Em qual ano o Igam comemorou 25 anos com o lançamento de uma logomarca especial?",
    options: ["2017", "2020", "2022", "2025"],
    answer: 2,
    explanation:
      "A logomarca comemorativa de 25 anos foi lançada em 2022, sucedendo a versão dos 20 anos (2017).",
  },
  {
    id: "q8",
    question: "A que sistema o Igam está vinculado em Minas Gerais?",
    options: [
      "Sistema Estadual de Saúde",
      "Sistema Estadual de Meio Ambiente e Recursos Hídricos (Sisema)",
      "Sistema Estadual de Educação",
      "Sistema Estadual de Cultura",
    ],
    answer: 1,
    explanation:
      "O Igam integra o Sisema — Sistema Estadual de Meio Ambiente e Recursos Hídricos.",
  },
];
