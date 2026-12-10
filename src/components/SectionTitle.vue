<script setup lang="ts">
defineProps<{ index: string; title: string; jp: string }>();
</script>

<template>
  <header class="section-title reveal">
    <span class="section-title__index">{{ index }}</span>
    <h2>
      {{ title }}
      <span class="section-title__jp" lang="ja">{{ jp }}</span>
    </h2>
    <span class="section-title__line" aria-hidden="true" />
  </header>
</template>
