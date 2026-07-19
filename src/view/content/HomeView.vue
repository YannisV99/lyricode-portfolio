<script setup lang="ts">
import { AvatarCard, HeroCard } from '@/component/cards'
import { BaseTag } from '@/component/tags'

import { BaseButton } from '@/component/buttons'
</script>

<template>
  <div class="home">
    <HeroCard :left="true" :right="true">
      <template #left>
        <BaseTag icon="fa-solid fa-star" text="Frontend Engineer" color="yellow" />
        <div class="hero-text">
          <span class="hero-title"
            >Every little step makes the big stage. Working hard for that 1% value. I am the
            creator.</span
          >
          <span class="hero-description"
            >Hi, I'm Yannis Voo. I am a Frontend Engineer. I have experience written "Smart Locker"
            for Residence, Exhibition Halls, and Bus Terminals, and I have also been responsible for
            the interface design and function development of "Smart Energy Meter" for rental
            housing.</span
          >
        </div>
        <BaseButton color="primary" title="View Projects" />
      </template>
      <template #right>
        <AvatarCard color="primary" :icon="false" />
      </template>
    </HeroCard>
  </div>
</template>

<style scoped lang="scss">
.home {
  .hero-text {
    display: flex;
    flex-direction: column;
    gap: 20px;

    .hero-title {
      font-size: 70px;
      line-height: 1;
      letter-spacing: 0;
      font-weight: $font-weight-bold;
    }

    .hero-description {
      margin-bottom: 30px;
      color: $gray-100;
      font-size: $font-size-lg;
      line-height: 1.5;
    }
  }
}
</style>
