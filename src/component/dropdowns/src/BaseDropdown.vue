<script setup lang="ts">
import { ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

const toggleIsOpen = ref(false)

const toggle = () => {
  toggleIsOpen.value = !toggleIsOpen.value
}

const close = () => {
  toggleIsOpen.value = false
}
</script>

<template>
  <div class="base-dropdown">
    <div class="base-dropdown-container" @click="toggle">
      <slot name="trigger" :is-open="toggleIsOpen">
        <FontAwesomeIcon
          :icon="toggleIsOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'"
          class="icon"
        />
      </slot>
    </div>
    <div class="dropdown-menu" v-if="toggleIsOpen">
      <slot :close="close"></slot>
    </div>
  </div>
</template>

<style scoped lang="scss">
.base-dropdown {
  .base-dropdown-container {
    position: relative;
    cursor: pointer;
    color: $links-color;
    border-radius: $border-radius;
    border: 1px solid $border-color;
    min-width: 40px;
    min-height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: $button-bg-color;

    .icon {
      color: $white;
      font-size: $font-size-sm;
    }
  }

  .dropdown-menu {
    position: absolute;
    top: calc(#{$nav-height} + 10px);
    left: 15px;
    right: 15px;
    box-sizing: border-box;
    padding: 10px;
    width: calc(100% - 30px);
    background: rgba($nav-color, 0.95);
    border: 1px solid $border-color;
    border-radius: $border-radius;
    display: flex;
    flex-direction: column;
    gap: 5px;
    z-index: 30;
  }
}
</style>
