<script setup lang="ts">
import { PhYoutubeLogo } from "@phosphor-icons/vue";
import SectionTitle from "../SectionTitle.vue";
import { about, profile } from "../../data/content";
</script>

<template>
  <section id="sobre" class="section">
    <SectionTitle index="01" title="Sobre mim" jp="自己紹介" />
    <div class="about">
      <div class="about__text reveal">
        <p v-for="p in about.paragraphs" :key="p">{{ p }}</p>
        <a :href="profile.pitch" target="_blank" rel="noreferrer" class="btn btn--ghost">
          <PhYoutubeLogo :size="18" /> Assistir meu pitch
        </a>
      </div>

      <div class="terminal reveal">
        <div class="terminal__bar">
          <span class="status-window__dots" aria-hidden="true"><i /><i /><i /></span>
          ~/ingrid/experiencia.md
        </div>
        <ul class="terminal__list">
          <li v-for="h in about.highlights" :key="h">
            <span class="text-green" aria-hidden="true">▸</span>{{ h }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
