<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <div class="base-footer">
    <span class="copy-right-text">@ 2026 LyriCode.</span>
    <span class="nav-link" @click="scrollToTop">{{ t('nav.backToTop') }}</span>
  </div>
</template>

<style scoped lang="scss">
.base-footer {
  background: rgba($nav-color, 0.95);
  height: $nav-height;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 30px;
  font-size: $font-size-sm;
  font-weight: $font-weight-bold;

  .nav-link {
    border-radius: $border-radius;
    padding: 10px 15px;
    color: $links-color;
    font-size: $font-size;
    font-weight: $font-weight;
    transition: $transition;

    &:hover {
      cursor: pointer;
      color: $white;
      background: $links-hover;
      transform: translateY(-1px);
    }
  }
}
</style>
