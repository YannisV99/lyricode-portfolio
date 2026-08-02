<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import type { TagInterface } from '@/interfaces'
import { useDevice } from '@/services/viewService'

import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { computed } from 'vue'

const props = defineProps({
  icon: {
    type: String,
    default: '',
  },
  text: {
    type: String,
    default: '',
  },
  color: {
    type: String,
    default: '',
  },
  isDark: {
    type: Boolean,
    default: true,
  },
  name: {
    type: String,
    default: '',
  },
})

const { isDesktop } = useDevice()
const { t } = useI18n()

const TAG_MAP: Record<string, TagInterface> = {
  Star: {
    icon: 'fa-solid fa-star',
    color: 'yellow',
    i18nKey: 'career.fe',
  },
  HTML: {
    icon: 'fa-brands fa-html5',
    color: 'orange',
    i18nKey: 'tagList.html',
  },
  CSS: {
    icon: 'fa-brands fa-css3',
    color: 'blue',
    i18nKey: 'tagList.css',
  },
  TypeScript: {
    icon: 'fa-brands fa-typescript',
    color: 'blue',
    i18nKey: 'tagList.typeScript',
  },
  SASS: { icon: 'fa-brands fa-sass', color: 'purple', i18nKey: 'tagList.sass' },
  VUE3: { icon: 'fa-brands fa-vuejs', color: 'green', i18nKey: 'tagList.vue' },
  PostgreSQL: { icon: 'fa-brands fa-postgresql', color: 'blue', i18nKey: 'tagList.postgres' },
  'GitHub Desktop': {
    icon: 'fa-brands fa-github',
    color: 'purple',
    isDark: true,
    i18nKey: 'tagList.githubDesktop',
  },
  'Trae IDE': { icon: 'fa-solid fa-code', color: 'purple', isDark: true, i18nKey: 'tagList.trae' },
  'Visual Studio Code': {
    icon: 'fa-solid fa-code',
    color: 'blue',
    isDark: true,
    i18nKey: 'tagList.vsc',
  },
  Canva: {
    icon: 'fa-solid fa-wand-magic-sparkles',
    color: 'blue',
    isDark: true,
    i18nKey: 'tagList.canva',
  },
  Figma: { icon: 'fa-brands fa-figma', color: 'purple', isDark: true, i18nKey: 'tagList.figma' },
  RWD: {
    icon: 'fa-solid fa-mobile',
    color: 'white',
    isDark: true,
    i18nKey: 'tagList.responsiveDesign',
  },
  Translation: {
    icon: 'fa-solid fa-language',
    color: 'white',
    isDark: true,
    i18nKey: 'tagList.i18n',
  },
  'Admin & Client': {
    icon: 'fa-solid fa-user',
    color: 'white',
    isDark: true,
    i18nKey: 'tagList.adminNClient',
  },
  'Auth Session': {
    icon: 'fa-solid fa-key',
    color: 'white',
    isDark: true,
    i18nKey: 'tagList.authSession',
  },
  'Data Visualization': {
    icon: 'fa-solid fa-chart-simple',
    color: 'white',
    isDark: true,
    i18nKey: 'tagList.dataVisualization',
  },
}

const tagConfig = computed<TagInterface | undefined>(() => {
  return TAG_MAP[props.name]
})

const displayIcon = computed(() => props.icon || tagConfig.value?.icon || '')
const displayColor = computed(() => props.color || tagConfig.value?.color || '')
const displayIsDark = computed(() => props.isDark ?? tagConfig.value?.isDark ?? false)

const displayText = computed(() => {
  if (props.text) return props.text

  if (tagConfig.value?.i18nKey && t(tagConfig.value.i18nKey)) {
    return t(tagConfig.value.i18nKey)
  }

  return props.name
})
</script>

<template>
  <div class="base-tag" :class="{ dark: displayIsDark, 'mobile-view': !isDesktop }">
    <FontAwesomeIcon v-if="displayIcon" :icon="displayIcon" class="icon" :class="displayColor" />
    <span v-if="displayText" class="text">{{ displayText }}</span>
  </div>
</template>

<style scoped lang="scss">
.base-tag {
  width: fit-content;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
  border: 1px solid $border-color;
  border-radius: $border-radius-rounded;
  background: $button-bg-color;

  &.dark {
    background: $bg-color;
  }

  &.mobile-view {
    padding: 6px 14px;

    .text {
      font-size: $font-size-xs;
    }
  }

  .icon {
    @each $name, $color in $theme-colors {
      &.#{$name} {
        color: $color;
      }
    }
  }

  .text {
    color: $white;
    font-size: $font-size-sm;
    font-weight: $font-weight-bold;
  }
}
</style>
