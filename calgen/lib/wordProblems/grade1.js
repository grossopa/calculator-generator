import { expandTemplates, person, problem, rand, twoPeople } from './helpers.js'

const addSub20Contexts = [
  { item: '苹果', unit: '个' },
  { item: '铅笔', unit: '支' },
  { item: '橡皮', unit: '块' },
  { item: '本子', unit: '本' },
  { item: '卡片', unit: '张' },
  { item: '贴纸', unit: '张' },
  { item: '玻璃球', unit: '颗' },
  { item: '糖果', unit: '颗' },
  { item: '气球', unit: '个' },
  { item: '玩具车', unit: '辆' },
  { item: '橘子', unit: '个' },
]

const addSub20Patterns = [
  ({ item, unit }) => {
    const name = person()
    const a = rand(3, 15)
    const b = rand(1, 20 - a)
    return problem(
      `${name}有${a}${unit}${item}，妈妈又买来${b}${unit}。${name}现在一共有多少${unit}${item}？`,
      [a, b, a + b]
    )
  },
  ({ item, unit }) => {
    const name = person()
    const a = rand(8, 20)
    const b = rand(1, a - 3)
    return problem(
      `${name}有${a}${unit}${item}，送给同学${b}${unit}。还剩多少${unit}${item}？`,
      [a, b, a - b]
    )
  },
  ({ item, unit }) => {
    const [first, second] = twoPeople()
    const a = rand(4, 15)
    const b = rand(1, 20 - a)
    return problem(
      `${first}有${a}${unit}${item}，${second}比${first}多${b}${unit}。${second}有多少${unit}${item}？`,
      [a, b, a + b]
    )
  },
]

const hundredContexts = [
  { place: '图书角', item: '图书', unit: '本', addVerb: '又买来', removeVerb: '借出' },
  { place: '停车场', item: '汽车', unit: '辆', addVerb: '又开来', removeVerb: '开走' },
  { place: '果园', item: '苹果', unit: '个', addVerb: '又摘了', removeVerb: '运走' },
  { place: '仓库', item: '箱子', unit: '个', addVerb: '又运来', removeVerb: '运走' },
  { place: '商店', item: '面包', unit: '个', addVerb: '又烤好', removeVerb: '卖出' },
  { place: '学校', item: '篮球', unit: '个', addVerb: '又买来', removeVerb: '借出' },
  { place: '花店', item: '玫瑰', unit: '枝', addVerb: '又进货', removeVerb: '卖出' },
  { place: '文具店', item: '铅笔', unit: '支', addVerb: '又进货', removeVerb: '卖出' },
  { place: '鱼缸', item: '金鱼', unit: '条', addVerb: '又放进', removeVerb: '捞出' },
  { place: '书架', item: '图书', unit: '本', addVerb: '又放上', removeVerb: '取下' },
  { place: '操场', item: '足球', unit: '个', addVerb: '又拿来', removeVerb: '借走' },
]

const hundredPatterns = [
  context => {
    const a = rand(20, 80)
    const b = rand(3, 100 - a)
    return problem(
      `${context.place}有${a}${context.unit}${context.item}，${context.addVerb}${b}${context.unit}。现在有多少${context.unit}${context.item}？`,
      [a, b, a + b]
    )
  },
  context => {
    const a = rand(35, 99)
    const b = rand(5, a - 10)
    return problem(
      `${context.place}有${a}${context.unit}${context.item}，${context.removeVerb}${b}${context.unit}。还剩多少${context.unit}${context.item}？`,
      [a, b, a - b]
    )
  },
  context => {
    const a = rand(20, 60)
    const b = rand(5, 30)
    const removed = rand(1, Math.min(30, a + b - 5))
    return problem(
      `${context.place}原有${a}${context.unit}${context.item}，${context.addVerb}${b}${context.unit}，${context.removeVerb}${removed}${context.unit}。现在有多少${context.unit}${context.item}？`,
      [a, b, removed, a + b - removed]
    )
  },
]

const compareContexts = [
  { left: '小明', right: '小红', item: '苹果', unit: '个' },
  { left: '小华', right: '小丽', item: '铅笔', unit: '支' },
  { left: '小刚', right: '小芳', item: '卡片', unit: '张' },
  { left: '一班', right: '二班', item: '图书', unit: '本' },
  { left: '甲组', right: '乙组', item: '贴纸', unit: '张' },
  { left: '哥哥', right: '弟弟', item: '玻璃球', unit: '颗' },
  { left: '姐姐', right: '妹妹', item: '糖果', unit: '颗' },
  { left: '红队', right: '蓝队', item: '气球', unit: '个' },
  { left: '小兔', right: '小猴', item: '萝卜', unit: '个' },
  { left: '小羊', right: '小牛', item: '桃子', unit: '个' },
  { left: '小东', right: '小西', item: '橘子', unit: '个' },
  { left: '小南', right: '小北', item: '橡皮', unit: '块' },
  { left: '小军', right: '小民', item: '本子', unit: '本' },
  { left: '小星', right: '小月', item: '鲜花', unit: '朵' },
  { left: '小云', right: '小雨', item: '贝壳', unit: '个' },
  { left: '小乐', right: '小安', item: '积木', unit: '块' },
  { left: '小松', right: '小柏', item: '松果', unit: '个' },
]

const comparePatterns = [
  context => {
    const a = rand(5, 15)
    const b = rand(1, 20 - a)
    return problem(
      `${context.left}有${a}${context.unit}${context.item}，${context.right}比${context.left}多${b}${context.unit}。${context.right}有多少${context.unit}${context.item}？`,
      [a, b, a + b]
    )
  },
  context => {
    const a = rand(8, 20)
    const b = rand(1, a - 3)
    return problem(
      `${context.left}有${a}${context.unit}${context.item}，${context.right}比${context.left}少${b}${context.unit}。${context.right}有多少${context.unit}${context.item}？`,
      [a, b, a - b]
    )
  },
]

const grade1 = {
  grade: 1,
  label: '一年级',
  knowledgePoints: [
    {
      id: 'g1-add-sub-20',
      label: '20以内加减法',
      templates: expandTemplates('g1-add20', addSub20Contexts, addSub20Patterns),
    },
    {
      id: 'g1-hundred',
      label: '100以内加减法',
      templates: expandTemplates('g1-hundred', hundredContexts, hundredPatterns),
    },
    {
      id: 'g1-compare',
      label: '比多比少',
      templates: expandTemplates('g1-compare', compareContexts, comparePatterns),
    },
  ],
}

export default grade1
