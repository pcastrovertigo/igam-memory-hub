import expoRios from "@/assets/expo-rios-de-minas.jpg";
import expoGenero from "@/assets/expo-agua-genero.jpg";
import expoPapel from "@/assets/expo-papel-agua.jpg";
// Image files were uploaded with mismatched names; mapping below
// follows the actual person in each image per the PROTÓTIPO PDF.
import imgSebastiao from "@/assets/diretor-sebastiao-virgilio.png";
import imgJoaoBosco from "@/assets/diretor-cleide-pedrosa.jpg";
import imgWiller from "@/assets/diretor-paulo-teodoro.jpg";
import imgPaulo from "@/assets/diretor-maria-fatima.jpg";
import imgCleide from "@/assets/diretor-marilia-melo-2.jpg";
import imgMarilia1 from "@/assets/diretor-willer-hudson.jpg";
import imgMariaFatima from "@/assets/diretor-marilia-melo-1.jpg";
import imgMarilia2 from "@/assets/diretor-marcelo-fonseca.jpg";
import imgMarcelo from "@/assets/diretor-joao-bosco.jpg";

export { expoRios, expoGenero, expoPapel };
// Aliases used by other components / preserved for backward compatibility
export { expoRios as expo1, expoGenero as expo2, expoPapel as expo3 };

export const directors = [
  { name: "Sebastião Virgílio de Almeida Figueiredo", term: "1997 — 1999", photo: imgSebastiao.url, inMemoriam: true },
  { name: "João Bosco Senra", term: "1999 — 2000", photo: imgJoaoBosco },
  { name: "Willer Hudson Pós", term: "2000 — 2002", photo: imgWiller },
  { name: "Paulo Teodoro de Carvalho", term: "2003 — 2007", photo: imgPaulo },
  { name: "Cleide Izabel Pedrosa de Melo", term: "2007 — 2013", photo: imgCleide },
  { name: "Marília Carvalho de Melo", term: "2013 — 2015", photo: imgMarilia1, viceDirector: "Joélio Coelho Pereira" },
  { name: "Maria de Fátima Chagas Dias Coelho", term: "2015 — 2017", photo: imgMariaFatima },
  { name: "Marília Carvalho de Melo", term: "2017 — 2020", photo: imgMarilia2 },
  { name: "Marcelo da Fonseca", term: "2020 — atual", photo: imgMarcelo },
];


export const timeline = [
  { year: "1997", title: "Criação do IGAM", text: "A Lei Delegada nº 38 institucionaliza a gestão estadual das águas em Minas Gerais com a criação do Instituto Mineiro de Gestão das Águas." },
  { year: "1999", title: "Política Estadual", text: "Consolidação do Sistema Estadual de Gerenciamento de Recursos Hídricos (SEGRH-MG)." },
  { year: "2002", title: "Comitês de Bacia", text: "Instalação dos primeiros comitês de bacia hidrográfica em todo o estado." },
  { year: "2005", title: "Outorga Digital", text: "Primeiro sistema digital de outorga e cadastro de usuários de recursos hídricos." },
  { year: "2010", title: "Plano Estadual", text: "Aprovação do Plano Estadual de Recursos Hídricos, marco para a gestão de longo prazo." },
  { year: "2015", title: "Revitalização de Bacias", text: "Lançamento dos programas estratégicos de recuperação de áreas degradadas." },
  { year: "2019", title: "Dados Abertos", text: "Portal de informações hídricas torna públicos dados de monitoramento em tempo real." },
  { year: "2023", title: "Segurança Hídrica", text: "Programa estadual frente aos eventos extremos e mudanças climáticas." },
  { year: "2026", title: "30 Anos", text: "Lançamento do Centro de Memória virtual: três décadas de história em um arquivo vivo." },
];

export const exhibitions = [
  { slug: "rios-de-minas", title: "Rios de Minas", subtitle: "Bacias que formam o estado", cover: expoRios, period: "Permanente", desc: "Uma jornada visual pelas principais bacias hidrográficas mineiras e seu papel na formação do estado." },
  { slug: "agua-e-genero", title: "Água e Gênero", subtitle: "Mulheres na gestão hídrica", cover: expoGenero, period: "2025 — 2026", desc: "Trajetórias, pesquisas e protagonismos femininos na construção da política das águas em Minas Gerais." },
  { slug: "papel-e-agua", title: "Papel e Água", subtitle: "Os documentos da gestão", cover: expoPapel, period: "Em cartaz", desc: "Decretos, mapas e relatórios que estruturaram a política hídrica de Minas Gerais." },
];

import logo1997 from "@/assets/logo-igam-1997.jpg";
import logo2010 from "@/assets/logo-igam-2010.jpg";
import logo2017 from "@/assets/logo-igam-2017.jpg";
import logo20anos from "@/assets/logo-igam-20anos.png";
import logoSimbolo from "@/assets/logo-igam-simbolo.jpg";
import logo25anos from "@/assets/logo-igam-25anos.jpg";

export { logo1997, logo2010, logo2017, logo20anos, logoSimbolo, logo25anos };

export const logoTimeline = [
  {
    year: "1997",
    version: "Primeira logomarca",
    image: logo1997,
    text: "Marca inaugural do Igam, com fundo retangular em degradê de azul e tipografia bold arredondada. Já nessa versão, a identidade reflete a escolha da cor azul que representa o elemento água.",
  },
  {
    year: "2010",
    version: "Revitalização da marca",
    image: logo2010,
    text: "A logomarca foi renovada trazendo maior leveza visual — o fundo ganhou tons de azul mais claros e a tipografia foi refinada, mantendo a familiaridade com a versão anterior.",
  },
  {
    year: "2017",
    version: "Identidade atual — lançada na Semana da Água",
    image: logo2017,
    text: "Idealizada pelo Núcleo de Publicidade da Assessoria de Comunicação do Sisema e elaborada pela publicitária Patrícia Goursand, a nova identidade representa uma virada conceitual: tons de azul que remetem à água, três gotas que formam um triângulo aludindo à bandeira de Minas Gerais e tipografia criada que sugere a fluidez do elemento.",
  },
];

export const logoComemorativas = [
  { year: "2017", title: "20 Anos", image: logo20anos, text: "Selo comemorativo dos 20 anos do Instituto, integrando o número 20 à marca consolidada em 2017." },
  { year: "2022", title: "25 Anos", image: logo25anos, text: "Versão comemorativa do quarto de século do Igam, com o numeral 25 em traço manuscrito e a palavra ANOS em destaque." },
];

export const logoConceitos = {
  symbol: logoSimbolo,
  palette: [
    { hex: "#91D8F7", cmyk: "C:40 M:0 Y:0 K:0", label: "Azul claro" },
    { hex: "#00A8DF", cmyk: "C:83 M:12 Y:2 K:0", label: "Azul médio" },
    { hex: "#016CB4", cmyk: "C:100 M:61 Y:0 K:0", label: "Azul institucional" },
  ],
  bullets: [
    "Tons de azul que remetem ao elemento água.",
    "Fonte com boa leitura que, por seu formato, lembra a fluidez da água.",
    "Escrita em \"caixa alta e baixa\", conforme a grafia correta.",
    "Três gotas que representam o movimento e o ciclo da água, formando um triângulo que remete à bandeira de Minas Gerais.",
    "O símbolo das gotas pode ser aplicado separadamente, criando associação ao Igam mesmo sem a parte escrita.",
  ],
};

export const oralHistory = [
  { name: "Dra. M. Cavalcanti", role: "Servidora (1997 — 2018)", quote: "A água não é apenas um recurso, é a memória líquida do nosso estado. Estar no IGAM desde o início foi ver essa consciência brotar." },
  { name: "Eng. J. Rodrigues", role: "Ex-Diretor Técnico", quote: "O desafio tecnológico de 1994 era imenso, mas a vontade de organizar Minas Gerais sob a ótica da bacia foi o que nos moveu." },
  { name: "Téc. Ana Paula F.", role: "Gestora de Outorga", quote: "Cada outorga é uma pequena história sobre como aprendemos a compartilhar a água entre tantos usos." },
  { name: "Dr. Sérgio M. Reis", role: "Pesquisador convidado", quote: "Documentar trinta anos é construir um espelho — para nos vermos e para projetarmos o próximo século." },
];

export const archiveSample = [
  { tipo: "Documento", titulo: "Decreto nº 35.624/1997 — Criação do IGAM", decada: "1990", tema: "Institucional" },
  { tipo: "Mapa", titulo: "Carta hidrográfica da Bacia do Rio Doce", decada: "1990", tema: "Cartografia" },
  { tipo: "Fotografia", titulo: "Estação de monitoramento — Rio das Velhas", decada: "2000", tema: "Monitoramento" },
  { tipo: "Vídeo", titulo: "Instalação do Comitê do Rio São Francisco", decada: "2000", tema: "Comitês" },
  { tipo: "Relatório", titulo: "Plano Estadual de Recursos Hídricos", decada: "2010", tema: "Gestão" },
  { tipo: "Fotografia", titulo: "Revitalização — Bacia do Paracatu", decada: "2010", tema: "Revitalização" },
  { tipo: "Documento", titulo: "Resolução sobre outorga digital", decada: "2010", tema: "Outorga" },
  { tipo: "Áudio", titulo: "Entrevista com servidores fundadores", decada: "2020", tema: "História Oral" },
];
