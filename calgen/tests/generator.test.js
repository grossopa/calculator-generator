import { expect, test } from 'vitest'
import { generateQuestions, isTooSimpleFormula } from '@/lib/calc/generateQuestions'
import * as Operator from '@/lib/models/Operator'
import DivideWithExtraFormula from '@/lib/models/DivideWithExtraFormula'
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

test('filters trivial multiplication and exact division questions', () => {
  const multiplications = generateQuestions(Operator.MULTIPLY_VAL, 0, 20, 2, [1, 1], 300, 2, 0)
  multiplications.forEach(question => {
    const match = question.match(/^(\d+)×(\d+)=___$/)
    expect(match).not.toBeNull()
    expect(Number(match[1])).toBeGreaterThanOrEqual(2)
    expect(Number(match[2])).toBeGreaterThanOrEqual(2)
  })

  const divisions = generateQuestions(Operator.DIVIDE_VAL, 0, 20, 2, [1], 300, 2, 0)
  divisions.forEach(question => {
    const match = question.match(/^(\d+)÷(\d+)=___$/)
    expect(match).not.toBeNull()
    expect(Number(match[1])).not.toBe(Number(match[2]))
    expect(Number(match[2])).toBeGreaterThanOrEqual(2)
  })
})

test('remainder division allows divisor 2 and zero remainders while excluding divisor 1', () => {
  expect(isTooSimpleFormula(new DivideWithExtraFormula(5, 2, 2, 1))).toBe(false)
  expect(isTooSimpleFormula(new DivideWithExtraFormula(3, 2, 1, 1))).toBe(false)
  expect(isTooSimpleFormula(new DivideWithExtraFormula(4, 2, 2, 0))).toBe(false)
  expect(isTooSimpleFormula(new DivideWithExtraFormula(3, 1, 3, 0))).toBe(true)

  const questions = generateQuestions(Operator.DIVIDE_WITH_EXTRA_VAL, 0, 20, 2, [1], 300, 2, 0)
  const divisors = questions.map(question => Number(question.match(/^\d+÷(\d+)=/)[1]))
  expect(Math.min(...divisors)).toBeGreaterThanOrEqual(2)
  expect(divisors).toContain(2)
})

test('keeps the requested count when the unique pool is too small', () => {
  const questions = generateQuestions(Operator.ADD_VAL, 0, 2, 2, [1, 1], 50, 2, 0)

  expect(questions).toHaveLength(50)
  expect(new Set(questions).size).toBeLessThanOrEqual(2)
})

test('generates comparison questions from two complete expressions', () => {
  const questions = generateQuestions(Operator.ADD_VAL | Operator.MINUS_VAL, 0, 20, 2, [1, 1], 100, 2, 0, 1)

  expect(questions).toHaveLength(100)
  questions.forEach(question => {
    expect(question.match(/○/g)).toHaveLength(1)
    expect(question).not.toContain('=')
    expect(question).not.toContain('___')
    expect(question).not.toMatch(/NaN|undefined/)
  })
})