<template>
  <div class="min-h-screen bg-gradient-to-br from-[#0f0f13] via-[#1a1a2e] to-[#0f0f13] p-6">
    <div class="max-w-6xl mx-auto">
      <!-- Header -->
      <div class="text-center mb-8">
        <h1 class="text-4xl font-bold bg-gradient-to-r from-purple-400 to-teal-400 bg-clip-text text-transparent">
          Scientific Calculator
        </h1>
        <p class="text-white/40 mt-2">Day 5 of #100DaysOfVue 🔥</p>
      </div>

      <div class="grid lg:grid-cols-3 gap-6">
        <!-- Calculator Main -->
        <div class="lg:col-span-2">
          <div class="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-6 shadow-2xl">
            <!-- Display -->
            <div class="bg-black/40 rounded-2xl p-6 mb-6 border border-white/10">
              <div class="text-right">
                <div class="text-white/40 text-sm font-mono min-h-[24px]">
                  {{ store.previousInput }} {{ store.operation }}
                </div>
                <div class="text-white text-5xl font-mono font-bold break-all">
                  {{ store.displayValue }}
                </div>
              </div>
            </div>

            <!-- Mode Toggle -->
            <div class="flex justify-end mb-4">
              <button
                @click="store.toggleScientific"
                class="px-4 py-2 rounded-xl text-sm transition-all"
                :class="store.isScientific ? 'bg-teal-600 text-white' : 'bg-white/10 text-white/60 hover:bg-white/20'"
              >
                {{ store.isScientific ? '🔬 Scientific Mode' : '🧮 Basic Mode' }}
              </button>
            </div>

            <!-- Buttons Grid -->
            <div class="grid grid-cols-4 gap-3">
              <!-- Row 1 -->
              <CalculatorButton label="C" variant="clear" @click="store.clearAll" />
              <CalculatorButton label="⌫" variant="clear" @click="store.deleteLast" />
              <CalculatorButton label="÷" variant="operator" @click="store.setOperation('÷')" />
              <CalculatorButton label="×" variant="operator" @click="store.setOperation('×')" />

              <!-- Scientific Mode Buttons -->
              <template v-if="store.isScientific">
                <CalculatorButton label="sin" variant="scientific" @click="store.calculateScientific('sin')" />
                <CalculatorButton label="cos" variant="scientific" @click="store.calculateScientific('cos')" />
                <CalculatorButton label="tan" variant="scientific" @click="store.calculateScientific('tan')" />
                <CalculatorButton label="√" variant="scientific" @click="store.calculateScientific('√')" />
                
                <CalculatorButton label="x²" variant="scientific" @click="store.calculateScientific('^2')" />
                <CalculatorButton label="π" variant="scientific" @click="store.calculateScientific('π')" />
              </template>

              <!-- Numbers -->
              <CalculatorButton label="7" @click="store.appendNumber('7')" />
              <CalculatorButton label="8" @click="store.appendNumber('8')" />
              <CalculatorButton label="9" @click="store.appendNumber('9')" />
              <CalculatorButton label="-" variant="operator" @click="store.setOperation('-')" />

              <CalculatorButton label="4" @click="store.appendNumber('4')" />
              <CalculatorButton label="5" @click="store.appendNumber('5')" />
              <CalculatorButton label="6" @click="store.appendNumber('6')" />
              <CalculatorButton label="+" variant="operator" @click="store.setOperation('+')" />

              <CalculatorButton label="1" @click="store.appendNumber('1')" />
              <CalculatorButton label="2" @click="store.appendNumber('2')" />
              <CalculatorButton label="3" @click="store.appendNumber('3')" />
              <CalculatorButton label="=" variant="equals" :span="!store.isScientific" @click="store.calculate" />

              <CalculatorButton label="0" @click="store.appendNumber('0')" />
              <CalculatorButton label="." @click="store.appendDecimal" />
              
              <!-- Equals for scientific mode -->
              <CalculatorButton v-if="store.isScientific" label="=" variant="equals" @click="store.calculate" />
            </div>
          </div>
        </div>

        <!-- History Panel -->
        <div class="lg:col-span-1">
          <HistoryPanel />
        </div>
      </div>

      <!-- Footer -->
      <div class="text-center text-white/30 text-sm mt-8">
        ⌨️ Keyboard support: numbers, operators (+, -, *, /), Enter (=), Esc (C), Backspace (⌫)
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCalculatorStore } from './stores/calculatorStore'
import CalculatorButton from './components/CalculatorButton.vue'
import HistoryPanel from './components/HistoryPanel.vue'
import { useKeyboard } from './composables/useKeyboard'

const store = useCalculatorStore()

useKeyboard({
  onNumber: (num) => store.appendNumber(num),
  onOperator: (op) => store.setOperation(op),
  onCalculate: () => store.calculate(),
  onClear: () => store.clearAll(),
  onDelete: () => store.deleteLast(),
  onDecimal: () => store.appendDecimal()
})
</script>