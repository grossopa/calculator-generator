import { expect, test } from 'vitest'
import { generateQuestions } from '@/lib/calc/generateQuestions'
import * as Operator from '@/lib/models/Operator'
import SimpleFormula from '@/lib/models/SimpleFormula'
import TreeFormula from '@/lib/models/TreeFormula'
import DigitsBasedIteratedGen from '@/lib/generators/DigitsBasedIteratedGen'
import IteratedGen from '@/lib/generators/IteratedGen'

test('generateDividerWithExtra keeps dividend, divisor and remainder consistent', () => {
  const generator = new DigitsBasedIteratedGen()

  for (let i = 0; i < 200; i++) {
    const formula = generator.generateDividerWithExtra(1)
    expect(formula.right).toBeGreaterThan(0)
    expect(formula.answerExtra).toBeGreaterThanOrEqual(0)
    expect(formula.answerExtra).toBeLessThan(formula.right)
    expect(formula.left).toBe(formula.answer * formula.right + formula.answerExtra)
  }
})

test('range based generation stays within the configured range', () => {
  const generator = new IteratedGen()

  for (let i = 0; i < 100; i++) {
    const formula = generator.generate(0, 10, 1, [Operator.ADD])
    const child = formula.getByIndex(0)
    expect(child.left).toBeGreaterThanOrEqual(0)
    expect(child.right).toBeGreaterThanOrEqual(0)
    expect(child.left + child.right).toBeLessThan(10)
  }
})

test('four-operation and mixed multiply/divide questions contain no invalid values', () => {
  const fourOperations = Operator.ADD_VAL | Operator.MINUS_VAL | Operator.MULTIPLY_VAL | Operator.DIVIDE_VAL
  const cases = [
    generateQuestions(fourOperations, 0, 100, 3, [1, 1, 1], 50, 2, 0),
    generateQuestions(fourOperations, 0, 100, 3, [1, 1, 1], 50, 2, 1),
    generateQuestions(Operator.MULTIPLY_VAL | Operator.DIVIDE_VAL, 0, 20, 2, [1], 50, 2, 0),
  ]

  cases.flat().forEach(question => {
    expect(question).not.toMatch(/NaN|undefined/)
  })
})

test('tree formula parenthesizes a lower-precedence left subtree', () => {
  const root = new TreeFormula()
  root.formula = new SimpleFormula(14, Operator.MULTIPLY, 2, 28)
  root.leftNode = new TreeFormula()
  root.leftNode.formula = new SimpleFormula(79, Operator.MINUS, 65, 14)

  expect(root.toDisplayString(2)).toBe('(79-65)×2=___')
})