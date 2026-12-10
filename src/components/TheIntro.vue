<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import MatrixRain from "./MatrixRain.vue";

type Phase = "boot" | "name" | "collapse" | "reveal" | "leaving";

const emit = defineEmits<{ finish: [] }>();

const NAME = "Ingrid Aquino";
// Mantém o "I" de Ingrid e o "A" de Aquino
const KEEP = new Set([0, NAME.indexOf("A")]);
const chars = NAME.split("").map((ch, i) => ({
  ch: ch === " " ? " " : ch,
  keep: KEEP.has(i),
  delay: `${(i % 7) * 40}ms`,
}));

const phase = ref<Phase>("boot");
const collapsed = computed(() => ["collapse", "reveal", "leaving"].includes(phase.value));
const revealed = computed(() => ["reveal", "leaving"].includes(phase.value));

let timers: number[] = [];

function finish() {
  emit("finish");
}

function skip() {
  if (phase.value === "leaving") return;
  timers.forEach(clearTimeout);
  phase.value = "leaving";
  timers = [window.setTimeout(finish, 500)];
}

function onKey(e: KeyboardEvent) {
  if (["Escape", "Enter", " "].includes(e.key)) skip();
}

onMounted(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const k = reduced ? 0.4 : 1;
  const steps: [number, () => void][] = [
    [900, () => (phase.value = "name")],
    [2300, () => (phase.value = "collapse")],
    [3300, () => (phase.value = "reveal")],
    [6400, () => (phase.value = "leaving")],
    [7100, finish],
  ];
  timers = steps.map(([t, fn]) => window.setTimeout(fn, t * k));
  window.addEventListener("keydown", onKey);
});

onBeforeUnmount(() => {
  timers.forEach(clearTimeout);
  window.removeEventListener("keydown", onKey);
});
</script>

<template>
  <div :class="['intro', `intro--${phase}`]" role="dialog" aria-label="Introdução: Ingrid Aquino, ou IA">
    <MatrixRain />
    <div class="intro__scanlines" aria-hidden="true" />

    <div class="intro__content">
      <p class="intro__boot">
        <span class="text-green">&gt;</span> inicializando sistema<span class="intro__dots" />
      </p>

      <h1 :class="['intro__name', { 'is-collapsed': collapsed, 'is-revealed': revealed }]">
        <span
          v-for="(c, i) in chars"
          :key="i"
          :class="['intro__char', { 'intro__char--keep': c.keep }]"
          :style="{ transitionDelay: c.delay }"
          >{{ c.ch }}</span
        >
      </h1>

      <div class="intro__reveal" aria-live="polite">
        <template v-if="revealed">
          <p class="intro__question">
            <span class="text-muted">IA = </span>
            <s>Inteligência Artificial</s>
          </p>
          <p class="intro__answer">
            <span class="text-purple">I</span>ngrid <span class="text-green">A</span>quino<span class="intro__cursor">_</span>
          </p>
          <p class="intro__jp" lang="ja">イングリッド・アキノ</p>
        </template>
      </div>
    </div>

    <button class="intro__skip" @click="skip">pular intro <kbd>Esc</kbd></button>
  </div>
</template>
