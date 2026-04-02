<template>
  <button
    :class="buttonClasses"
    @click="$emit('click')"
    @keydown.enter="$emit('click')"
  >
    <span class="text-lg font-medium">{{ label }}</span>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  label: string
  variant?: 'number' | 'operator' | 'scientific' | 'clear' | 'equals'
  span?: boolean
}>()

const emit = defineEmits<{
  click: []
}>()

const buttonClasses = computed(() => {
  const base = 'rounded-xl transition-all duration-200 active:scale-95 font-semibold py-4 px-3'
  const span = props.span ? 'col-span-2' : ''
  
  const variants = {
    number: 'bg-white/5 hover:bg-white/10 text-white border border-white/10',
    operator: 'bg-purple-600/20 hover:bg-purple-600/30 text-purple-400 border border-purple-500/30',
    scientific: 'bg-teal-600/20 hover:bg-teal-600/30 text-teal-400 border border-teal-500/30 text-sm',
    clear: 'bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-500/30',
    equals: 'bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white shadow-lg shadow-purple-600/30'
  }
  
  return `${base} ${span} ${variants[props.variant || 'number']}`
})
</script>