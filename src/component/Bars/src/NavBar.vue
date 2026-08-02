<script setup lang="ts">
import LogoImage from '@/assets/images/logo_text_only.png'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { computed } from 'vue'
import { useStorage } from '@vueuse/core'

import { useDevice } from '@/services/viewService'

import { BaseDropdown, BaseDropdownItem } from '@/component/dropdowns'

const { isDesktop } = useDevice()
const router = useRouter()
const { t, locale } = useI18n()

const storageLang = useStorage('lyricode.portfolio.lang', locale.value || 'en')
locale.value = storageLang.value

const navLinks = computed(() => [
  { value: 'about', label: t('nav.about') },
  { value: 'projects', label: t('nav.projects') },
  { value: 'skills', label: t('nav.skills') },
  { value: 'contact', label: t('nav.contact') },
])

const languages = [
  { code: 'en', label: 'English', flag: 'https://flagcdn.com/w80/us.png' },
  { code: 'ch', label: '中文', flag: 'https://flagcdn.com/w80/cn.png' },
  { code: 'bm', label: 'Malay', flag: 'https://flagcdn.com/w80/my.png' },
]

const handleNav = (value: string) => {
  router.push({ hash: `#${value}` })
}

const handleLang = (code: string) => {
  locale.value = code
  storageLang.value = code
}
</script>

<template>
  <div class="nav-bar">
    <div class="nav-container" :class="{ 'mobile-view': !isDesktop }">
      <div class="brand-container">
        <img :src="LogoImage" alt="LyriCode Logo" class="brand-image" />
      </div>

      <div class="right-section">
        <div v-if="isDesktop" class="nav-links-container">
          <span
            v-for="item in navLinks"
            :key="item.value"
            class="nav-link"
            @click="handleNav(item.value)"
            >{{ item.label }}</span
          >
        </div>

        <BaseDropdown class="lang-dropdown">
          <template #trigger>
            <div class="lang-trigger-btn">
              <FontAwesomeIcon icon="fa-solid fa-language" />
            </div>
          </template>

          <template #default="{ close }">
            <div class="lang-grid">
              <BaseDropdownItem
                v-for="lang in languages"
                :key="lang.code"
                class="lang-card"
                :class="{ active: locale === lang.code }"
                @click="(handleLang(lang.code), close())"
              >
                <div class="flag-box">
                  <img :src="lang.flag" :alt="lang.label" class="flag-img" />
                </div>
                <span class="lang-text">{{ lang.label }}</span>
              </BaseDropdownItem>
            </div>
          </template>
        </BaseDropdown>

        <BaseDropdown v-if="!isDesktop" v-slot="{ close }">
          <BaseDropdownItem
            v-for="item in navLinks"
            :key="item.value"
            @click="(handleNav(item.value), close())"
            >{{ item.label }}</BaseDropdownItem
          >
        </BaseDropdown>
      </div>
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

    .right-section {
      display: flex;
      align-items: center;
      gap: 15px;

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

      .lang-dropdown {
        .lang-trigger-btn {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 5px 10px;
          color: $white;
          font-weight: $font-weight-bold;
          border-radius: $border-radius;
          transition: $transition;
        }

        .lang-grid {
          display: flex;
          gap: 10px;
          padding: 5px;
          justify-content: center;

          .lang-card {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 10px 12px;
            border: 2px solid $border-color;
            background: $white;
            min-width: 60px;

            .flag-box {
              width: 36px;
              height: 24px;
              margin-bottom: 5px;
              display: flex;
              align-items: center;
              justify-content: center;

              .flag-img {
                width: 100%;
                height: 100%;
                object-fit: contain;
                border-radius: 5px;
                border: 1px solid $border-color;
                box-shadow: 0 1px 2px $border-color;
              }
            }

            .lang-text {
              font-size: $font-size-xs;
              font-weight: bold;
              color: $nav-color;
            }

            &:hover {
              background: $white;
              transform: translateY(-2px);
            }
            &:active {
              transform: translateY(2px);
              border-bottom-width: 2px;
            }

            &.active {
              border-color: $dark-blue;
              background: $blue;

              .lang-text {
                color: $dark-blue;
              }
            }
          }
        }
      }
    }
  }
}
</style>
