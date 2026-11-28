import * as BlankPosition from './BlankPosition'

const precedence = operator => (operator.questionType & 0x1100) !== 0 ? 2 : 1

export default class TreeFormula {
  leftNode
  rightNode
  formula

  getNumberCount() {
    let count = 0
    if (this.leftNode) {
      count = this.leftNode.getNumberCount()
    } else {
      count = 1
    }
    if (this.rightNode) {
      count += this.rightNode.getNumberCount()
    } else {
      count += 1
    }
    return count
  }

  toDisplayString(fillBlank) {
    let numberCount = this.getNumberCount()
    let randomBlank = BlankPosition.valueOf(fillBlank).randomPosition(numberCount);
    return this.iterToDisplayString([randomBlank + 1], true)
  }

  iterToDisplayString(blankIndexRef, withAnswer) {
    let left = ''
    let right = ''
    let blankStr = '___'

    if (this.leftNode && this.leftNode.formula) {
      left = this.leftNode.iterToDisplayString(blankIndexRef, false)
      if (precedence(this.leftNode.formula.operator) < precedence(this.formula.operator)) {
        left = `(${left})`
      }
    } else {
      blankIndexRef[0]--
      if (blankIndexRef[0] === 0) {
        left = blankStr
      } else {
        left = this.formula.left
      }
    }

    if (this.rightNode && this.rightNode.formula) {
      right = `(${this.rightNode.iterToDisplayString(blankIndexRef, false)})`
    } else {
      blankIndexRef[0]--
      if (blankIndexRef[0] === 0) {
        right = blankStr
      } else {
        right = this.formula.right
      }
    }

    let answerStr = ''
    if (withAnswer) {
      if (blankIndexRef[0] <= 0) {
        answerStr = `=${this.formula.answer}`
      } else {
        answerStr = `=${blankStr}`
      }
    }

    return `${left}${this.formula.operator.value}${right}${answerStr}`
  }

}
