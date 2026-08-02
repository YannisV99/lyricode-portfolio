<script setup lang="ts">
import { useDevice } from '@/services/viewService'

import { BaseCard } from '@/component/cards'
import { BaseTag } from '@/component/tags'

defineProps({
  color: {
    type: String,
    default: '',
  },
  text: {
    type: String,
    default: '',
  },
  title: {
    type: String,
    default: '',
  },
  secTitle: {
    type: String,
    default: '',
  },
  secText: {
    type: String,
    default: '',
  },
})

const { isDesktop } = useDevice()

const skillTags = ['HTML', 'CSS', 'TypeScript', 'SASS', 'VUE3', 'PostgreSQL']

const toolTags = ['GitHub Desktop', 'Trae IDE', 'Visual Studio Code', 'Canva', 'Figma']
</script>

<template>
  <BaseCard color="purple" :class="{ 'mobile-view': !isDesktop }">
    <span v-if="title" class="title">{{ title }}</span>
    <span v-if="text" class="text">{{ text }}</span>
    <div class="tags">
      <BaseTag v-for="tag in skillTags" :key="tag" :name="tag" />
    </div>
    <span v-if="secTitle" class="sec-title">{{ secTitle }}</span>
    <span v-if="secText" class="sec-text">{{ secText }}</span>
    <div class="tags">
      <BaseTag v-for="tag in toolTags" :key="tag" :name="tag" />
    </div>
  </BaseCard>
</template>

<style scoped lang="scss">
.mobile-view {
  .title,
  .sec-title {
    font-size: $font-size;
  }
}

.title,
.sec-title {
  font-size: $font-size-xl;
  font-weight: $font-weight;
}

.text,
.sec-text {
  font-size: $font-size-lg;
}

.tags {
  @include tags-wrapper;
}

@each $name, $color in $theme-colors {
  &.#{$name} {
    background-color: $color;
  }
}
</style>
