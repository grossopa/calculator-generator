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

const moneyContexts = [
  { itemA: '铅笔', measureA: '支', priceA: 2, itemB: '橡皮', measureB: '块', priceB: 3 },
  { itemA: '练习本', measureA: '本', priceA: 5, itemB: '尺子', measureB: '把', priceB: 4 },
  { itemA: '面包', measureA: '个', priceA: 6, itemB: '牛奶', measureB: '盒', priceB: 4 },
  { itemA: '苹果', measureA: '个', priceA: 3, itemB: '橘子', measureB: '个', priceB: 4 },
  { itemA: '气球', measureA: '个', priceA: 2, itemB: '贴纸', measureB: '张', priceB: 5 },
]

const moneyPatterns = [
  context => {
    const spent = context.priceA + context.priceB
    return problem(
      `${person()}买一${context.measureA}${context.itemA}和一${context.measureB}${context.itemB}，一共需要多少元？`,
      [context.priceA, context.priceB, spent]
    )
  },
  context => problem(
    `${person()}用10元买一${context.measureA}${context.itemA}，应找回多少元？`,
    [10, context.priceA, 10 - context.priceA]
  ),
  context => {
    const spent = context.priceA + context.priceB
    return problem(
      `${person()}有20元，买一${context.measureA}${context.itemA}和一${context.measureB}${context.itemB}，还剩多少元？`,
      [20, spent, 20 - spent]
    )
  },
]

const queueContexts = [
  { scene: '做操' },
  { scene: '买票' },
  { scene: '上车' },
  { scene: '借书' },
  { scene: '参观' },
]

const queuePatterns = [
  context => {
    const name = person()
    const front = rand(2, 8)
    const back = rand(1, 8)
    return problem(
      `同学们排队${context.scene}，${name}前面有${front}人，后面有${back}人。这一队一共有多少人？`,
      [front, back, front + back + 1]
    )
  },
  context => {
    const name = person()
    const frontPosition = rand(3, 10)
    const backPosition = rand(2, 8)
    return problem(
      `同学们排队${context.scene}，从前往后数${name}排第${frontPosition}，从后往前数排第${backPosition}。这一队一共有多少人？`,
      [frontPosition, backPosition, frontPosition + backPosition - 1]
    )
  },
  context => {
    const name = person()
    const total = rand(6, 15)
    const position = rand(2, total - 1)
    return problem(
      `一队同学排队${context.scene}，一共有${total}人，从前往后数${name}排第${position}。从后往前数${name}排第几？`,
      [total, position, total - position + 1]
    )
  },
]

const ageContexts = [
  { elder: '妈妈', younger: '小明', childRange: [6, 9], gapRange: [24, 30] },
  { elder: '爸爸', younger: '小红', childRange: [6, 10], gapRange: [25, 32] },
  { elder: '哥哥', younger: '弟弟', childRange: [5, 9], gapRange: [3, 7] },
  { elder: '姐姐', younger: '妹妹', childRange: [5, 9], gapRange: [3, 8] },
  { elder: '爷爷', younger: '小刚', childRange: [6, 10], gapRange: [45, 55] },
]

const agePatterns = [
  context => {
    const childAge = rand(...context.childRange)
    const gap = rand(...context.gapRange)
    const elderAge = childAge + gap
    return problem(
      `${context.elder}今年${elderAge}岁，${context.younger}今年${childAge}岁。${context.elder}比${context.younger}大多少岁？`,
      [elderAge, childAge, gap]
    )
  },
  context => {
    const childAge = rand(...context.childRange)
    const gap = rand(...context.gapRange)
    const elderAge = childAge + gap
    const years = rand(1, 5)
    return problem(
      `${context.younger}今年${childAge}岁，${context.elder}今年${elderAge}岁。${years}年后，${context.elder}比${context.younger}大多少岁？`,
      [childAge, elderAge, years, gap]
    )
  },
  context => {
    const childAge = rand(...context.childRange)
    const gap = rand(...context.gapRange)
    const elderAge = childAge + gap
    return problem(
      `${context.younger}今年${childAge}岁，${context.elder}比${context.younger}大${gap}岁。${context.elder}今年多少岁？`,
      [childAge, gap, elderAge]
    )
  },
]

const balanceContexts = [
  { first: '小红', second: '小明', item: '卡片', unit: '张' },
  { first: '小华', second: '小丽', item: '贴纸', unit: '张' },
  { first: '小刚', second: '小芳', item: '玻璃球', unit: '颗' },
  { first: '哥哥', second: '弟弟', item: '苹果', unit: '个' },
  { first: '姐姐', second: '妹妹', item: '糖果', unit: '颗' },
]

const balancePatterns = [
  context => {
    const less = rand(3, 10)
    const difference = rand(1, 5) * 2
    const more = less + difference
    return problem(
      `${context.first}有${more}${context.unit}${context.item}，${context.second}有${less}${context.unit}${context.item}。${context.first}给${context.second}多少${context.unit}后，两人同样多？`,
      [more, less, difference / 2]
    )
  },
  context => {
    const less = rand(3, 10)
    const difference = rand(1, 5) * 2
    const more = less + difference
    return problem(
      `${context.first}有${more}${context.unit}${context.item}，${context.second}有${less}${context.unit}${context.item}。${context.first}比${context.second}多多少${context.unit}？`,
      [more, less, difference]
    )
  },
  context => {
    const less = rand(3, 10)
    const difference = rand(1, 5) * 2
    const more = less + difference
    const total = more + less
    return problem(
      `两人一共有${total}${context.unit}${context.item}，${context.first}有${more}${context.unit}。${context.first}给${context.second}多少${context.unit}后，两人同样多？`,
      [total, more, difference / 2]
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
    {
      id: 'g1-money',
      label: '人民币购物',
      templates: expandTemplates('g1-money', moneyContexts, moneyPatterns),
    },
    {
      id: 'g1-queue',
      label: '排队问题',
      templates: expandTemplates('g1-queue', queueContexts, queuePatterns),
    },
    {
      id: 'g1-age',
      label: '年龄问题',
      templates: expandTemplates('g1-age', ageContexts, agePatterns),
    },
    {
      id: 'g1-balance',
      label: '移多补少',
      templates: expandTemplates('g1-balance', balanceContexts, balancePatterns),
    },
  ],
}

export default grade1
