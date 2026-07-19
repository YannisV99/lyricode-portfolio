<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

defineProps({
  color: {
    type: String,
    default: 'primary',
  },
  icon: {
    type: Boolean,
    default: true,
  },
  title: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <div class="base-button" :class="color">
    <FontAwesomeIcon v-if="icon" icon="fa-solid fa-angle-right" class="icon" />
    <span v-if="title">{{ title }}</span>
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
  cursor: pointer;
  transition: $transition;
  text-decoration: none;

  &:hover {
    .icon {
      transform: translateX(4px);
    }
  }

  .icon {
    color: $blue;
    transition: $transition-ease;
  }

  &.primary {
    color: $white;
    box-shadow: 5px 5px 0 $blue;
  }

  &.red {
    color: $white;
    box-shadow: 5px 5px 0 $red;
  }

  &.yellow {
    color: $white;
    box-shadow: 5px 5px 0 $yellow;
  }

  &.green {
    color: $white;
    box-shadow: 5px 5px 0 $green;
  }
}
</style>
