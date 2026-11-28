import * as Operator from './Operator'
import * as BlankPosition from './BlankPosition'

export default class DivideWithExtraFormula {
  left
  right
  answer
  answerExtra

  constructor(left, right, answer, answerExtra = 0) {
    this.left = left
    this.right = right
    this.answer = answer
    this.answerExtra = answerExtra
  }

  toDisplayString(fillBlank) {
    let blank = '___'
    let randomBlank = BlankPosition.valueOf(fillBlank).randomPosition(2)

    if (randomBlank === 0) {
      this.left = blank
    } else if (randomBlank === 1) {
      this.right = blank
    } else {
      this.answer = blank
      this.answerExtra = blank
    }

    return `${this.left}${Operator.DIVIDE.value}${this.right}=${this.answer} 余 ${this.answerExtra}`
  }

}