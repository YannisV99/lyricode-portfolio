<script setup lang="ts"></script>

<template>
  <div class="base-dropdown-item">
    <slot></slot>
  </div>
</template>

<style scoped lang="scss">
.base-dropdown-item {
  padding: 10px 15px;
  color: $links-color;
  font-size: $font-size;
  font-weight: $font-weight;
  cursor: pointer;
  transition: $transition;
  text-align: center;
  border-radius: $border-radius;

  &:hover {
    color: $white;
    background: $links-hover;
    transform: translateY(-1px);
  }
}
</style>
