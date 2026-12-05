export const NAMES = ['小明', '小红', '小华', '小丽', '小刚', '小芳']
export const COUNT_ITEMS = ['苹果', '橘子', '梨', '桃子', '糖果']
export const AVERAGE_OFFSETS = [
  [-3, -1, 1, 3],
  [-2, -1, 1, 2],
  [-3, 0, 1, 2],
  [-2, 0, 1, 1],
]

export const rand = (min, max) => min + Math.floor(Math.random() * (max - min + 1))
export const pick = items => items[rand(0, items.length - 1)]
export const round2 = value => Math.round((value + Number.EPSILON) * 100) / 100
export const fmt = value => String(round2(value))
export const fmtTenths = tenths => fmt(tenths / 10)
export const person = () => pick(NAMES)

export const twoPeople = () => {
  const first = person()
  let second = person()
  while (second === first) {
    second = person()
  }
  return [first, second]
}

export const problem = (text, values) => ({ text, values })

export const makeTemplates = (prefix, builders) =>
  builders.map((build, index) => ({
    id: `${prefix}-${index + 1}`,
    build,
  }))

export const expandTemplates = (prefix, contexts, patterns) =>
  contexts.flatMap((context, contextIndex) =>
    patterns.map((build, patternIndex) => ({
      id: `${prefix}-${contextIndex + 1}-${patternIndex + 1}`,
      build: () => build(context),
    }))
  )

export const listValues = (values, unit) =>
  values.map(value => `${value}${unit}`).join('、')
