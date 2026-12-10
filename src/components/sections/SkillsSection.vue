<script setup lang="ts">
import SectionTitle from "../SectionTitle.vue";
import { skills } from "../../data/content";
</script>

<template>
  <section id="skills" class="section">
    <SectionTitle index="02" title="Árvore de habilidades" jp="スキルツリー" />
    <div class="skills">
      <article
        v-for="(group, i) in skills"
        :key="group.title"
        class="skill-card reveal"
        :style="{ transitionDelay: `${i * 60}ms` }"
      >
        <span class="skill-card__jp" lang="ja" aria-hidden="true">{{ group.jp }}</span>
        <h3>{{ group.title }}</h3>
        <ul>
          <li v-for="item in group.items" :key="item">{{ item }}</li>
        </ul>
      </article>
    </div>
  </section>
</template>
