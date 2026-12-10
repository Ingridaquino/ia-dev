<script setup lang="ts">
import SectionTitle from "../SectionTitle.vue";
import { arcs, projects } from "../../data/content";

const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
</script>

<template>
  <section id="evolucao" class="section">
    <SectionTitle index="03" title="Evolução" jp="進化の記録" />
    <p class="section__lead reveal">Minha jornada contada em arcos, do primeiro HTML até hoje.</p>
    <ol class="timeline">
      <li v-for="arc in arcs" :key="arc.number" :class="['arc', 'reveal', { 'arc--upcoming': arc.upcoming }]">
        <div class="arc__marker" aria-hidden="true">{{ arc.number }}</div>
        <div class="arc__card">
          <p class="arc__eyebrow">
            Arco {{ arc.number }} · <span lang="ja">{{ arc.jp }}</span>
          </p>
          <h3>{{ arc.title }}</h3>
          <p>{{ arc.summary }}</p>
          <ul v-if="arc.stack.length" class="tags">
            <li v-for="s in arc.stack" :key="s">{{ s }}</li>
          </ul>
          <p v-if="arc.projectIds" class="arc__projects">
            <span class="text-muted">Episódios: </span>
            <template v-for="(id, i) in arc.projectIds" :key="id">
              <a :href="`#proj-${id}`">{{ byId[id]?.name }}</a>
              <span v-if="i < arc.projectIds.length - 1"> · </span>
            </template>
          </p>
          <p v-if="arc.upcoming" class="arc__tbc" lang="ja">つづく…</p>
        </div>
      </li>
    </ol>
  </section>
</template>
