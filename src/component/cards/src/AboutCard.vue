<script setup lang="ts">
import { BaseCard } from '@/component/cards'
</script>

<template>
  <BaseCard color="purple">
    <span class="text"
      >I'm a Frontend Engineer who don't suggest writing hardcoded code. My goal is simple: write
      clean component structures that make future maintenance easy, and build web experiences that
      actually feel smooth.</span
    >
    <span class="text"
      >Living in KL. In a busy world, I choose to stop and think first. I believe we must know our
      true goal before we act, so that what we build today will stay strong tomorrow.</span
    >
  </BaseCard>
</template>

<style scoped lang="scss">
.text {
  font-size: $font-size-lg;
}
</style>
