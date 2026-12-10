<script setup lang="ts">
import { PhArrowUpRight, PhGithubLogo } from "@phosphor-icons/vue";
import SectionTitle from "../SectionTitle.vue";
import { projects } from "../../data/content";

// Do mais recente para o mais antigo, numerados como episódios
const episodes = projects
  .map((p, i) => ({ ...p, ep: String(i + 1).padStart(2, "0") }))
  .reverse();
</script>

<template>
  <section id="projetos" class="section">
    <SectionTitle index="04" title="Projetos" jp="作品集" />
    <div class="projects">
      <article
        v-for="(p, i) in episodes"
        :id="`proj-${p.id}`"
        :key="p.id"
        class="project reveal"
        :style="{ transitionDelay: `${(i % 3) * 60}ms` }"
      >
        <div class="project__thumb">
          <img v-if="p.image" :src="p.image" :alt="`Tela do projeto ${p.name}`" loading="lazy" />
          <span v-else>{{ p.name }}</span>
          <span class="project__ep">EP. {{ p.ep }}</span>
        </div>
        <div class="project__body">
          <h3>{{ p.name }}</h3>
          <p>{{ p.description }}</p>
          <ul class="tags">
            <li v-for="t in p.tags" :key="t">{{ t }}</li>
          </ul>
          <div class="project__links">
            <a v-if="p.link" :href="p.link" target="_blank" rel="noreferrer">Ver online <PhArrowUpRight :size="16" /></a>
            <a v-if="p.repo" :href="p.repo" target="_blank" rel="noreferrer"><PhGithubLogo :size="16" /> Código</a>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
