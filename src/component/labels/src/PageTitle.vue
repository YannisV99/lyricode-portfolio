<script setup lang="ts">
import { useDevice } from '@/services/viewService'

defineProps({
  title: {
    type: String,
    default: '',
  },
})

const { isDesktop } = useDevice()
</script>

<template>
  <div class="page-title" :class="{ 'mobile-view': !isDesktop }">
    <span class="title">{{ title }}</span>
  </div>
</template>

<style scoped lang="scss">
.page-title {
  flex: 1;

  .title {
    font-size: $font-size-3xl;
    font-weight: $font-weight-bold;
  }

  &.mobile-view {
    .title {
      font-size: $font-size-2xl;
    }
  }
}
</style>
