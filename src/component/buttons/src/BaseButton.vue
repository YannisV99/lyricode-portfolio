<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

defineProps({
  shadowColor: {
    type: String,
    default: '',
  },
  isFrontIcon: {
    type: Boolean,
    default: true,
  },
  frontIcon: {
    type: String,
    default: '',
  },
  title: {
    type: String,
    default: '',
  },
  isHover: {
    type: Boolean,
    default: true,
  },
  isBackIcon: {
    type: Boolean,
    default: false,
  },
  backIcon: {
    type: String,
    default: '',
  },
  isDarkBg: {
    type: Boolean,
    default: false,
  },
  isTransform: {
    type: Boolean,
    default: true,
  },
})
</script>

<template>
  <div class="base-button" :class="[shadowColor, { hover: isHover, 'dark-bg': isDarkBg }]">
    <FontAwesomeIcon
      v-if="isFrontIcon"
      :icon="frontIcon"
      :class="[{ icon: shadowColor && isTransform }]"
    />
    <span v-if="title">{{ title }}</span>
    <FontAwesomeIcon
      v-if="isBackIcon"
      :icon="backIcon"
      :class="[{ icon: shadowColor && isTransform }]"
    />
  </div>
</template>

<style scoped lang="scss">
.base-button {
  width: fit-content;
  min-height: $button-height;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 0 20px;
  border: 1px solid $border-color;
  border-radius: $border-radius;
  font-weight: $font-weight;
  transition: $transition;
  text-decoration: none;

  &.hover {
    cursor: pointer;
  }

  &:hover {
    .icon {
      transform: translateX(4px);
    }
  }

  &.dark-bg {
    background: $hero-card-bg-color;
  }

  .icon {
    transition: $transition-ease;

    @each $name, $shadowColor in $theme-colors {
      &.#{$name} {
        color: $shadowColor;
      }
    }
  }

  @each $name, $color in $theme-colors {
    &.#{$name} {
      color: $white;
      box-shadow: 5px 5px 0 $color;
    }
  }
}
</style>
