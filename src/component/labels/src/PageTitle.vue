<script setup lang="ts">
defineProps({
  title: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <div class="page-title">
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
}
</style>
