<script setup lang="ts">
const year = new Date().getFullYear();
</script>

<template>
  <footer class="footer">
    <p>
      Feito com <span class="text-green">Vue.js</span>, <span class="text-purple">café</span> e muitos animes. ©
      {{ year }} Ingrid Aquino
    </p>
    <p class="footer__jp" lang="ja">おわり — obrigada por assistir!</p>
  </footer>
</template>
