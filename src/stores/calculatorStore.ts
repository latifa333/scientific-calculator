import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { evaluate } from 'mathjs'
import type { HistoryItem } from '@/types/calculator'

export const useCalculatorStore = defineStore('calculator', () => {
  const currentInput = ref<string>('0')
  const previousInput = ref<string>('')
  const operation = ref<string | null>(null)
  const isScientific = ref<boolean>(false)
  const history = ref<HistoryItem[]>([])
  let nextId = ref<number>(1)

  const displayValue = computed(() => {
    if (currentInput.value === '' && operation.value) {
      return previousInput.value
    }
    if (currentInput.value === '') return '0'
    return currentInput.value
  })

  const appendNumber = (num: string): void => {
    if (currentInput.value === '0' && !currentInput.value.includes('.')) {
      currentInput.value = num
    } else {
      currentInput.value += num
    }
  }

  const appendDecimal = (): void => {
    if (!currentInput.value.includes('.')) {
      currentInput.value += '.'
    }
  }

  const setOperation = (op: string): void => {
    if (currentInput.value === '') return
    
    if (previousInput.value !== '' && operation.value) {
      calculate()
    }
    
    operation.value = op
    previousInput.value = currentInput.value
    currentInput.value = ''
  }

  const calculate = (): void => {
    if (operation.value === null || previousInput.value === '') return
    
    let result: number | string
    const prev = parseFloat(previousInput.value)
    const current = parseFloat(currentInput.value)
    
    try {
      switch (operation.value) {
        case '+':
          result = prev + current
          break
        case '-':
          result = prev - current
          break
        case '×':
          result = prev * current
          break
        case '÷':
          result = current !== 0 ? prev / current : 'Error'
          break
        default:
          result = 0
      }
      
      if (result === 'Error') {
        currentInput.value = 'Error'
      } else {
        const expression = `${previousInput.value} ${operation.value} ${currentInput.value}`
        const resultStr = result.toString()
        currentInput.value = resultStr
        
        addToHistory(expression, resultStr)
      }
      
      operation.value = null
      previousInput.value = ''
    } catch {
      currentInput.value = 'Error'
    }
  }

  const calculateScientific = (func: string): void => {
    try {
      let value = parseFloat(currentInput.value)
      let result: number
      
      switch (func) {
        case 'sin':
          result = Math.sin(value * Math.PI / 180)
          break
        case 'cos':
          result = Math.cos(value * Math.PI / 180)
          break
        case 'tan':
          result = Math.tan(value * Math.PI / 180)
          break
        case '√':
          result = Math.sqrt(value)
          break
        case '^2':
          result = Math.pow(value, 2)
          break
        case 'π':
          result = Math.PI
          currentInput.value = Math.PI.toString()
          return
        default:
          return
      }
      
      const expression = `${func}(${value})`
      const resultStr = result.toString()
      currentInput.value = resultStr
      addToHistory(expression, resultStr)
    } catch {
      currentInput.value = 'Error'
    }
  }

  const clearAll = (): void => {
    currentInput.value = '0'
    previousInput.value = ''
    operation.value = null
  }

  const deleteLast = (): void => {
    if (currentInput.value.length === 1 || currentInput.value === 'Error') {
      currentInput.value = '0'
    } else {
      currentInput.value = currentInput.value.slice(0, -1)
    }
  }

  const addToHistory = (expression: string, result: string): void => {
    history.value.unshift({
      id: nextId.value++,
      expression,
      result,
      timestamp: new Date()
    })
    
    if (history.value.length > 15) {
      history.value.pop()
    }
  }

  const clearHistory = (): void => {
    history.value = []
    nextId.value = 1
  }

  const toggleScientific = (): void => {
    isScientific.value = !isScientific.value
  }

  const evaluateExpression = (expression: string): void => {
    try {
      const result = evaluate(expression)
      currentInput.value = result.toString()
      addToHistory(expression, result.toString())
    } catch {
      currentInput.value = 'Error'
    }
  }

  return {
    currentInput,
    previousInput,
    operation,
    isScientific,
    history,
    displayValue,
    appendNumber,
    appendDecimal,
    setOperation,
    calculate,
    calculateScientific,
    clearAll,
    deleteLast,
    clearHistory,
    toggleScientific,
    evaluateExpression
  }
})