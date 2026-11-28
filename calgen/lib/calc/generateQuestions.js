import * as Operator from '../models/Operator'
import DigitsBasedIteratedGen from '../generators/DigitsBasedIteratedGen'
import DigitsBasedTreeGen from '../generators/DigitsBasedTreeGen'
import IteratedGen from '../generators/IteratedGen'
import TreeGen from '../generators/TreeGen'

export const generateQuestions = (questionType, rangeMin, rangeMax, numberCount, numberDigits, count, blank, brackets) => {
  const operators = Operator.fromQuestionType(questionType)

  let generator
  let formula

  const questions = []
  for (let i = 0; i < count; i++) {
    if ((questionType & Operator.DIVIDE_WITH_EXTRA_VAL) === Operator.DIVIDE_WITH_EXTRA_VAL) {
      generator = new DigitsBasedIteratedGen()
      formula = generator.generateDividerWithExtra(numberDigits[0]).toDisplayString(blank)
    } else if ((questionType & 0x11) !== 0 && (questionType & 0x1100) !== 0) {
      generator = new TreeGen()
      formula = generator.generate(0, Math.pow(10, numberDigits[0] + 1), numberCount - 1, operators).toDisplayString(blank)
    } else if ((questionType & 0x1100) !== 0) {
      generator = brackets === 1 ? new DigitsBasedTreeGen() : new DigitsBasedIteratedGen();
      formula = generator.generate(numberDigits, numberCount - 1, operators).toDisplayString(blank)
    } else {
      generator = brackets === 1 ? new TreeGen() : new IteratedGen();
      formula = generator.generate(rangeMin, rangeMax, numberCount - 1, operators).toDisplayString(blank)
    }

    questions.push(formula)
  }
  return questions
}