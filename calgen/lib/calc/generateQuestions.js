import * as Operator from '../models/Operator'
import DigitsBasedIteratedGen from '../generators/DigitsBasedIteratedGen'
import DigitsBasedTreeGen from '../generators/DigitsBasedTreeGen'
import IteratedGen from '../generators/IteratedGen'
import TreeGen from '../generators/TreeGen'

const MAX_UNIQUE_MISSES = 120
const MAX_FILTER_ATTEMPTS = 80

export const isTooSimpleFormula = formula => {
  if (!formula) {
    return false
  }
  if (Array.isArray(formula.children)) {
    return formula.children.some(isTooSimpleFormula)
  }
  if (formula.formula || formula.leftNode || formula.rightNode) {
    return isTooSimpleFormula(formula.formula) ||
      isTooSimpleFormula(formula.leftNode) ||
      isTooSimpleFormula(formula.rightNode)
  }
  if (!formula.operator) {
    return formula.right === 1
  }
  if (formula.operator === Operator.MULTIPLY) {
    return formula.left < 2 || formula.right < 2
  }
  if (formula.operator === Operator.DIVIDE) {
    return formula.right === 1 || formula.answer === 1
  }
  return false
}

const toExpression = question => question?.endsWith('=___') ? question.slice(0, -4) : null

export const generateQuestions = (questionType, rangeMin, rangeMax, numberCount, numberDigits, count, blank, brackets, compare = 0) => {
  const arithmeticQuestionType = compare
    ? (questionType & ~Operator.DIVIDE_WITH_EXTRA_VAL) || Operator.DIVIDE_VAL
    : questionType
  const operators = Operator.fromQuestionType(arithmeticQuestionType)

  const createFormula = () => {
    let generator
    if ((arithmeticQuestionType & Operator.DIVIDE_WITH_EXTRA_VAL) === Operator.DIVIDE_WITH_EXTRA_VAL) {
      generator = new DigitsBasedIteratedGen()
      return generator.generateDividerWithExtra(numberDigits[0])
    }
    if ((arithmeticQuestionType & 0x11) !== 0 && (arithmeticQuestionType & 0x1100) !== 0) {
      generator = new TreeGen()
      return generator.generate(0, Math.pow(10, numberDigits[0] + 1), numberCount - 1, operators)
    }
    if ((arithmeticQuestionType & 0x1100) !== 0) {
      generator = brackets === 1 ? new DigitsBasedTreeGen() : new DigitsBasedIteratedGen();
      return generator.generate(numberDigits, numberCount - 1, operators)
    }
    generator = brackets === 1 ? new TreeGen() : new IteratedGen();
    return generator.generate(rangeMin, rangeMax, numberCount - 1, operators)
  }

  const createQuestion = (filterSimple, displayBlank = blank) => {
    for (let attempt = 0; attempt < MAX_FILTER_ATTEMPTS; attempt++) {
      const formula = createFormula()
      if (filterSimple && isTooSimpleFormula(formula)) {
        continue
      }
      return formula.toDisplayString(displayBlank)
    }
    return null
  }

  const createCompareQuestion = (filterSimple, allowIdentical = false) => {
    for (let attempt = 0; attempt < MAX_FILTER_ATTEMPTS; attempt++) {
      const left = toExpression(createQuestion(filterSimple, 2))
      const right = toExpression(createQuestion(filterSimple, 2))
      if (left === null || right === null) {
        return null
      }
      if (!allowIdentical && left === right) {
        continue
      }
      return `${left} ○ ${right}`
    }
    return null
  }

  const create = filterSimple => compare
    ? createCompareQuestion(filterSimple)
    : createQuestion(filterSimple)
  const createFallback = () => compare
    ? createCompareQuestion(false, true)
    : createQuestion(false)

  const questions = []
  const seen = new Set()
  let misses = 0

  while (questions.length < count && misses < MAX_UNIQUE_MISSES) {
    const question = create(true)
    if (question === null || seen.has(question)) {
      misses += 1
      continue
    }
    seen.add(question)
    questions.push(question)
    misses = 0
  }

  while (questions.length < count) {
    questions.push(create(true) ?? createFallback())
  }

  return questions
}