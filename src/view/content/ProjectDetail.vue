<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

import { getProjectDetails } from '@/services/projectService'
import { useDevice } from '@/services/viewService'
import type { SegmentInterface } from '@/interfaces'

import { BaseCard, HeroCard } from '@/component/cards'
import { BaseSegment } from '@/component/segments'
import { BaseButton } from '@/component/buttons'
import { PageTitle } from '@/component/labels'
import { BaseGrid } from '@/component/grids'
import { BaseTag } from '@/component/tags'

defineProps({
  brandName: {
    type: String,
    default: '',
  },
  brandDescription: {
    type: String,
    default: '',
  },
})

const { isDesktop } = useDevice()
const route = useRoute()
const router = useRouter()
const { t } = useI18n()

const projectDetail = computed(() => getProjectDetails(t))

const currentProject = computed(() => {
  const paramId = route.params.id
  return projectDetail.value.find((item) => item.id === paramId)
})

const currentSegment = computed(() => {
  if (!currentProject.value?.subSegment) return null
  return currentProject.value.subSegment.find((item) => item.id === defaultSegment.value)
})

const handleBack = () => {
  router.push({ name: 'Home', hash: '#projects' })
}

const isPreviewOpen = ref(false)
const previewMedia = ref<{ type: 'image' | 'video'; src: string; title: string } | null>(null)

const handleOpenPreview = (item: { type: 'image' | 'video'; src: string; title: string }) => {
  if (!item.src) return
  previewMedia.value = item
  isPreviewOpen.value = true
}

const handleClosePreview = () => {
  isPreviewOpen.value = false
  previewMedia.value = null
}

const defaultSegment = ref('')

const segmentOptions = computed<SegmentInterface[]>(() => {
  if (!currentProject.value?.subSegment) return []

  return currentProject.value.subSegment.map((segment) => ({
    value: segment.id,
    label: segment.label || segment.id,
  }))
})

watch(
  currentProject,
  (newProject) => {
    if (newProject?.subSegment && newProject.subSegment.length > 0) {
      defaultSegment.value = newProject.subSegment[0]?.id ?? ''
    }
  },
  {
    immediate: true,
  },
)
</script>

<template>
  <div class="project-detail" :class="{ 'mobile-view': !isDesktop }">
    <HeroCard v-if="currentProject">
      <template #content>
        <div class="hero-content">
          <div class="flex-wrapper">
            <img :src="currentProject.logo" alt="Lock & Roll Logo" class="logo-image" />
            <div class="title-section">
              <span class="title">{{ currentProject.title }}</span>
              <span class="subtitle">{{ currentProject.subtitle }}</span>
            </div>
          </div>

          <a
            v-if="currentProject.officialSite"
            :href="currentProject.officialSite"
            target="_blank"
            class="official-link"
          >
            <BaseButton
              shadow-color="blue"
              :is-front-icon="false"
              :title="t('button.viewOfficialWebsite')"
              :is-back-icon="true"
              back-icon="fa-solid fa-arrow-right"
            />
          </a>
        </div>
      </template>
    </HeroCard>

    <div class="segment-container">
      <BaseSegment v-model="defaultSegment" :options="segmentOptions" />
    </div>

    <!-- Overview -->
    <div v-if="currentSegment" class="section">
      <PageTitle :title="t('pageTitle.overview')" />
      <BaseGrid>
        <BaseCard color="blue">
          <span class="description">{{ currentSegment.overview.description }}</span>
        </BaseCard>
        <BaseCard color="purple">
          <span class="card-title">{{ t('pageTitle.solved') }}</span>
          <div class="tags">
            <BaseTag v-for="tag in currentSegment.overview.solved" :key="tag" :name="tag" />
          </div>
        </BaseCard>
      </BaseGrid>
    </div>

    <!-- Highlights -->
    <div v-if="currentSegment" class="section">
      <PageTitle :title="t('pageTitle.highlights')" />
      <BaseGrid>
        <BaseCard color="yellow" v-for="item in currentSegment.highlights" :key="item.title">
          <span class="highlight-title">{{ item.title }}</span>
          <span class="highlight-desc">{{ item.description }}</span>
        </BaseCard>
      </BaseGrid>
    </div>

    <!-- UI & Animation Showcase -->
    <div v-if="currentSegment" class="section">
      <PageTitle :title="t('pageTitle.showcase')" />
      <BaseGrid>
        <BaseCard v-for="showcase in currentSegment.showcase" :key="showcase.title" color="blue">
          <div
            v-if="showcase.src"
            class="media-container clickable"
            @click="handleOpenPreview(showcase)"
          >
            <video
              v-if="showcase.type === 'video'"
              :src="showcase.src"
              autoplay
              loop
              muted
              playsinline
              class="media-element"
            ></video>
            <img
              v-else-if="showcase.type === 'image'"
              :src="showcase.src"
              :alt="showcase.title"
              class="media-element"
            />

            <div class="overlay-hint">
              <FontAwesomeIcon icon="fa-solid fa-expand" class="expand-icon" />
              <span>{{ t('button.clickToViewFullScreen') }}</span>
            </div>
          </div>
          <div v-else class="media-placeholder">
            <FontAwesomeIcon icon="fa-solid fa-film" class="icon" />
            <span>{{ t('button.addScreenshotOrVideo') }}</span>
          </div>
          <span class="showcase-title">{{ showcase.title }}</span>
        </BaseCard>
      </BaseGrid>

      <Teleport to="body">
        <div
          v-if="isPreviewOpen && previewMedia"
          class="preview-modal-backdrop"
          @click.self="handleClosePreview"
          :class="{ 'mobile-view': !isDesktop }"
        >
          <div class="modal-content">
            <button class="close-btn" @click="handleClosePreview">
              <FontAwesomeIcon icon="fa-solid fa-xmark" />
            </button>

            <div class="media-wrapper">
              <video
                v-if="previewMedia.type === 'video'"
                :src="previewMedia.src"
                controls
                autoplay
                class="full-media"
              ></video>

              <img v-else :src="previewMedia.src" :alt="previewMedia.title" class="full-media" />
            </div>
            <span class="modal-title">{{ previewMedia.title }}</span>
          </div>
        </div>
      </Teleport>
    </div>

    <div class="back-button">
      <BaseButton
        :title="t('button.backToAllProjects')"
        @click="handleBack"
        shadow-color="blue"
        front-icon="fa-solid fa-arrow-left"
        :is-front-icon="true"
      />
    </div>
  </div>
</template>

<style scoped lang="scss">
.project-detail {
  display: flex;
  flex-direction: column;
  gap: 40px;

  .hero-content {
    display: flex;
    align-items: center;
    justify-content: space-between;

    .flex-wrapper {
      display: flex;
      gap: 20px;

      .logo-image {
        height: 90px;
      }

      .title-section {
        max-width: 75%;
        display: flex;
        flex-direction: column;
        justify-content: space-between;

        .title {
          font-size: $font-size-3xl;
          font-weight: $font-weight-bold;
        }
      }
    }

    .official-link {
      text-decoration: none;
    }
  }

  .segment-container {
    margin-bottom: -30px;
  }

  .section {
    display: flex;
    flex-direction: column;
    gap: 20px;

    .card-title {
      font-size: $font-size-xl;
      font-weight: $font-weight-bold;
    }

    .tags {
      @include tags-wrapper;
    }

    .highlight-title {
      font-size: $font-size-lg;
      font-weight: $font-weight-bold;
      color: $bg-color;
    }

    .highlight-desc {
      color: $gray-100;
      font-size: $font-size;
      color: $bg-color;
    }

    .media-container {
      position: relative;
      width: 100%;
      height: 350px;
      border-radius: $border-radius;
      overflow: hidden;
      background-color: rgba($white, 0.05);
      display: flex;
      align-items: center;
      justify-content: center;

      &.clickable {
        cursor: pointer;

        &:hover {
          .media-element,
          .media-element-img {
            transform: scale(1.05);
          }

          .overlay-hint {
            opacity: 1;
          }
        }
      }

      .media-element {
        height: 100%;
        object-fit: cover;
        display: block;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .overlay-hint {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.6);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 10px;
        color: $white;
        font-size: $font-size-sm;
        opacity: 0;
        transition: opacity 0.3s ease;

        .expand-icon {
          font-size: 20px;
        }
      }
    }

    .media-placeholder {
      height: 180px;
      background: rgba($white, 0.05);
      border: 1px dashed $border-color;
      border-radius: $border-radius;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 10px;
      color: $gray-100;

      .icon {
        font-size: 24px;
      }
    }

    .showcase-title {
      text-align: center;
      font-size: $font-size-sm;
      color: $gray-100;
    }

    .description {
      font-size: $font-size-lg;
    }
  }

  .back-button {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &.mobile-view {
    margin-top: 10px;
    gap: 20px;

    .hero-content {
      display: flex;
      flex-direction: column;
      gap: 20px;

      .flex-wrapper {
        display: flex;
        flex-direction: column;
        gap: 10px;

        .logo-image {
          height: 70px;
          object-fit: contain;
        }

        .title-section {
          max-width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;

          .title {
            font-size: $font-size-2xl;
            font-weight: $font-weight-bold;
          }

          .subtitle {
            font-size: $font-size-sm;
          }
        }
      }
    }
  }

  .section {
    gap: 10px;

    .description {
      font-size: $font-size;
    }
  }
}
</style>

<style lang="scss">
.preview-modal-backdrop {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(8px);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  box-sizing: border-box;

  .modal-content {
    position: relative;
    max-width: 90vw;
    max-height: 90vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;

    .close-btn {
      position: absolute;
      top: -40px;
      right: 0;
      background: transparent;
      border: none;
      color: $white;
      font-size: 24px;
      cursor: pointer;
      transition: opacity 0.2s;

      &:hover {
        opacity: 0.7;
      }
    }

    .media-wrapper {
      max-width: 100%;
      max-height: 80vh;
      border-radius: $border-radius;
      overflow: hidden;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
      display: flex;
      justify-content: center;
      align-items: center;

      .full-media {
        display: block;
        max-width: 100%;
        max-height: 80vh;
        object-fit: contain;
      }
    }

    .modal-title {
      color: $white;
      font-size: $font-size-lg;
      font-weight: $font-weight-bold;
    }
  }

  &.mobile-view {
    padding: 10px;

    .modal-content {
      width: 100%;
      max-width: 100vw;
      max-height: 92vh;
      gap: 8px;

      .close-btn {
        top: -40px;
        right: 10px;
        z-index: 10;
        background: rgba(0, 0, 0, 0.6);
        backdrop-filter: blur(4px);
      }

      .media-wrapper {
        max-height: 100%;
        width: 100%;

        .full-media {
          max-height: 80vh;
          height: auto;
          width: 95%;
          border-radius: $border-radius;
          object-fit: contain;
        }
      }

      .modal-title {
        font-size: $font-size-xs;
        padding: 0 10px;
      }
    }
  }
}
</style>
