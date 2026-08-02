<script setup lang="ts">
import { useDevice } from '@/services/viewService'
import { useI18n } from 'vue-i18n'

import { BaseCard } from '@/component/cards'

const { isDesktop } = useDevice()
const { t } = useI18n()
</script>

<template>
  <BaseCard color="purple" :class="{ 'mobile-view': !isDesktop }">
    <span class="text">{{ t('pageTitle.about.aboutText1') }}</span>
    <span class="text">{{ t('pageTitle.about.aboutText2') }}</span>
  </BaseCard>
</template>

<style scoped lang="scss">
.text {
  font-size: $font-size-lg;
}

.mobile-view {
  .text {
    font-size: $font-size;
  }
}
</style>
