<script setup lang="ts">
import type { ProjectInterface } from '@/interfaces'

import { AboutCard, AvatarCard, HeroCard, ProjectCard, SkillCard } from '@/component/cards'
import { BaseTag } from '@/component/tags'
import { BaseButton } from '@/component/buttons'
import { PageTitle } from '@/component/labels'
import { BaseGrid } from '@/component/grids'

const projectList: ProjectInterface[] = [
  {
    title: 'Smart Locker System',
    color: 'blue',
    brandColor: 'l-n-r',
    brandName: 'LOCK & ROLL',
    description:
      'Successfully developed and deployed the entire front-end ecosystem for a smart locker system, including a Kiosk Web interface optimized for touch interaction, a real-time User Web app for billing status, and a comprehensive Admin Dashboard for operational monitoring. Focused on component reusability and bulletproof error handling.',
    tagList: [
      'VUE3',
      'TypeScript',
      'Multi-Platform UI',
      'Component Architecture',
      'Error Handling',
    ],
  },
  {
    title: 'Smart Energy Meter System',
    color: 'orange',
    brandColor: 'splinergy',
    brandName: 'SPLINERGY',
    description:
      'Responsible for the interface design and function development of Smart Energy Meter for rental housing...',
    tagList: ['Vue3', 'TypeScript', 'Energy Monitoring', 'Dashboard'],
  },
]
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
        <BaseButton
          shadow-color="blue"
          title="View Projects"
          front-icon="fa-solid fa-angle-right"
        />
      </template>
      <template #right>
        <AvatarCard color="primary" :icon="false" />
      </template>
    </HeroCard>

    <div class="section">
      <PageTitle title="About Me" />
      <BaseGrid>
        <AboutCard id="about" />
        <SkillCard id="skills" color="purple" title="Skills" sec-title="Tools" />
      </BaseGrid>
    </div>

    <div class="section" id="projects">
      <PageTitle title="Projects" />
      <BaseGrid>
        <ProjectCard
          v-for="project in projectList"
          :key="project.brandName"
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
      <PageTitle title="Contact Me" />
      <div class="tags">
        <BaseButton
          :is-front-icon="true"
          front-icon="fa-brands fa-instagram"
          :is-dark-bg="true"
          shadow-color="purple"
          :is-transform="false"
        />
        <BaseButton
          :is-front-icon="true"
          front-icon="fa-brands fa-github"
          :is-dark-bg="true"
          shadow-color="purple"
          :is-transform="false"
        />
        <BaseButton
          :is-front-icon="true"
          front-icon="fa-brands fa-whatsapp"
          :is-dark-bg="true"
          shadow-color="green"
          :is-transform="false"
        />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.home {
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: min($max-width, calc(100% - 30px));
  margin: 0 auto;
  margin-bottom: 40px;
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
