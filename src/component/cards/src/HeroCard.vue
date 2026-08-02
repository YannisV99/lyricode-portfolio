<script setup lang="ts">
import { useDevice } from '@/services/viewService'

defineProps({
  left: {
    type: Boolean,
    default: false,
  },
  right: {
    type: Boolean,
    default: false,
  },
})

const { isDesktop } = useDevice()
</script>

<template>
  <div class="hero-card">
    <div v-if="left && right" class="hero-content grid" :class="{ 'mobile-view': !isDesktop }">
      <div v-if="left" class="left">
        <slot name="left"></slot>
      </div>
      <div v-if="right" class="right">
        <slot name="right"></slot>
      </div>
    </div>
    <div v-else class="hero-content" :class="{ 'mobile-view': !isDesktop }">
      <slot name="content"></slot>
    </div>
  </div>
</template>

<style scoped lang="scss">
.hero-card {
  .hero-content {
    min-height: calc(100% - 70px);
    position: relative;
    margin: 40px 0;
    padding: 70px 70px;
    border-radius: $border-radius;
    background:
      /* Keep the grid dots (top layer) */
      radial-gradient(circle at 20% 12%, $gray-700 0 1px, transparent 1.5px) 0 0 / 50px 50px,
      /* 2. Red Orange Light */
      radial-gradient(circle at 10% 30%, $hero-card-red-color, transparent 20rem),
      /* 3. Yellow Green Light */
      radial-gradient(circle at 90% 10%, $hero-card-green-color, transparent 10rem),
      /* 4. Cyan Blue Light */
      radial-gradient(circle at 30% 80%, $hero-card-blue-color, transparent 15rem),
      /* 5. Pink Purple Light */
      radial-gradient(circle at 70% 85%, $hero-card-purple-color, transparent 15rem),
      /* 6. Dark Background (bottom layer) */ $hero-card-bg-color;
    box-shadow: $hero-card-shadow;
    overflow: visible;

    .left {
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .right {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
    }

    &.grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(320px, 0.95fr);
      align-items: center;
      gap: 50px;
    }

    &.mobile-view {
      display: flex;
      flex-direction: column;
      padding: 30px;
      margin: 20px 0;
    }
  }
}
</style>
