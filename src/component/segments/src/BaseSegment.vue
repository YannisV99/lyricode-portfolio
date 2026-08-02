<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import type { PropType } from 'vue'

import { useDevice } from '@/services/viewService'
import type { SegmentInterface } from '@/interfaces'

const props = defineProps({
  modelValue: {
    type: [String, Number],
    required: true,
  },
  options: {
    type: Array as PropType<SegmentInterface[]>,
    default: () => [],
  },
})

const { isDesktop } = useDevice()

const emits = defineEmits<{
  (e: 'update:modelValue', value: string | number): void
  (e: 'change', value: string | number): void
}>()

const handleSelect = (value: string | number) => {
  if (value === props.modelValue) return
  emits('update:modelValue', value)
  emits('change', value)
}
</script>

<template>
  <div class="base-segment" :class="{ 'mobile-view': !isDesktop }">
    <button
      v-for="item in options"
      :key="item.value"
      class="segment-item"
      :class="{ active: modelValue === item.value }"
      type="button"
      @click="handleSelect(item.value)"
    >
      <FontAwesomeIcon v-if="item.icon" :icon="item.icon" class="icon" />
      <span class="label">{{ item.label }}</span>
    </button>
  </div>
</template>

<style scoped lang="scss">
.base-segment {
  display: inline-flex;
  align-items: center;
  background: $button-bg-color;
  padding: 5px;
  border: 1px solid $border-color;
  border-radius: $border-radius;
  gap: 5px;

  .segment-item {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 10px 20px;
    border: none;
    border-radius: calc(#{$border-radius} - 2px);
    background: transparent;
    color: $gray-100;
    font-size: $font-size;
    font-weight: $font-weight-bold;
    cursor: pointer;
    transition: $transition;

    &:hover {
      color: $white;
    }

    &.active {
      background: $bg-color;
      color: $white;
      box-shadow: $segment-shadow;
    }

    .icon {
      font-size: $font-size-sm;
    }
  }

  &.mobile-view {
    display: flex;
    margin-bottom: 20px;

    .segment-item {
      flex: 1;
      padding: 10px;
      font-size: $font-size-xs;
    }
  }
}
</style>
