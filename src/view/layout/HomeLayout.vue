<script setup lang="ts">
import { NavBar } from '@/component/bars'
import { BaseFooter } from '@/component/footers'
</script>

<template>
  <NavBar />
  <div class="content">
    <RouterView />
  </div>
  <BaseFooter />
</template>

<style scoped lang="scss">
.content {
  justify-content: center;
  width: min($max-width, calc(100% - 30px));
  margin: 0 auto;
  margin-bottom: 40px;
}
</style>
