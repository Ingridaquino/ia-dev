# IA · Ingrid Aquino — Portfólio

> **IA** não é Inteligência Artificial… é **I**ngrid **A**quino. 💜💚

Portfólio de desenvolvedora front-end com pegada dev + otaku: intro em estilo terminal com chuva de katakana, janela de status estilo isekai, árvore de habilidades e a evolução dos projetos contada em arcos de anime.

## ⚙ Tecnologias

- Vite
- Vue 3 (Composition API + `<script setup>`)
- TypeScript
- CSS puro organizado com BEM
- [Phosphor Icons](https://phosphoricons.com/) (`@phosphor-icons/vue`)

## 🚀 Rodando localmente

```bash
npm install
npm run dev
```

## 🗂 Estrutura

```
src/
├── App.vue                 # monta a intro e as seções
├── components/
│   ├── TheIntro.vue        # intro "Ingrid Aquino → IA"
│   ├── MatrixRain.vue      # chuva de katakana da intro
│   ├── TheHeader.vue / TheFooter.vue / SectionTitle.vue
│   └── sections/           # Hero, About, Skills, Evolution, Projects, Contact
├── composables/            # useTyping, observeReveal
├── data/content.ts         # todo o conteúdo do site
└── styles/global.css       # tema roxo / verde / cinza (BEM)
```

## ✏️ Editando o conteúdo

Todo o texto, skills, projetos e arcos ficam em **`src/data/content.ts`**.

- **Novo projeto:** adicione um item em `projects` (imagem em `src/assets/`).
- **Ligar a um arco da evolução:** coloque o `id` do projeto em `projectIds` do arco.
- **Novo arco:** adicione em `arcs` (o arco com `upcoming: true` é o “Próximo episódio…”).
