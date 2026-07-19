<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <RouterView />
</template>

<style lang="scss">
html {
  -webkit-tap-highlight-color: transparent;

  body {
    margin: 0;
    font-family: $font-family;
    color: $white;
    background-color: $bg-color;
    user-select: none;
  }
}
</style>
