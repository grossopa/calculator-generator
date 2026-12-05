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

const thousandContexts = [
  { place: '图书馆', item: '图书', unit: '本', addVerb: '又买来', removeVerb: '借出' },
  { place: '仓库', item: '货物', unit: '箱', addVerb: '又运来', removeVerb: '运走' },
  { place: '果园', item: '苹果', unit: '个', addVerb: '又摘了', removeVerb: '运走' },
  { place: '停车场', item: '汽车', unit: '辆', addVerb: '又开来', removeVerb: '开走' },
  { place: '学校', item: '练习本', unit: '本', addVerb: '又买来', removeVerb: '发给同学' },
]

const thousandPatterns = [
  context => {
    const start = rand(1200, 6000)
    const added = rand(100, 9999 - start)
    return problem(
      `${context.place}原有${start}${context.unit}${context.item}，${context.addVerb}${added}${context.unit}。现在有多少${context.unit}${context.item}？`,
      [start, added, start + added]
    )
  },
  context => {
    const start = rand(2500, 9000)
    const removed = rand(150, start - 500)
    return problem(
      `${context.place}原有${start}${context.unit}${context.item}，${context.removeVerb}${removed}${context.unit}。还剩多少${context.unit}${context.item}？`,
      [start, removed, start - removed]
    )
  },
  context => {
    const start = rand(1800, 5000)
    const added = rand(100, 2000)
    const removed = rand(100, Math.min(2500, start + added - 500))
    return problem(
      `${context.place}原有${start}${context.unit}${context.item}，${context.addVerb}${added}${context.unit}，${context.removeVerb}${removed}${context.unit}。现在有多少${context.unit}${context.item}？`,
      [start, added, removed, start + added - removed]
    )
  },
]

const lengthContexts = [
  { measure: '根', item: '绳子' },
  { measure: '条', item: '彩带' },
  { measure: '根', item: '跳绳' },
  { measure: '块', item: '布料' },
  { measure: '根', item: '铁丝' },
]

const lengthPatterns = [
  context => {
    const meters = rand(2, 9)
    const cut = rand(20, 80)
    return problem(
      `一${context.measure}${context.item}长${meters}米，剪下${cut}厘米，还剩多少厘米？`,
      [meters * 100, cut, meters * 100 - cut]
    )
  },
  context => {
    const meters = rand(1, 8)
    const centimeters = rand(10, 90)
    return problem(
      `一${context.measure}${context.item}长${meters}米${centimeters}厘米，也就是多少厘米？`,
      [meters, centimeters, meters * 100 + centimeters]
    )
  },
  context => {
    const meters = rand(2, 9)
    const centimeters = rand(20, 90)
    return problem(
      `一${context.measure}${context.item}长${meters}米，另一${context.measure}长${centimeters}厘米。它们相差多少厘米？`,
      [meters * 100, centimeters, Math.abs(meters * 100 - centimeters)]
    )
  },
]

const twoStepPatterns = [
  context => {
    const perGroup = rand(...context.perRange)
    const groups = rand(...context.groupRange)
    const total = perGroup * groups
    const used = rand(1, total - 1)
    return problem(
      `${groups}${context.group}${context.item}，每${context.group}${perGroup}${context.unit}，用去${used}${context.unit}，还剩多少${context.unit}？`,
      [perGroup, groups, used, total - used]
    )
  },
  context => {
    const perGroup = rand(...context.perRange)
    const groups = rand(...context.groupRange)
    const total = perGroup * groups
    const added = rand(1, 20)
    return problem(
      `${groups}${context.group}${context.item}，每${context.group}${perGroup}${context.unit}，又拿来${added}${context.unit}，现在有多少${context.unit}？`,
      [perGroup, groups, added, total + added]
    )
  },
  context => {
    const perGroup = rand(...context.perRange)
    const groups = rand(...context.groupRange)
    const remainder = rand(0, perGroup - 1)
    const total = perGroup * groups + remainder
    return problem(
      `有${total}${context.unit}${context.item}，每${perGroup}${context.unit}装一${context.group}，装了${groups}${context.group}，还剩多少${context.unit}？`,
      [total, perGroup, groups, remainder]
    )
  },
]

const timeUnitContexts = [
  { activity: '读书' },
  { activity: '跑步' },
  { activity: '画画' },
  { activity: '练字' },
  { activity: '跳绳' },
]

const timeUnitPatterns = [
  context => {
    const hours = rand(1, 2)
    const minutes = rand(1, 5) * 10
    return problem(
      `${person()}${context.activity}用了${hours}小时${minutes}分钟，一共多少分钟？`,
      [hours, minutes, hours * 60 + minutes]
    )
  },
  context => {
    const minutes = rand(2, 9)
    return problem(
      `${person()}${context.activity}用了${minutes}分钟，合多少秒？`,
      [minutes, minutes * 60]
    )
  },
  context => {
    const minutes = rand(1, 5)
    const seconds = rand(1, 5) * 10
    return problem(
      `${person()}${context.activity}用了${minutes}分${seconds}秒，合多少秒？`,
      [minutes, seconds, minutes * 60 + seconds]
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
    {
      id: 'g2-thousand',
      label: '万以内加减法',
      templates: expandTemplates('g2-thousand', thousandContexts, thousandPatterns),
    },
    {
      id: 'g2-length',
      label: '长度单位换算',
      templates: expandTemplates('g2-length', lengthContexts, lengthPatterns),
    },
    {
      id: 'g2-two-step',
      label: '乘加乘减',
      templates: expandTemplates('g2-two-step', multiplyContexts, twoStepPatterns),
    },
    {
      id: 'g2-time-unit',
      label: '时间单位换算',
      templates: expandTemplates('g2-time-unit', timeUnitContexts, timeUnitPatterns),
    },
  ],
}

export default grade2
