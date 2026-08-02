<script setup lang="ts">
import type { PropType } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

import { useDevice } from '@/services/viewService'

import { BaseCard } from '@/component/cards'
import { BaseTag } from '@/component/tags'
import { BaseButton } from '@/component/buttons'

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    default: '',
  },
  color: {
    type: String,
    default: '',
  },
  brandColor: {
    type: String,
    default: '',
  },
  brandName: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    default: '',
  },
  tagList: {
    type: Array as PropType<string[]>,
    default: () => [],
  },
})

const router = useRouter()
const { isDesktop } = useDevice()
const { t } = useI18n()

const handleNavDetail = () => {
  router.push({
    name: 'ProjectDetail',
    params: { id: props.id },
  })
}
</script>

<template>
  <BaseCard :color="color" :padding="false">
    <div class="project-card" :class="{ 'mobile-view': !isDesktop }">
      <div class="project-cover" :class="brandColor">
        <span class="title" :class="brandColor">{{ title }}</span>
      </div>
      <div class="project-body">
        <span class="brand-name" :class="brandColor">{{ brandName }}</span>
        <span class="description">{{ description }}</span>
        <div class="tags">
          <BaseTag v-for="tag in tagList" :key="tag" :name="tag" />
        </div>
        <BaseButton
          shadow-color="white"
          :is-front-icon="false"
          :title="t('button.checkDetails')"
          :is-dark-bg="true"
          :is-back-icon="true"
          back-icon="fa-solid fa-arrow-right"
          @click="handleNavDetail"
        />
      </div>
    </div>
  </BaseCard>
</template>

<style scoped lang="scss">
.project-card {
  min-height: $project-card-height;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: $transition;

  .project-cover {
    position: relative;
    height: 175px;
    overflow: hidden;

    &::before,
    &::after {
      content: '';
      position: absolute;
      transition: transform 250ms ease;
    }

    &::before {
      inset: 18px;
      border: 2px solid $white;
      border-radius: $border-radius;
    }

    &::after {
      width: 150px;
      height: 150px;
      right: -25px;
      bottom: -40px;
      border-radius: 50%;
      background: $gray-100;
      box-shadow: -80px -25px 0 $gray-100;
    }

    @each $name, $brandColor in $brand-colors {
      &.#{$name} {
        &::after {
          background: $brandColor;
        }
      }
    }

    &:hover::before {
      transform: scale(1.01);
    }

    &:hover::after {
      transform: scale(1.04) rotate(8deg);
    }

    .title {
      position: absolute;
      left: 25px;
      bottom: 25px;
      font-size: $font-size;
      font-weight: $font-weight-bold;
      text-transform: uppercase;

      @each $name, $brandColor in $brand-colors {
        &.#{$name} {
          color: $brandColor;
        }
      }
    }
  }

  .project-body {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: 20px;
    gap: 15px;

    .brand-name {
      font-size: $font-size-lg;
      font-weight: $font-weight-bold;

      @each $name, $brandColor in $brand-colors {
        &.#{$name} {
          color: $brandColor;
        }
      }
    }

    .description {
      font-size: $font-size;
    }

    .tags {
      @include tags-wrapper;
    }
  }

  &.mobile-view {
    .project-cover {
      position: relative;
      height: 135px;
      overflow: hidden;

      &::before,
      &::after {
        content: '';
        position: absolute;
        transition: transform 250ms ease;
      }

      &::before {
        inset: 18px;
        border: 2px solid $white;
        border-radius: $border-radius;
      }

      &::after {
        width: 100px;
        height: 100px;
        right: -25px;
        bottom: -40px;
        border-radius: 50%;
        background: $gray-100;
        box-shadow: -80px -25px 0 $gray-100;
      }

      @each $name, $brandColor in $brand-colors {
        &.#{$name} {
          &::after {
            background: $brandColor;
          }
        }
      }

      &:hover::before {
        transform: scale(1.01);
      }

      &:hover::after {
        transform: scale(1.04) rotate(8deg);
      }

      .title {
        top: 25px;
        font-size: $font-size-xs;
      }
    }

    .project-body {
      flex: 1;
      display: flex;
      flex-direction: column;
      padding: 20px;
      gap: 10px;

      .brand-name {
        font-size: $font-size;
        font-weight: $font-weight-bold;

        @each $name, $brandColor in $brand-colors {
          &.#{$name} {
            color: $brandColor;
          }
        }
      }

      .description {
        font-size: $font-size-sm;
      }

      .tags {
        @include tags-wrapper;
      }
    }
  }
}
</style>
