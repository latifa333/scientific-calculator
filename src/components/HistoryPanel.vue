<template>
  <div class="bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10 h-full flex flex-col">
    <div class="flex justify-between items-center p-4 border-b border-white/10">
      <h3 class="text-white font-semibold flex items-center gap-2">
        <span class="text-xl">📜</span> History
      </h3>
      <button
        @click="store.clearHistory"
        class="text-xs text-white/40 hover:text-red-400 transition-colors"
      >
        Clear all
      </button>
    </div>
    
    <div class="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar">
      <div
        v-for="item in store.history"
        :key="item.id"
        class="bg-white/5 rounded-lg p-3 hover:bg-white/10 transition-colors cursor-pointer"
        @click="store.evaluateExpression(item.expression)"
      >
        <div class="text-white/60 text-sm font-mono break-all">
          {{ item.expression }} =
        </div>
        <div class="text-white font-semibold text-lg break-all">
          {{ item.result }}
        </div>
        <div class="text-white/30 text-xs mt-1">
          {{ formatTime(item.timestamp) }}
        </div>
      </div>
      
      <div v-if="store.history.length === 0" class="text-center text-white/30 py-8">
        No calculations yet
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCalculatorStore } from '@/stores/calculatorStore'

const store = useCalculatorStore()

const formatTime = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(date))
}
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 10px;
}
</style>