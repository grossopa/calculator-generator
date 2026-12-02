import { expandTemplates, person, problem, rand } from './helpers.js'
import { divisionPatterns, multiplicationPatterns } from './operations.js'

const multiplyContexts = [
  { item: '铅笔', unit: '支', group: '盒', perRange: [2, 9], groupRange: [2, 9] },
  { item: '苹果', unit: '个', group: '盘', perRange: [2, 9], groupRange: [2, 9] },
  { item: '鲜花', unit: '朵', group: '束', perRange: [2, 9], groupRange: [2, 9] },
  { item: '糖果', unit: '颗', group: '袋', perRange: [2, 9], groupRange: [2, 9] },
  { item: '鸡蛋', unit: '个', group: '盒', perRange: [2, 9], groupRange: [2, 9] },
]

const divideContexts = [
  { item: '苹果', unit: '个', group: '盘', perRange: [2, 9], groupRange: [2, 9] },
  { item: '铅笔', unit: '支', group: '盒', perRange: [2, 9], groupRange: [2, 9] },
  { item: '糖果', unit: '颗', group: '袋', perRange: [2, 9], groupRange: [2, 9] },
  { item: '鲜花', unit: '朵', group: '束', perRange: [2, 9], groupRange: [2, 9] },
  { item: '鸡蛋', unit: '个', group: '盒', perRange: [2, 9], groupRange: [2, 9] },
]

const remainderContexts = [
  { item: '气球', unit: '个', group: '束' },
  { item: '图书', unit: '本', group: '包' },
  { item: '苹果', unit: '个', group: '盘' },
  { item: '铅笔', unit: '支', group: '盒' },
  { item: '糖果', unit: '颗', group: '袋' },
]

const remainderPatterns = [
  context => {
    const divisor = rand(2, 9)
    const quotient = rand(2, 9)
    const remainder = rand(1, divisor - 1)
    const total = divisor * quotient + remainder
    return problem(
      `有${total}${context.unit}${context.item}，每${divisor}${context.unit}装一${context.group}，最多能装多少${context.group}？还剩多少${context.unit}？`,
      [total, divisor, quotient, remainder]
    )
  },
  context => {
    const divisor = rand(2, 9)
    const quotient = rand(2, 9)
    const remainder = rand(1, divisor - 1)
    const total = divisor * quotient + remainder
    return problem(
      `把${total}${context.unit}${context.item}平均分给${divisor}个小朋友，每人分到多少${context.unit}${context.item}？还剩多少${context.unit}？`,
      [total, divisor, quotient, remainder]
    )
  },
  context => {
    const divisor = rand(2, 9)
    const quotient = rand(2, 9)
    const remainder = rand(1, divisor - 1)
    const total = divisor * quotient + remainder
    return problem(
      `有${total}${context.unit}${context.item}，每${divisor}${context.unit}分一份，可以分成多少份？还剩多少${context.unit}？`,
      [total, divisor, quotient, remainder]
    )
  },
  context => {
    const name = person()
    const divisor = rand(2, 9)
    const quotient = rand(2, 9)
    const remainder = rand(1, divisor - 1)
    const total = divisor * quotient + remainder
    return problem(
      `${name}有${total}${context.unit}${context.item}，每${divisor}${context.unit}装一${context.group}，最多装多少${context.group}？还剩多少${context.unit}？`,
      [total, divisor, quotient, remainder]
    )
  },
  context => {
    const divisor = rand(2, 9)
    const quotient = rand(2, 9)
    const remainder = rand(1, divisor - 1)
    const total = divisor * quotient + remainder
    return problem(
      `把${total}${context.unit}${context.item}每${divisor}${context.unit}装一${context.group}，能装多少${context.group}？还剩多少${context.unit}？`,
      [total, divisor, quotient, remainder]
    )
  },
]

const timesContexts = [
  { aItem: '红球', bItem: '黄球', unit: '个' },
  { aItem: '红花', bItem: '黄花', unit: '朵' },
  { aItem: '苹果', bItem: '梨', unit: '个' },
  { aItem: '白球', bItem: '黑球', unit: '个' },
  { aItem: '故事书', bItem: '科技书', unit: '本' },
]

const timesPatterns = [
  context => {
    const a = rand(2, 9)
    const times = rand(2, 5)
    const b = a * times
    return problem(
      `${context.aItem}有${a}${context.unit}，${context.bItem}有${b}${context.unit}。${context.bItem}是${context.aItem}的几倍？`,
      [a, b, times]
    )
  },
  context => {
    const a = rand(2, 9)
    const times = rand(2, 5)
    const b = a * times
    return problem(
      `${context.aItem}有${a}${context.unit}，${context.bItem}的数量是${context.aItem}的${times}倍。${context.bItem}有多少${context.unit}？`,
      [a, times, b]
    )
  },
  context => {
    const a = rand(2, 9)
    const times = rand(2, 5)
    const b = a * times
    return problem(
      `${context.bItem}有${b}${context.unit}，是${context.aItem}的${times}倍。${context.aItem}有多少${context.unit}？`,
      [b, times, a]
    )
  },
  context => {
    const name = person()
    const a = rand(2, 9)
    const times = rand(2, 5)
    const b = a * times
    return problem(
      `${name}有${a}${context.unit}${context.aItem}，${context.bItem}的数量是${context.aItem}的${times}倍。${context.bItem}有多少${context.unit}？`,
      [a, times, b]
    )
  },
  context => {
    const a = rand(2, 9)
    const times = rand(2, 5)
    const b = a * times
    return problem(
      `${context.aItem}有${a}${context.unit}，${context.bItem}的数量是${context.aItem}的${times}倍。${context.bItem}比${context.aItem}多多少${context.unit}？`,
      [a, times, b, b - a]
    )
  },
]

const grade2 = {
  grade: 2,
  label: '二年级',
  knowledgePoints: [
    {
      id: 'g2-multiply',
      label: '表内乘法',
      templates: expandTemplates('g2-multiply', multiplyContexts, multiplicationPatterns),
    },
    {
      id: 'g2-divide',
      label: '表内除法',
      templates: expandTemplates('g2-divide', divideContexts, divisionPatterns),
    },
    {
      id: 'g2-remainder',
      label: '有余数除法',
      templates: expandTemplates('g2-remainder', remainderContexts, remainderPatterns),
    },
    {
      id: 'g2-times',
      label: '倍的认识',
      templates: expandTemplates('g2-times', timesContexts, timesPatterns),
    },
  ],
}

export default grade2
