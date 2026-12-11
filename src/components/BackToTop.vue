<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { PhArrowUp } from "@phosphor-icons/vue";

const progress = ref(0); // 0 a 1
const visible = computed(() => progress.value > 0.12);

const RADIUS = 24;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const dashOffset = computed(() => CIRCUMFERENCE * (1 - progress.value));

let raf = 0;
function update() {
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.value = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
  });
}

function toTop() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  // Leva o foco para o início, para quem navega pelo teclado
  document.querySelector<HTMLElement>(".header__logo")?.focus({ preventScroll: true });
}

onMounted(() => {
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
});
onBeforeUnmount(() => {
  cancelAnimationFrame(raf);
  window.removeEventListener("scroll", update);
  window.removeEventListener("resize", update);
});
</script>

<template>
  <button
    :class="['to-top', { 'is-visible': visible }]"
    :tabindex="visible ? 0 : -1"
    :aria-hidden="!visible"
    aria-label="Voltar ao topo"
    title="Voltar ao topo"
    @click="toTop"
  >
    <svg class="to-top__ring" viewBox="0 0 56 56" aria-hidden="true">
      <defs>
        <linearGradient id="to-top-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#a855f7" />
          <stop offset="1" stop-color="#4ade80" />
        </linearGradient>
      </defs>
      <circle class="to-top__track" cx="28" cy="28" :r="RADIUS" />
      <circle
        class="to-top__progress"
        cx="28"
        cy="28"
        :r="RADIUS"
        :stroke-dasharray="CIRCUMFERENCE"
        :stroke-dashoffset="dashOffset"
      />
    </svg>
    <PhArrowUp class="to-top__icon" :size="22" weight="bold" />
    <span class="to-top__label" lang="ja" aria-hidden="true">上へ</span>
  </button>
</template>
