<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

defineProps({
  icon: {
    type: String,
    default: '',
  },
  text: {
    type: String,
    default: '',
  },
  color: {
    type: String,
    default: '',
  },
  isDark: {
    type: Boolean,
    default: true,
  },
})
</script>

<template>
  <div class="base-tag" :class="{ dark: isDark }">
    <FontAwesomeIcon v-if="icon" :icon="icon" class="icon" :class="color" />
    <span v-if="text" class="text">{{ text }}</span>
  </div>
</template>

<style scoped lang="scss">
.base-tag {
  width: fit-content;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
  border: 1px solid $border-color;
  border-radius: $border-radius-rounded;
  background: $button-bg-color;

  &.dark {
    background: $bg-color;
  }

  .icon {
    @each $name, $color in $theme-colors {
      &.#{$name} {
        color: $color;
      }
    }
  }

  .text {
    color: $white;
    font-size: $font-size-sm;
    font-weight: $font-weight-bold;
  }
}
</style>
