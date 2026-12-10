<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

const KATAKANA =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0101<>/{}";

const canvas = ref<HTMLCanvasElement | null>(null);
let raf = 0;
let resize = () => {};

onMounted(() => {
  const el = canvas.value;
  const ctx = el?.getContext("2d");
  if (!el || !ctx) return;

  const fontSize = 16;
  let columns: number[] = [];
  let frame = 0;

  resize = () => {
    el.width = window.innerWidth;
    el.height = window.innerHeight;
    columns = Array.from({ length: Math.ceil(el.width / fontSize) }, () =>
      Math.floor((Math.random() * el.height) / fontSize)
    );
  };
  resize();
  window.addEventListener("resize", resize);

  const draw = () => {
    raf = requestAnimationFrame(draw);
    if (frame++ % 3) return; // ~20fps, mais leve
    ctx.fillStyle = "rgba(14, 13, 18, 0.12)";
    ctx.fillRect(0, 0, el.width, el.height);
    ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
    columns.forEach((y, i) => {
      const char = KATAKANA[Math.floor(Math.random() * KATAKANA.length)];
      ctx.fillStyle = Math.random() > 0.5 ? "rgba(168, 85, 247, 0.55)" : "rgba(74, 222, 128, 0.45)";
      ctx.fillText(char, i * fontSize, y * fontSize);
      columns[i] = y * fontSize > el.height && Math.random() > 0.975 ? 0 : y + 1;
    });
  };
  draw();
});

onBeforeUnmount(() => {
  cancelAnimationFrame(raf);
  window.removeEventListener("resize", resize);
});
</script>

<template>
  <canvas ref="canvas" class="intro__rain" aria-hidden="true" />
</template>
