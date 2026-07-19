<script setup lang="ts">
import Avatar from '@/assets/images/avatar.png'
import { BaseButton } from '@/component/buttons'
</script>

<template>
  <div class="avatar-card">
    <div class="avatar-container">
      <img :src="Avatar" alt="Yannis 3D Avatar" class="image" />
    </div>
    <BaseButton
      class="small-card"
      color="primary"
      :icon="false"
      title="Ambition. Practice. Value."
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
    }
  }

  .small-card {
    position: absolute;
    right: 30px;
    bottom: 70px;
    z-index: 3;
    width: fit-content;
    padding: 0 10px;
    border: 1px solid $border-color;
    border-radius: $border-radius;
    background: $hero-card-bg-color;
    animation: floaty 4.8s ease-in-out infinite reverse;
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
