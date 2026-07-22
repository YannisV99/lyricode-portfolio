<script setup lang="ts">
defineProps({
  color: {
    type: String,
    default: '',
  },
  padding: {
    type: Boolean,
    default: true,
  },
})
</script>

<template>
  <div class="base-card" :class="[color, { padding }]">
    <slot></slot>
  </div>
</template>

<style scoped lang="scss">
.base-card {
  display: flex;
  flex-direction: column;
  background-color: $white;
  border-radius: $border-radius;
  gap: 10px;

  &.padding {
    padding: 25px;
  }

  @each $name, $color in $theme-colors {
    &.#{$name} {
      background-color: $color;
    }
  }
}
</style>
