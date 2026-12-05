import grade1 from './grade1.js'
import grade2 from './grade2.js'
import grade3 from './grade3.js'
import grade4 from './grade4.js'
import grade5 from './grade5.js'
import grade6 from './grade6.js'

export const wordProblemGrades = [grade1, grade2, grade3, grade4, grade5, grade6]

const MAX_UNIQUE_MISSES = 80

export const getGradeEntry = grade =>
  wordProblemGrades.find(entry => entry.grade === grade) || wordProblemGrades[0]

export const getKnowledgePoints = grade => getGradeEntry(grade).knowledgePoints

export const getKnowledgeLabel = (grade, knowledgeId) => {
  const gradeEntry = getGradeEntry(grade)
  if (knowledgeId === 'all') {
    return `${gradeEntry.label}综合练习`
  }
  const point = gradeEntry.knowledgePoints.find(item => item.id === knowledgeId)
  return point?.label || gradeEntry.knowledgePoints[0].label
}

export const generateWordProblems = (grade, knowledgeId, count) => {
  const gradeEntry = getGradeEntry(grade)
  const points = knowledgeId === 'all'
    ? gradeEntry.knowledgePoints
    : gradeEntry.knowledgePoints.filter(point => point.id === knowledgeId)
  const templates = points.flatMap(point => point.templates)

  if (templates.length === 0) {
    return []
  }

  let lastName = null
  const create = () => {
    const candidates = templates.length > 1
      ? templates.filter(template => template.id !== lastName)
      : templates
    const selected = candidates[Math.floor(Math.random() * candidates.length)]
    lastName = selected.id
    return { templateId: selected.id, ...selected.build() }
  }

  const problems = []
  const seen = new Set()
  let misses = 0

  while (problems.length < count && misses < MAX_UNIQUE_MISSES) {
    const item = create()
    if (seen.has(item.text)) {
      misses += 1
      continue
    }
    seen.add(item.text)
    problems.push(item)
    misses = 0
  }

  while (problems.length < count) {
    problems.push(create())
  }

  return problems
}
