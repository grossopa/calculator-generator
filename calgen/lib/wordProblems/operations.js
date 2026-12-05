import { person, problem, rand } from './helpers.js'

export const multiplicationPatterns = [
  context => {
    const a = rand(...context.perRange)
    const b = rand(...context.groupRange)
    return problem(
      `每${context.group}有${a}${context.unit}${context.item}，${b}${context.group}一共有多少${context.unit}${context.item}？`,
      [a, b, a * b]
    )
  },
  context => {
    const a = rand(...context.perRange)
    const b = rand(...context.groupRange)
    return problem(
      `${person()}买了${b}${context.group}${context.item}，每${context.group}${a}${context.unit}，一共买了多少${context.unit}${context.item}？`,
      [a, b, a * b]
    )
  },
  context => {
    const a = rand(...context.perRange)
    const b = rand(...context.groupRange)
    return problem(
      `${b}${context.group}${context.item}，每${context.group}${a}${context.unit}，一共有多少${context.unit}${context.item}？`,
      [a, b, a * b]
    )
  },
  context => {
    const a = rand(...context.perRange)
    const b = rand(...context.groupRange)
    return problem(
      `每${context.group}装${a}${context.unit}${context.item}，${b}${context.group}能装多少${context.unit}${context.item}？`,
      [a, b, a * b]
    )
  },
  context => {
    const a = rand(...context.perRange)
    const b = rand(...context.groupRange)
    return problem(
      `${person()}把${context.item}每${a}${context.unit}装一${context.group}，装了${b}${context.group}，一共有多少${context.unit}${context.item}？`,
      [a, b, a * b]
    )
  },
]

export const divisionPatterns = [
  context => {
    const perGroup = rand(...context.perRange)
    const groups = rand(...context.groupRange)
    const total = perGroup * groups
    return problem(
      `有${total}${context.unit}${context.item}，平均分给${groups}个小朋友，每个小朋友分到多少${context.unit}${context.item}？`,
      [total, groups, perGroup]
    )
  },
  context => {
    const perGroup = rand(...context.perRange)
    const groups = rand(...context.groupRange)
    const total = perGroup * groups
    return problem(
      `有${total}${context.unit}${context.item}，每${perGroup}${context.unit}装一${context.group}，可以装多少${context.group}？`,
      [total, perGroup, groups]
    )
  },
  context => {
    const perGroup = rand(...context.perRange)
    const groups = rand(...context.groupRange)
    const total = perGroup * groups
    return problem(
      `把${total}${context.unit}${context.item}平均分成${groups}份，每份多少${context.unit}${context.item}？`,
      [total, groups, perGroup]
    )
  },
  context => {
    const perGroup = rand(...context.perRange)
    const groups = rand(...context.groupRange)
    const total = perGroup * groups
    return problem(
      `有${total}${context.unit}${context.item}，每${perGroup}${context.unit}放一${context.group}，需要多少${context.group}？`,
      [total, perGroup, groups]
    )
  },
  context => {
    const perGroup = rand(...context.perRange)
    const groups = rand(...context.groupRange)
    const total = perGroup * groups
    return problem(
      `${person()}把${total}${context.unit}${context.item}平均分给${groups}个同学，每人分到多少${context.unit}${context.item}？`,
      [total, groups, perGroup]
    )
  },
]
