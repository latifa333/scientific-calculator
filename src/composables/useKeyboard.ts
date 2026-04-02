import { onMounted, onUnmounted } from 'vue'

export function useKeyboard(handlers: {
  onNumber?: (num: string) => void
  onOperator?: (op: string) => void
  onCalculate?: () => void
  onClear?: () => void
  onDelete?: () => void
  onDecimal?: () => void
}) {
  const handleKeyPress = (event: KeyboardEvent): void => {
    const key = event.key
    
    if (/[0-9]/.test(key)) {
      handlers.onNumber?.(key)
    } else if (key === '+' || key === '-' || key === '*') {
      const op = key === '*' ? '×' : key
      handlers.onOperator?.(op)
    } else if (key === '/') {
      handlers.onOperator?.('÷')
    } else if (key === 'Enter') {
      event.preventDefault()
      handlers.onCalculate?.()
    } else if (key === 'Escape') {
      handlers.onClear?.()
    } else if (key === 'Backspace') {
      handlers.onDelete?.()
    } else if (key === '.') {
      handlers.onDecimal?.()
    }
  }

  onMounted(() => {
    window.addEventListener('keydown', handleKeyPress)
  })

  onUnmounted(() => {
    window.removeEventListener('keydown', handleKeyPress)
  })
}