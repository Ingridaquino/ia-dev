<script setup lang="ts">
import { PhGithubLogo, PhLinkedinLogo } from "@phosphor-icons/vue";
import SectionTitle from "../SectionTitle.vue";
import { profile } from "../../data/content";
</script>

<template>
  <section id="contato" class="section contact">
    <SectionTitle index="05" title="Vamos conversar?" jp="連絡" />
    <div class="contact__box reveal">
      <p class="contact__quest"><span class="text-green">[ NOVA MISSÃO DISPONÍVEL ]</span></p>
      <p>
        Tem uma vaga, um projeto ou quer trocar ideia sobre front-end (ou sobre o último episódio que saiu)? Me
        chama!
      </p>
      <div class="hero__actions">
        <a :href="profile.linkedin" target="_blank" rel="noreferrer" class="btn btn--primary">
          <PhLinkedinLogo :size="18" /> LinkedIn
        </a>
        <a :href="profile.github" target="_blank" rel="noreferrer" class="btn btn--ghost">
          <PhGithubLogo :size="18" /> GitHub
        </a>
      </div>
    </div>
  </section>
</template>
