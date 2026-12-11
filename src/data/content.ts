// ============================================================
//  Conteúdo do portfólio — edite aqui para atualizar o site.
//  Para adicionar um projeto novo: inclua um item em `projects`
//  e (se quiser) referencie o `id` dele em um arco de `arcs`.
// ============================================================

import balleBot from "../assets/ballebot.svg";
import buscador from "../assets/buscador.svg";
import todo from "../assets/addandremo.svg";
import bookstan from "../assets/bookstan.svg";
import squirtle from "../assets/squirtle.svg";
import blog from "../assets/blogpessoal.svg";
import falaMemo from "../assets/falamemo.svg";
import jactoFlow from "../assets/jactoflow.svg";
import agentes from "../assets/agentes.svg";
import puzzlebook from "../assets/puzzlebook.svg";
import hooks from "../assets/hooks.svg";

export const profile = {
  name: "Ingrid Aquino",
  role: "Desenvolvedora Front-end",
  roleJp: "フロントエンド開発者",
  nameJp: "イングリッド・アキノ",
  linkedin: "https://www.linkedin.com/in/ingrid-aquino-88a8b9147/",
  github: "https://github.com/Ingridaquino",
  pitch: "https://www.youtube.com/watch?v=ChIs5xD2fqM",
};

export const about = {
  paragraphs: [
    "Sou desenvolvedora front-end e hoje trabalho numa plataforma multi-tenant para saneamento e energia: sistemas grandes, com várias equipes, bibliotecas compartilhadas e muitos dados para mostrar de um jeito claro.",
    "Gosto de construir componentes que podem ser reaproveitados por qualquer pessoa do time, com design system, acessibilidade e internacionalização desde o começo, e não como remendo no fim.",
    "Fora do código, sou otaku de carteirinha. Encaro cada projeto como um arco novo: começa com um desafio, tem treino, tem chefão no meio, e eu termino sempre com mais XP do que entrei.",
  ],
  highlights: [
    "Plataforma multi-tenant para saneamento e energia, com bibliotecas compartilhadas via submódulos Git e versionamento coordenado entre produtos.",
    "Componentes reutilizáveis (CRUD genérico, filtros salvos, drawers e tabelas) com Design System, SASS/BEM, a11y e i18n em PT, EN e ES.",
    "Testes E2E com Cypress (intercepts e fixtures), gráficos analíticos com ECharts e mapas interativos com Leaflet.",
    "Documentação de jornadas e fluxos de erro com VuePress, integrada às telas do sistema; refatoração do serviço de relatórios e integração com várias APIs REST.",
    "Refinamentos técnicos, code reviews e ritos ágeis (Scrum / Azure DevOps, estimativas em Story Points).",
  ],
  stats: [
    { label: "Classe", value: "Front-end Dev" },
    { label: "Guilda", value: "Saneamento & Energia" },
    { label: "Idiomas (i18n)", value: "PT · EN · ES" },
    { label: "Poder especial", value: "Componentes reutilizáveis" },
  ],
  bars: [
    { label: "HP · Café", value: 87, color: "green" },
    { label: "MP · Foco", value: 92, color: "purple" },
    { label: "XP · Animes vistos", value: 100, color: "gray" },
  ],
};

export type SkillGroup = {
  title: string;
  jp: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    title: "Front-end",
    jp: "前線",
    items: ["Vue.js", "React", "TypeScript", "JavaScript", "HTML5", "CSS3"],
  },
  {
    title: "Design System & UI",
    jp: "設計",
    items: ["Design System", "SASS / SCSS", "BEM", "Acessibilidade (a11y)", "i18n", "Figma"],
  },
  {
    title: "Qualidade & Docs",
    jp: "品質",
    items: ["Cypress (E2E)", "Intercepts & Fixtures", "VuePress", "Code Review"],
  },
  {
    title: "Dados & Visualização",
    jp: "可視化",
    items: ["ECharts", "Leaflet", "APIs REST"],
  },
  {
    title: "Back-end",
    jp: "裏方",
    items: ["Java", "Spring Boot", "MySQL"],
  },
  {
    title: "Workflow",
    jp: "流れ",
    items: ["Git & Submódulos", "Azure DevOps", "Scrum", "Story Points"],
  },
];

export type Project = {
  id: string;
  name: string;
  description: string;
  tags: string[];
  image?: string;
  link?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    id: "ballebot",
    name: "BalleBot",
    description: "Página de apresentação de um bot, feita para treinar layout e responsividade.",
    tags: ["HTML", "CSS", "JavaScript"],
    image: balleBot,
    link: "https://ingridaquino.github.io/balle-bot/",
  },
  {
    id: "todo",
    name: "ToDo List",
    description: "Lista de tarefas para adicionar e remover itens, manipulando o DOM.",
    tags: ["HTML", "CSS", "JavaScript"],
    image: todo,
    repo: "https://github.com/Ingridaquino/add-remove",
  },
  {
    id: "cep",
    name: "Buscador CEP",
    description: "Busca de endereço pelo CEP, consumindo uma API pública.",
    tags: ["JavaScript", "API REST"],
    image: buscador,
    link: "https://frabjous-marzipan-5fc57e.netlify.app",
  },
  {
    id: "bookstan",
    name: "Bookstan",
    description: "Vitrine de livros com componentes em React.",
    tags: ["React", "CSS"],
    image: bookstan,
    link: "https://book-stan.netlify.app/",
  },
  {
    id: "squirtle",
    name: "Squirtle",
    description: "Site para uma ONG, com foco em conteúdo e navegação simples.",
    tags: ["React", "CSS"],
    image: squirtle,
    link: "https://squirtle-ong.netlify.app",
  },
  {
    id: "blog",
    name: "Blog Pessoal",
    description: "Blog em React integrado a uma API em Java / Spring Boot.",
    tags: ["React", "TypeScript", "Spring Boot"],
    image: blog,
    link: "https://blog-pessoal-react.netlify.app/",
  },
  {
    id: "falamemo",
    name: "FalaMemo",
    description: "Aplicação web em React publicada na Netlify.",
    tags: ["React", "TypeScript"],
    image: falaMemo,
    link: "https://falamemo.netlify.app/",
  },
  {
    id: "jactoflow",
    name: "JactoFlow",
    description:
      "Sistema web de gestão de solicitações e pedidos industriais, desenvolvido em equipe como Projeto Integrador do curso de Computação da Univesp.",
    tags: ["Projeto Integrador", "Univesp", "Trabalho em equipe"],
    image: jactoFlow,
    link: "https://jactoflow.netlify.app/login",
  },
  {
    id: "agentes",
    name: "Escritório dos Agentes",
    description:
      "Um escritório virtual de agentes de IA: um agente principal que distribui tarefas entre subagentes. Aqui IA é IA de verdade.",
    tags: ["IA", "Agentes", "Subagentes"],
    image: agentes,
    link: "https://agentes-subagentes.netlify.app/",
  },
  {
    id: "puzzlebook",
    name: "Puzzlebook",
    description:
      "Um storybook interativo de componentes Vue 3 em forma de quebra-cabeça. O código de uso de cada componente vira peças: tire uma e veja o componente mudar ao vivo, com a explicação do que aconteceu. Tem modo quebra-cabeça para remontar o código e comparação do mesmo uso em Vue, React e Angular.",
    tags: ["Vue 3", "Design System", "Documentação interativa", "React", "Angular"],
    image: puzzlebook,
    link: "https://ia-puzzlebook.netlify.app/",
  },
  {
    id: "hooks",
    name: "Quebra-cabeça dos hooks",
    description:
      "Guia interativo para entender os hooks de React, Vue e Angular e a diferença entre eles. Tem um contador ao vivo que mostra o que cada framework executa de novo, um quebra-cabeça de 24 peças (useState, ref(), signal(), onMounted, ngOnInit…), explicações por nível (do “para crianças” ao sênior) e um comparativo lado a lado.",
    tags: ["Vue 3", "Vite", "i18n (PT · EN · ES)", "a11y", "React vs Vue vs Angular"],
    image: hooks,
    link: "https://quebra-cabeca-hooks.netlify.app/",
    repo: "https://github.com/Ingridaquino/Quebra-cabe-a-de-hooks-Vue-React-e-Angular",
  },
];

export type Arc = {
  number: string;
  title: string;
  jp: string;
  summary: string;
  stack: string[];
  projectIds?: string[];
  upcoming?: boolean;
};

// A evolução contada como "arcos" de anime.
export const arcs: Arc[] = [
  {
    number: "01",
    title: "O Despertar",
    jp: "覚醒編",
    summary:
      "Primeiro contato com a web: HTML, CSS e JavaScript puro. Layouts, DOM e as primeiras chamadas de API.",
    stack: ["HTML", "CSS", "JavaScript"],
    projectIds: ["ballebot", "todo", "cep"],
  },
  {
    number: "02",
    title: "Treinamento React",
    jp: "修行編",
    summary:
      "Componentização, estado e TypeScript. Também o primeiro full stack, com React conversando com uma API em Java / Spring Boot.",
    stack: ["React", "TypeScript", "Java", "Spring Boot", "MySQL"],
    projectIds: ["bookstan", "squirtle", "blog", "falamemo"],
  },
  {
    number: "03",
    title: "A Grande Guilda",
    jp: "ギルド編",
    summary:
      "Plataforma multi-tenant para saneamento e energia. Design System, componentes genéricos, a11y, i18n em três idiomas, Cypress, ECharts, Leaflet, VuePress e muito code review.",
    stack: ["Vue.js", "TypeScript", "SASS/BEM", "Cypress", "ECharts", "Leaflet", "VuePress", "Azure DevOps"],
  },
  {
    number: "04",
    title: "IA encontra IA",
    jp: "人工知能編",
    summary:
      "Novos horizontes: um sistema de gestão industrial feito em equipe na Univesp, experimentos com agentes e subagentes de inteligência artificial, um storybook de componentes que se explicam sozinhos e um quebra-cabeça para entender os hooks de React, Vue e Angular.",
    stack: ["Vue 3", "Projeto Integrador", "Agentes de IA", "Documentação interativa"],
    projectIds: ["jactoflow", "agentes", "puzzlebook", "hooks"],
  },
  {
    number: "05",
    title: "Próximo episódio...",
    jp: "次回予告",
    summary: "Novos projetos chegando. Fique ligado!",
    stack: [],
    upcoming: true,
  },
];
