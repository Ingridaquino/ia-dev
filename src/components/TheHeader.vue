<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { PhGithubLogo, PhLinkedinLogo, PhList, PhX } from "@phosphor-icons/vue";
import { profile } from "../data/content";

const NAV = [
  { id: "sobre", label: "Sobre" },
  { id: "skills", label: "Skills" },
  { id: "evolucao", label: "Evolução" },
  { id: "projetos", label: "Projetos" },
  { id: "contato", label: "Contato" },
];

const open = ref(false);
const scrolled = ref(false);
const onScroll = () => (scrolled.value = window.scrollY > 24);

onMounted(() => {
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
});
onBeforeUnmount(() => window.removeEventListener("scroll", onScroll));
</script>

<template>
  <header :class="['header', { 'header--scrolled': scrolled }]">
    <a href="#inicio" class="header__logo" aria-label="Ingrid Aquino, voltar ao início">
      <span class="text-muted">&lt;</span><span class="text-purple">I</span><span class="text-green">A</span
      ><span class="text-muted"> /&gt;</span>
    </a>

    <button
      class="header__toggle"
      :aria-label="open ? 'Fechar menu' : 'Abrir menu'"
      :aria-expanded="open"
      @click="open = !open"
    >
      <PhX v-if="open" :size="24" />
      <PhList v-else :size="24" />
    </button>

    <nav :class="['header__nav', { 'is-open': open }]" aria-label="Navegação principal">
      <a v-for="(item, i) in NAV" :key="item.id" :href="`#${item.id}`" @click="open = false">
        <span class="text-green">0{{ i + 1 }}.</span> {{ item.label }}
      </a>
      <div class="header__social">
        <a :href="profile.github" target="_blank" rel="noreferrer" aria-label="GitHub"><PhGithubLogo :size="20" /></a>
        <a :href="profile.linkedin" target="_blank" rel="noreferrer" aria-label="LinkedIn"><PhLinkedinLogo :size="20" /></a>
      </div>
    </nav>
  </header>
</template>
