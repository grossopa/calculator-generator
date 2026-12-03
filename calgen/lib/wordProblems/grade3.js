import { expandTemplates, fmtTenths, person, problem, rand } from './helpers.js'
import { divisionPatterns, multiplicationPatterns } from './operations.js'

const multiplyOneContexts = [
  { item: '牛奶', unit: '瓶', group: '箱', perRange: [12, 99], groupRange: [2, 9] },
  { item: '练习本', unit: '本', group: '包', perRange: [12, 99], groupRange: [2, 9] },
  { item: '苹果', unit: '个', group: '箱', perRange: [12, 99], groupRange: [2, 9] },
  { item: '鸡蛋', unit: '个', group: '盒', perRange: [12, 99], groupRange: [2, 9] },
]

const divideOneContexts = [
  { item: '图书', unit: '本', group: '包', perRange: [12, 99], groupRange: [2, 9] },
  { item: '苹果', unit: '个', group: '箱', perRange: [12, 99], groupRange: [2, 9] },
  { item: '铅笔', unit: '支', group: '盒', perRange: [12, 99], groupRange: [2, 9] },
  { item: '糖果', unit: '颗', group: '袋', perRange: [12, 99], groupRange: [2, 9] },
]

const multiplyTwoContexts = [
  { item: '矿泉水', unit: '瓶', group: '箱', perRange: [12, 30], groupRange: [12, 30] },
  { item: '面包', unit: '个', group: '袋', perRange: [12, 30], groupRange: [12, 30] },
  { item: '糖果', unit: '颗', group: '盒', perRange: [12, 30], groupRange: [12, 30] },
  { item: '鸡蛋', unit: '个', group: '箱', perRange: [12, 30], groupRange: [12, 30] },
]

const decimalContexts = [
  { aLabel: '小明带的钱', bLabel: '小红带的钱', verb: '有', unit: '元' },
  { aLabel: '红绳', bLabel: '蓝绳', verb: '长', unit: '米' },
  { aLabel: '一袋大米', bLabel: '一袋面粉', verb: '重', unit: '千克' },
  { aLabel: '水桶里的水', bLabel: '水壶里的水', verb: '有', unit: '升' },
]

const decimalPatterns = [
  context => {
    const a = rand(20, 80)
    const b = rand(10, 60)
    return problem(
      `${context.aLabel}${context.verb}${fmtTenths(a)}${context.unit}，${context.bLabel}${context.verb}${fmtTenths(b)}${context.unit}。一共有多少${context.unit}？`,
      [a / 10, b / 10, (a + b) / 10]
    )
  },
  context => {
    const a = rand(20, 60)
    const b = rand(5, 30)
    return problem(
      `${context.aLabel}${context.verb}${fmtTenths(a)}${context.unit}，${context.bLabel}比${context.aLabel}多${fmtTenths(b)}${context.unit}。${context.bLabel}有多少${context.unit}？`,
      [a / 10, b / 10, (a + b) / 10]
    )
  },
  context => {
    const a = rand(40, 99)
    const b = rand(10, a - 10)
    return problem(
      `${context.aLabel}${context.verb}${fmtTenths(a)}${context.unit}，${context.bLabel}比${context.aLabel}少${fmtTenths(b)}${context.unit}。${context.bLabel}有多少${context.unit}？`,
      [a / 10, b / 10, (a - b) / 10]
    )
  },
  context => {
    const b = rand(10, 50)
    const a = b + rand(10, 40)
    return problem(
      `${context.aLabel}${context.verb}${fmtTenths(a)}${context.unit}，${context.bLabel}${context.verb}${fmtTenths(b)}${context.unit}。${context.aLabel}比${context.bLabel}多多少${context.unit}？`,
      [a / 10, b / 10, (a - b) / 10]
    )
  },
  context => {
    const a = rand(30, 99)
    const b = rand(10, a - 10)
    return problem(
      `${context.aLabel}${context.verb}${fmtTenths(a)}${context.unit}，用去${fmtTenths(b)}${context.unit}，还剩多少${context.unit}？`,
      [a / 10, b / 10, (a - b) / 10]
    )
  },
]

const perimeterContexts = [
  { rect: '长方形花坛', square: '正方形花坛', unit: '米' },
  { rect: '长方形桌面', square: '正方形桌面', unit: '分米' },
  { rect: '长方形菜地', square: '正方形菜地', unit: '米' },
  { rect: '长方形手帕', square: '正方形手帕', unit: '分米' },
]

const perimeterPatterns = [
  context => {
    const length = rand(5, 20)
    const width = rand(2, length - 1)
    return problem(
      `一个${context.rect}长${length}${context.unit}，宽${width}${context.unit}。它的周长是多少${context.unit}？`,
      [length, width, 2 * (length + width)]
    )
  },
  context => {
    const side = rand(3, 15)
    return problem(
      `一块${context.square}的边长是${side}${context.unit}，它的周长是多少${context.unit}？`,
      [side, 4 * side]
    )
  },
  context => {
    const length = rand(5, 20)
    const width = rand(2, length - 1)
    const perimeter = 2 * (length + width)
    return problem(
      `一根${perimeter}${context.unit}长的铁丝正好围成一个${context.rect}，长${length}${context.unit}，宽是多少${context.unit}？`,
      [perimeter, length, width]
    )
  },
  context => {
    const side = rand(3, 15)
    const perimeter = 4 * side
    return problem(
      `一根${perimeter}${context.unit}长的铁丝围成一个${context.square}，边长是多少${context.unit}？`,
      [perimeter, side]
    )
  },
  context => {
    const length = rand(5, 20)
    const width = rand(2, length - 1)
    const side = rand(2, 15)
    const rectPerimeter = 2 * (length + width)
    const squarePerimeter = 4 * side
    return problem(
      `一个${context.rect}长${length}${context.unit}，宽${width}${context.unit}；一个${context.square}边长${side}${context.unit}。它们的周长相差多少${context.unit}？`,
      [rectPerimeter, squarePerimeter, Math.abs(rectPerimeter - squarePerimeter)]
    )
  },
]

const timeLabel = (hour, minute) => `${hour}:${String(minute).padStart(2, '0')}`

const randomStart = () => {
  const hour = rand(8, 15)
  const minute = rand(0, 5) * 10
  return { hour, minute, total: hour * 60 + minute }
}

const timeContexts = [
  { activity: '读书', place: '图书馆' },
  { activity: '做作业', place: '教室' },
  { activity: '画画', place: '美术室' },
  { activity: '练字', place: '书法室' },
  { activity: '看书', place: '阅览室' },
]

const timePatterns = [
  context => {
    const { hour, minute, total } = randomStart()
    const duration = rand(2, 9) * 10
    const end = total + duration
    return problem(
      `${person()}${timeLabel(hour, minute)}开始${context.activity}，${duration}分钟后结束。结束时是几时几分？`,
      [total, duration, end]
    )
  },
  context => {
    const { hour, minute, total } = randomStart()
    const duration = rand(3, 9) * 10
    const end = total + duration
    return problem(
      `${person()}从${timeLabel(hour, minute)}开始${context.activity}，到${timeLabel(Math.floor(end / 60), end % 60)}结束。一共经过多少分钟？`,
      [total, end, duration]
    )
  },
  context => {
    const { hour, minute, total } = randomStart()
    const early = rand(5, 20)
    const planned = total - early
    return problem(
      `${person()}${timeLabel(hour, minute)}到达${context.place}，比原计划早了${early}分钟。原计划几时几分到达？`,
      [total, early, planned]
    )
  },
]

const priceContexts = [
  { item: '铅笔', unit: '支', group: '盒' },
  { item: '练习本', unit: '本', group: '包' },
  { item: '苹果', unit: '个', group: '箱' },
  { item: '牛奶', unit: '瓶', group: '箱' },
  { item: '面包', unit: '个', group: '袋' },
]

const pricePatterns = [
  context => {
    const price = rand(12, 98)
    const quantity = rand(2, 9)
    return problem(
      `每${context.group}${context.item}${price}元，买${quantity}${context.group}一共需要多少元？`,
      [price, quantity, price * quantity]
    )
  },
  context => {
    const price = rand(12, 60)
    const quantity = rand(2, 9)
    const total = price * quantity
    return problem(
      `买${quantity}${context.group}${context.item}一共花了${total}元，每${context.group}多少元？`,
      [total, quantity, price]
    )
  },
  context => {
    const price = rand(12, 30)
    const quantity = rand(2, 6)
    const remainder = rand(0, price - 1)
    const money = price * quantity + remainder
    return problem(
      `有${money}元，每${context.group}${context.item}${price}元，最多可以买多少${context.group}？还剩多少元？`,
      [money, price, quantity, remainder]
    )
  },
]

const overlapContexts = [
  { first: '语文小组', second: '数学小组', bothLabel: '两个小组都参加', unionLabel: '参加这两个小组' },
  { first: '合唱队', second: '舞蹈队', bothLabel: '两个队都参加', unionLabel: '参加这两个队' },
  { first: '足球队', second: '篮球队', bothLabel: '两个队都参加', unionLabel: '参加这两个队' },
  { first: '美术小组', second: '书法小组', bothLabel: '两个小组都参加', unionLabel: '参加这两个小组' },
  { first: '科技小组', second: '阅读小组', bothLabel: '两个小组都参加', unionLabel: '参加这两个小组' },
]

const overlapPatterns = [
  context => {
    const firstCount = rand(6, 20)
    const secondCount = rand(6, 20)
    const bothCount = rand(1, Math.min(firstCount, secondCount) - 1)
    const total = firstCount + secondCount - bothCount
    return problem(
      `${context.first}有${firstCount}人，${context.second}有${secondCount}人，${context.bothLabel}的有${bothCount}人。${context.unionLabel}的一共有多少人？`,
      [firstCount, secondCount, bothCount, total]
    )
  },
  context => {
    const firstCount = rand(6, 20)
    const secondCount = rand(6, 20)
    const bothCount = rand(1, Math.min(firstCount, secondCount) - 1)
    const total = firstCount + secondCount - bothCount
    return problem(
      `${context.unionLabel}的一共有${total}人，其中${context.first}有${firstCount}人，${context.bothLabel}的有${bothCount}人。${context.second}有多少人？`,
      [total, firstCount, bothCount, secondCount]
    )
  },
  context => {
    const firstCount = rand(6, 20)
    const secondCount = rand(6, 20)
    const bothCount = rand(1, Math.min(firstCount, secondCount) - 1)
    return problem(
      `${context.first}有${firstCount}人，${context.bothLabel}的有${bothCount}人。只参加${context.first}的有多少人？`,
      [firstCount, bothCount, firstCount - bothCount]
    )
  },
]

const pairingContexts = [
  { first: '上衣', unitA: '件', second: '裤子', unitB: '条' },
  { first: '饮料', unitA: '种', second: '点心', unitB: '种' },
  { first: '主食', unitA: '种', second: '饮品', unitB: '种' },
  { first: '数字卡片', unitA: '张', second: '字母卡片', unitB: '张' },
  { first: '玩具车', unitA: '辆', second: '玩偶', unitB: '个' },
]

const pairingPatterns = [
  context => {
    const firstCount = rand(2, 6)
    const secondCount = rand(2, 6)
    return problem(
      `${firstCount}${context.unitA}${context.first}和${secondCount}${context.unitB}${context.second}，各选一种，一共有多少种搭配？`,
      [firstCount, secondCount, firstCount * secondCount]
    )
  },
  context => {
    const firstCount = rand(2, 6)
    const secondCount = rand(2, 6)
    return problem(
      `${firstCount}${context.unitA}${context.first}，${secondCount}${context.unitB}${context.second}。如果每${context.unitA}${context.first}都要和每${context.unitB}${context.second}搭配一次，一共要搭配多少次？`,
      [firstCount, secondCount, firstCount * secondCount]
    )
  },
  context => {
    const firstCount = rand(2, 6)
    const secondCount = rand(2, 6)
    const total = firstCount * secondCount
    return problem(
      `${firstCount}${context.unitA}${context.first}和若干${context.unitB}${context.second}一共可以搭配出${total}种，${context.second}有多少${context.unitB}？`,
      [firstCount, total, secondCount]
    )
  },
]

const grade3 = {
  grade: 3,
  label: '三年级',
  knowledgePoints: [
    {
      id: 'g3-multiply-one',
      label: '多位数乘一位数',
      templates: expandTemplates('g3-multiply-one', multiplyOneContexts, multiplicationPatterns),
    },
    {
      id: 'g3-divide-one',
      label: '除数是一位数的除法',
      templates: expandTemplates('g3-divide-one', divideOneContexts, divisionPatterns),
    },
    {
      id: 'g3-multiply-two',
      label: '两位数乘两位数',
      templates: expandTemplates('g3-multiply-two', multiplyTwoContexts, multiplicationPatterns),
    },
    {
      id: 'g3-decimal-add-sub',
      label: '小数加减法',
      templates: expandTemplates('g3-decimal-add-sub', decimalContexts, decimalPatterns),
    },
    {
      id: 'g3-perimeter',
      label: '长方形和正方形的周长',
      templates: expandTemplates('g3-perimeter', perimeterContexts, perimeterPatterns),
    },
    {
      id: 'g3-time',
      label: '时间计算',
      templates: expandTemplates('g3-time', timeContexts, timePatterns),
    },
    {
      id: 'g3-price',
      label: '单价数量总价',
      templates: expandTemplates('g3-price', priceContexts, pricePatterns),
    },
    {
      id: 'g3-overlap',
      label: '集合问题',
      templates: expandTemplates('g3-overlap', overlapContexts, overlapPatterns),
    },
    {
      id: 'g3-pairing',
      label: '搭配问题',
      templates: expandTemplates('g3-pairing', pairingContexts, pairingPatterns),
    },
  ],
}

export default grade3
