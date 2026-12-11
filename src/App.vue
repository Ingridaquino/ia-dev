<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref } from "vue";
import TheIntro from "./components/TheIntro.vue";
import TheHeader from "./components/TheHeader.vue";
import TheFooter from "./components/TheFooter.vue";
import BackToTop from "./components/BackToTop.vue";
import HeroSection from "./components/sections/HeroSection.vue";
import AboutSection from "./components/sections/AboutSection.vue";
import SkillsSection from "./components/sections/SkillsSection.vue";
import EvolutionSection from "./components/sections/EvolutionSection.vue";
import ProjectsSection from "./components/sections/ProjectsSection.vue";
import ContactSection from "./components/sections/ContactSection.vue";
import { observeReveal } from "./composables/useReveal";

const introDone = ref(false);
let stopReveal = () => {};

async function onIntroFinish() {
  introDone.value = true;
  await nextTick();
  stopReveal = observeReveal();
}

onBeforeUnmount(() => stopReveal());
</script>

<template>
  <TheIntro v-if="!introDone" @finish="onIntroFinish" />
  <div class="bg" aria-hidden="true" />
  <TheHeader />
  <main>
    <HeroSection />
    <AboutSection />
    <SkillsSection />
    <EvolutionSection />
    <ProjectsSection />
    <ContactSection />
  </main>
  <TheFooter />
  <BackToTop />
</template>
