export type Operator = '+' | '-' | '×' | '÷' | 'sin' | 'cos' | 'tan' | '√' | '^' | 'π'

export interface HistoryItem {
  id: number
  expression: string
  result: string
  timestamp: Date
}

export interface CalculatorState {
  currentInput: string
  previousInput: string
  operation: string | null
  isScientific: boolean
  history: HistoryItem[]
}