<script setup lang="ts">
import type { ProjectInterface } from '@/interfaces'
import { useDevice } from '@/services/viewService'
import { useI18n } from 'vue-i18n'
import { computed } from 'vue'

import { AboutCard, AvatarCard, HeroCard, ProjectCard, SkillCard } from '@/component/cards'
import { BaseTag } from '@/component/tags'
import { BaseButton } from '@/component/buttons'
import { PageTitle } from '@/component/labels'
import { BaseGrid } from '@/component/grids'

const { isDesktop } = useDevice()
const { t } = useI18n()

const projectList = computed<ProjectInterface[]>(() => [
  {
    id: 'lock-n-roll',
    title: t('projectList.lNR.title'),
    color: 'blue',
    brandColor: 'l-n-r',
    brandName: t('projectList.lNR.brandName'),
    description: t('projectList.lNR.description'),
    tagList: ['VUE3', 'TypeScript', 'Translation', 'Auth Session'],
  },
  {
    id: 'splinergy',
    title: t('projectList.splinergy.title'),
    color: 'orange',
    brandColor: 'splinergy',
    brandName: t('projectList.splinergy.brandName'),
    description: t('projectList.splinergy.description'),
    tagList: ['VUE3', 'TypeScript', 'Data Visualization', 'Admin & Client'],
  },
])
</script>

<template>
  <div class="home" :class="{ 'mobile-view': !isDesktop }">
    <HeroCard :left="true" :right="true">
      <template #left>
        <BaseTag name="Star" />
        <div class="hero-text">
          <span class="hero-title">{{ t('hero.title') }}</span>
          <span class="hero-description">{{ t('hero.description') }}</span>
        </div>
      </template>
      <template #right>
        <AvatarCard color="primary" :icon="false" />
      </template>
    </HeroCard>

    <div class="section">
      <PageTitle :title="t('pageTitle.about.aboutMe')" />
      <BaseGrid>
        <AboutCard id="about" />
        <SkillCard
          id="skills"
          color="purple"
          :title="t('pageTitle.about.skills')"
          :sec-title="t('pageTitle.about.tools')"
        />
      </BaseGrid>
    </div>

    <div class="section" id="projects">
      <PageTitle :title="t('pageTitle.projects')" />
      <BaseGrid>
        <ProjectCard
          v-for="project in projectList"
          :key="project.brandName"
          :id="project.id"
          :title="project.title"
          :color="project.color"
          :brand-color="project.brandColor"
          :brand-name="project.brandName"
          :description="project.description"
          :tag-list="project.tagList"
        />
      </BaseGrid>
    </div>

    <div class="section" id="contact">
      <PageTitle :title="t('pageTitle.contact')" />
      <div class="tags">
        <a href="https://www.instagram.com/lyricode_8" target="_blank">
          <BaseButton
            :is-front-icon="true"
            front-icon="fa-brands fa-instagram"
            :is-dark-bg="true"
            shadow-color="pink"
            :is-transform="false"
          />
        </a>

        <a href="https://github.com/YannisV99" target="_blank">
          <BaseButton
            :is-front-icon="true"
            front-icon="fa-brands fa-github"
            :is-dark-bg="true"
            shadow-color="purple"
            :is-transform="false"
          />
        </a>

        <a href="https://wa.me/109368129" target="_blank">
          <BaseButton
            :is-front-icon="true"
            front-icon="fa-brands fa-whatsapp"
            :is-dark-bg="true"
            shadow-color="green"
            :is-transform="false"
          />
        </a>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.home {
  display: flex;
  flex-direction: column;
  gap: 40px;

  .hero-text {
    margin-top: 20px;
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

  &.mobile-view {
    margin-top: 10px;
    gap: 20px;

    .hero-title {
      font-size: $font-size-2xl;
    }

    .hero-description {
      font-size: $font-size;
    }
  }

  .section {
    gap: 10px;
  }
}

.section {
  display: flex;
  flex-direction: column;
  gap: 20px;

  .tags {
    @include tags-wrapper;
  }
}
</style>
