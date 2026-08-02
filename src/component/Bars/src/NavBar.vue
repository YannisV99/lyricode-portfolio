<script setup lang="ts">
import LogoImage from '@/assets/images/logo_text_only.png'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

import { useDevice } from '@/services/viewService'

import { BaseDropdown, BaseDropdownItem } from '@/component/dropdowns'

const { isDesktop } = useDevice()
const router = useRouter()
const { t } = useI18n()

const navLinks = [
  { value: 'about', label: t('nav.about') },
  { value: 'projects', label: t('nav.projects') },
  { value: 'skills', label: t('nav.skills') },
  { value: 'contact', label: t('nav.contact') },
]

const handleNav = (value: string) => {
  router.push({ hash: `#${value}` })
}
</script>

<template>
  <div class="nav-bar">
    <div class="nav-container" :class="{ 'mobile-view': !isDesktop }">
      <div class="brand-container">
        <img :src="LogoImage" alt="LyriCode Logo" class="brand-image" />
      </div>
      <div class="nav-links-container" v-if="isDesktop">
        <span
          v-for="item in navLinks"
          :key="item.value"
          class="nav-link"
          @click="handleNav(item.value)"
          >{{ item.label }}</span
        >
      </div>
      <BaseDropdown v-else v-slot="{ close }">
        <BaseDropdownItem
          v-for="item in navLinks"
          :key="item.value"
          @click="(handleNav(item.value), close())"
          >{{ item.label }}</BaseDropdownItem
        >
      </BaseDropdown>
    </div>
  </div>
</template>

<style scoped lang="scss">
.nav-bar {
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  background: rgba($nav-color, 0.95);
  backdrop-filter: blur(5px);
  z-index: 20;

  .nav-container {
    width: min($max-width, calc(100% - 30px));
    height: $nav-height;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;

    .brand-container {
      display: flex;
      align-items: center;
      cursor: pointer;

      .brand-image {
        height: $nav-height;
      }

      .brand-text {
        font-size: $font-size;
        font-weight: $font-weight;
        color: $white;
      }
    }

    &.mobile-view {
      height: $nav-mobile-height;

      .brand-image {
        height: $nav-mobile-height;
      }
    }

    .nav-links-container {
      display: flex;
      gap: 20px;

      .nav-link {
        border-radius: $border-radius;
        padding: 10px 15px;
        color: $links-color;
        font-size: $font-size;
        font-weight: $font-weight;
        transition: $transition;

        &:hover {
          cursor: pointer;
          color: $white;
          background: $links-hover;
          transform: translateY(-1px);
        }
      }
    }
  }
}
</style>
