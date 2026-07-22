<script setup lang="ts">
import { BaseCard } from '@/component/cards'
import { BaseTag } from '@/component/tags'

defineProps({
  color: {
    type: String,
    default: '',
  },
  text: {
    type: String,
    default: '',
  },
  title: {
    type: String,
    default: '',
  },
  secTitle: {
    type: String,
    default: '',
  },
  secText: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <BaseCard color="purple">
    <span v-if="title" class="title">{{ title }}</span>
    <span v-if="text" class="text">{{ text }}</span>
    <div class="tags">
      <BaseTag icon="fa-brands fa-html5" text="HTML5" color="orange" />
      <BaseTag icon="fa-brands fa-css3" text="CSS3" color="blue"/>
      <BaseTag icon="fa-brands fa-typescript" text="TypeScript" color="blue" />
      <BaseTag icon="fa-brands fa-sass" text="SASS" color="purple" />
      <BaseTag icon="fa-brands fa-vuejs" text="VUE3" color="green" />
      <BaseTag icon="fa-brands fa-postgresql" text="PostgreSQL" color="blue" />
    </div>
    <span v-if="secTitle" class="sec-title">{{ secTitle }}</span>
    <span v-if="secText" class="sec-text">{{ secText }}</span>
    <div class="tags">
      <BaseTag icon="fa-brands fa-github" text="GitHub Desktop" color="purple" :is-dark="true" />
      <BaseTag icon="fa-solid fa-code" text="Trae IDE" color="purple" :is-dark="true" />
      <BaseTag icon="fa-solid fa-code" text="Visual Studio Code" color="blue" :is-dark="true" />
      <BaseTag icon="fa-solid fa-wand-magic-sparkles" text="Canva" color="blue" :is-dark="true" />
      <BaseTag icon="fa-brands fa-figma" text="Figma" color="purple" :is-dark="true" />
    </div>
  </BaseCard>
</template>

<style scoped lang="scss">
.title,
.sec-title {
  font-size: $font-size-xl;
  font-weight: $font-weight;
}

.text,
.sec-text {
  font-size: $font-size-lg;
}

.tags {
  @include tags-wrapper;
}

@each $name, $color in $theme-colors {
  &.#{$name} {
    background-color: $color;
  }
}
</style>
