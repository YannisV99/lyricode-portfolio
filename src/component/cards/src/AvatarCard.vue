<script setup lang="ts">
import { useDevice } from '@/services/viewService'
import { useI18n } from 'vue-i18n';

import Avatar from '@/assets/images/avatar.png'

import { BaseButton } from '@/component/buttons'

const { isDesktop } = useDevice()
const { t } = useI18n()
</script>

<template>
  <div class="avatar-card" :class="{ 'mobile-view': !isDesktop }">
    <div class="avatar-container">
      <img :src="Avatar" alt="Yannis 3D Avatar" class="image" />
    </div>
    <BaseButton
      class="small-card"
      shadow-color="blue"
      :is-front-icon="false"
      :title="t('avatar.title')"
      :is-hover="false"
      :is-dark-bg="true"
    />
  </div>
</template>

<style scoped lang="scss">
.avatar-card::before {
  content: '';
  position: absolute;
  inset: auto 1% -8% 1%;
  height: 30%;
  background: radial-gradient(ellipse at center, $avatar-card-before-color 0 30%, transparent 70%);
  filter: blur(18px);
  opacity: 0.85;
}

.avatar-card {
  width: min(440px, 90%);
  aspect-ratio: 0.7;
  position: relative;
  display: grid;
  place-items: end center;
  border: 0;
  border-radius: $border-radius;
  background:
    radial-gradient(circle at 58% 28%, $avatar-card-bg-primary-color, transparent 10rem),
    radial-gradient(circle at 10% 30%, $avatar-card-bg-secondary-color, transparent 20rem),
    linear-gradient(180deg, $avatar-card-linear-color, rgba(255, 255, 255, 0));
  overflow: hidden;
  animation: floaty 5.8s ease-in-out infinite;

  .avatar-container {
    position: relative;
    min-height: $avatar-card-height;
    display: grid;
    place-items: center;

    .image {
      height: $image-height;
      max-width: 100%;
      object-fit: contain;
    }
  }

  .small-card {
    position: absolute;
    right: 30px;
    bottom: 70px;
    z-index: 3;
    animation: floaty 4.8s ease-in-out infinite reverse;
  }

  &.mobile-view {
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;

    .image {
      height: 100%;
      max-height: 450px;
      width: auto;
      margin: 0 auto;
    }

    .small-card {
      right: 20px;
      bottom: 20px;
    }
  }
}

@keyframes floaty {
  0%,
  100% {
    transform: translateY(0) rotate(-1deg);
  }

  50% {
    transform: translateY(-14px) rotate(1deg);
  }
}
</style>
