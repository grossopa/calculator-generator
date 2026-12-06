import { describe, expect, test } from 'vitest'
import {
  generateWordProblems,
  getKnowledgePoints,
  wordProblemGrades,
} from '@/lib/wordProblems/catalog'

const isNeatNumber = value =>
  Number.isFinite(value) && Math.abs(value * 100 - Math.round(value * 100)) < 1e-6

describe('word problem catalog', () => {
  test('covers grades 1-6 with unique knowledge points and templates', () => {
    expect(wordProblemGrades.map(entry => entry.grade)).toEqual([1, 2, 3, 4, 5, 6])

    const templateIds = new Set()
    wordProblemGrades.forEach(entry => {
      expect(entry.label).toMatch(/年级$/)
      expect(entry.knowledgePoints.length).toBeGreaterThanOrEqual(5)
      expect(entry.knowledgePoints.reduce((sum, point) => sum + point.templates.length, 0)).toBe(160)
      entry.knowledgePoints.forEach(point => {
        expect(point.label.length).toBeGreaterThan(0)
        expect(point.templates.length).toBeGreaterThanOrEqual(2)
        point.templates.forEach(template => {
          expect(templateIds.has(template.id)).toBe(false)
          templateIds.add(template.id)
        })
      })
    })
  })

  test('includes the expanded knowledge point types', () => {
    const expectedTypes = {
      1: ['人民币购物', '排队问题', '年龄问题', '移多补少'],
      2: ['万以内加减法', '长度单位换算', '乘加乘减', '时间单位换算'],
      3: ['时间计算', '单价数量总价', '集合问题', '搭配问题'],
      4: ['归一与归总', '植树问题', '和差问题', '鸡兔同笼'],
      5: ['因数和倍数', '长方体和正方体的表面积', '多边形面积', '组合图形面积'],
      6: ['利息和纳税', '比例尺', '圆柱的表面积', '利润问题'],
    }

    wordProblemGrades.forEach(entry => {
      const labels = entry.knowledgePoints.map(point => point.label)
      expectedTypes[entry.grade].forEach(label => expect(labels).toContain(label))
    })
  })

  test('all templates only produce integers or decimals with at most two places', { timeout: 30000 }, () => {
    wordProblemGrades.forEach(entry => {
      entry.knowledgePoints.forEach(point => {
        point.templates.forEach(template => {
          for (let i = 0; i < 80; i++) {
            const built = template.build()
            expect(built.text).toContain('？')
            expect(built.text).not.toMatch(/NaN|undefined|Infinity/)
            expect(built.values.length).toBeGreaterThan(0)
            built.values.forEach(value => {
              expect(isNeatNumber(value)).toBe(true)
              expect(value).toBeGreaterThanOrEqual(0)
            })
          }
        })
      })
    })
  })

  test('generates the requested count for a knowledge point and for a whole grade', () => {
    const knowledge = getKnowledgePoints(3)[0]
    const problems = generateWordProblems(3, knowledge.id, 10)
    expect(problems).toHaveLength(10)
    problems.forEach(item => {
      expect(item.text).toContain('？')
      expect(item.templateId).toBeTruthy()
      expect(item.values.every(isNeatNumber)).toBe(true)
    })

    expect(generateWordProblems(6, 'all', 12)).toHaveLength(12)
  })

  test('every knowledge point can generate ten distinct problems', () => {
    wordProblemGrades.forEach(entry => {
      entry.knowledgePoints.forEach(point => {
        const problems = generateWordProblems(entry.grade, point.id, 10)
        expect(problems).toHaveLength(10)
        expect(new Set(problems.map(item => item.text)).size).toBe(10)
      })
    })
  })
})
