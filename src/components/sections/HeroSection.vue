<script setup lang="ts">
import { PhArrowUpRight, PhDownloadSimple } from "@phosphor-icons/vue";
import { about, profile } from "../../data/content";
import { useTyping } from "../../composables/useTyping";
import photo from "../../assets/my.jpg";
import curriculo from "../../assets/curriculo.pdf";

const ROLES = ["Desenvolvedora Front-end", "Vue.js & TypeScript", "Design Systems", "Otaku nas horas vagas"];
const typed = useTyping(ROLES);
</script>

<template>
  <section id="inicio" class="hero">
    <div class="hero__text">
      <p class="hero__hello"><span lang="ja">こんにちは</span>, eu sou</p>
      <h1 class="hero__name">
        <span class="hero__ia" data-text="IA">
          <span class="text-purple">I</span>ngrid <span class="text-green">A</span>quino
        </span>
      </h1>
      <p class="hero__role" :aria-label="ROLES.join(', ')">
        <span class="text-green">&gt;</span> <span aria-hidden="true">{{ typed }}</span
        ><span class="hero__caret" aria-hidden="true" />
      </p>
      <p class="hero__lead">
        Não sou uma inteligência artificial, mas também transformo ideias em interfaces. Construo componentes
        reutilizáveis, acessíveis e prontos para falar português, inglês e espanhol.
      </p>
      <div class="hero__actions">
        <a href="#projetos" class="btn btn--primary">Ver projetos <PhArrowUpRight :size="18" /></a>
        <a :href="curriculo" download="Curriculo-Ingrid-Aquino.pdf" class="btn btn--ghost"><PhDownloadSimple :size="18" /> Currículo</a>
      </div>
    </div>

    <aside class="status-window reveal" aria-label="Janela de status da personagem">
      <div class="status-window__bar">
        <span class="status-window__dots" aria-hidden="true"><i /><i /><i /></span>
        <span lang="ja">ステータス</span>
        <span class="text-muted">status.vue</span>
      </div>
      <div class="status-window__body">
        <div class="status-window__head">
          <div class="status-window__avatar">
            <img :src="photo" alt="Foto de Ingrid Aquino" />
            <span class="status-window__lvl">LV. 99</span>
          </div>
          <div class="status-window__id">
            <strong>{{ profile.name }}</strong>
            <span lang="ja">{{ profile.nameJp }}</span>
            <span class="text-green" lang="ja">{{ profile.roleJp }}</span>
          </div>
        </div>
        <dl class="status-window__stats">
          <div v-for="s in about.stats" :key="s.label">
            <dt>{{ s.label }}</dt>
            <dd>{{ s.value }}</dd>
          </div>
        </dl>
        <div class="status-window__bars">
          <div v-for="b in about.bars" :key="b.label" class="bar">
            <div class="bar__label">
              <span>{{ b.label }}</span><span>{{ b.value }}%</span>
            </div>
            <div
              class="bar__track"
              role="progressbar"
              :aria-valuenow="b.value"
              aria-valuemin="0"
              aria-valuemax="100"
              :aria-label="b.label"
            >
              <div :class="['bar__fill', `bar__fill--${b.color}`]" :style="{ width: `${b.value}%` }" />
            </div>
          </div>
        </div>
      </div>
    </aside>

    <a href="#sobre" class="hero__scroll" aria-label="Rolar para Sobre">
      <span lang="ja">スクロール</span>
      <i aria-hidden="true" />
    </a>
  </section>
</template>
