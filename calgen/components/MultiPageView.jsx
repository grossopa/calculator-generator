import { useRef, useState } from 'react'
import Paper from '@mui/material/Paper'
import QuestionTitleView from '@/components/QuestionTitleView'
import QuestionView from '@/components/QuestionView'
import { generateQuestions } from '@/lib/calc/generateQuestions'
import { getGradeExercises, gradeOptions } from '@/lib/calc/gradeExercises'
import { findQuickExercise, quickGroups } from '@/lib/calc/quickExercises'
import './MultiPageView.css'

const MAX_QUESTIONS_PER_PAGE = 50
const MAX_PAGES_PER_TYPE = 20
const MAX_RANDOM_PAGES = 20
const DEFAULT_GRADE = 2
const DEFAULT_RANDOM_PAGES = 4

function defaultTypeKeysForGrade(gradeValue) {
  const exercises = getGradeExercises(gradeValue)
  if (exercises.length === 0) return []
  const first = exercises[0]
  const multiplication = exercises.find(exercise => exercise.groupTitle === '乘法')
  const second = multiplication || exercises[1] || first
  return [first.key, second.key]
}

function shuffledKeys(keys, avoidFirst) {
  const result = [...keys]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  if (avoidFirst && result.length > 1 && result[0] === avoidFirst) {
    const swapIndex = 1 + Math.floor(Math.random() * (result.length - 1))
    ;[result[0], result[swapIndex]] = [result[swapIndex], result[0]]
  }
  return result
}

function buildPage(exercise, count, id) {
  const options = exercise.options
  const compare = options.compare ?? 0
  return {
    id,
    label: exercise.label,
    compare,
    questions: generateQuestions(
      options.questionType,
      options.rangeMin,
      options.rangeMax,
      options.numberCount,
      options.numberDigits,
      count,
      options.blank,
      options.brackets,
      compare,
    ),
  }
}

function createInitialTypes(gradeValue) {
  return defaultTypeKeysForGrade(gradeValue).map((typeKey, index) => ({
    id: index + 1,
    typeKey,
    pages: 1,
    count: MAX_QUESTIONS_PER_PAGE,
  }))
}

function MultiPageView() {
  const [grade, setGrade] = useState(DEFAULT_GRADE)
  const [types, setTypes] = useState(() => createInitialTypes(DEFAULT_GRADE))
  const [output, setOutput] = useState([])
  const [randomPages, setRandomPages] = useState(DEFAULT_RANDOM_PAGES)
  const [randomCount, setRandomCount] = useState(MAX_QUESTIONS_PER_PAGE)
  const nextId = useRef(defaultTypeKeysForGrade(DEFAULT_GRADE).length + 1)

  const gradeExercises = getGradeExercises(grade)
  const gradeKeys = new Set(gradeExercises.map(exercise => exercise.key))
  const gradeGroups = quickGroups
    .map(group => ({ ...group, buttons: group.buttons.filter(button => gradeKeys.has(button.key)) }))
    .filter(group => group.buttons.length > 0)

  const updateTypes = updater => {
    setTypes(updater)
    setOutput([])
  }

  const changeGrade = nextGrade => {
    setGrade(nextGrade)
    const pool = getGradeExercises(nextGrade)
    const poolKeys = new Set(pool.map(exercise => exercise.key))
    const defaults = defaultTypeKeysForGrade(nextGrade)
    setTypes(current => current.map((row, index) => {
      if (poolKeys.has(row.typeKey)) return row
      const nextKey = defaults[index] || (pool.length > 0 ? pool[index % pool.length].key : row.typeKey)
      return { ...row, typeKey: nextKey }
    }))
    setOutput([])
  }

  const updateType = (id, changes) => {
    updateTypes(current => current.map(row => row.id === id ? { ...row, ...changes } : row))
  }

  const addType = () => {
    const pool = getGradeExercises(grade)
    if (pool.length === 0) return
    const lastKey = types[types.length - 1]?.typeKey
    const lastIndex = pool.findIndex(exercise => exercise.key === lastKey)
    const nextExercise = pool[(lastIndex + 1) % pool.length]
    const id = nextId.current
    nextId.current += 1
    updateTypes(current => [...current, {
      id,
      typeKey: nextExercise.key,
      pages: 1,
      count: MAX_QUESTIONS_PER_PAGE,
    }])
  }

  const removeType = id => {
    updateTypes(current => current.length <= 1 ? current : current.filter(row => row.id !== id))
  }

  const generate = () => {
    setOutput(types.flatMap(row => {
      const exercise = findQuickExercise(row.typeKey)
      return Array.from({ length: row.pages }, (_, pageIndex) =>
        buildPage(exercise, row.count, `${row.id}-${pageIndex}`))
    }))
  }

  const generateRandom = () => {
    const exercises = getGradeExercises(grade)
    const pages = []
    let queue = []
    let lastKey = null
    for (let pageIndex = 0; pageIndex < randomPages; pageIndex++) {
      if (queue.length === 0) {
        queue = shuffledKeys(exercises.map(exercise => exercise.key), lastKey)
      }
      const typeKey = queue.shift()
      lastKey = typeKey
      pages.push(buildPage(findQuickExercise(typeKey), randomCount, `random-${pageIndex}`))
    }
    setOutput(pages)
  }

  const printAll = () => window.print()
  const totalQuestions = output.reduce((sum, page) => sum + page.questions.length, 0)

  return (
    <>
      <section className='multi-page-builder noprint' aria-label='多页打印设置'>
        <div className='multi-page-heading'>
          <div>
            <h2>多页打印模式</h2>
            <p>先选择年级，再随机生成整页题目或自定义题型；单页最多 {MAX_QUESTIONS_PER_PAGE} 题，确保一页 A4 完整输出。</p>
          </div>
        </div>

        <div className='multi-page-grade'>
          <label className='multi-page-field'>
            <span>年级</span>
            <select
              value={grade}
              aria-label='年级'
              onChange={event => changeGrade(parseInt(event.target.value, 10))}
            >
              {gradeOptions.map(option =>
                <option key={option.value} value={option.value}>{option.label}</option>
              )}
            </select>
          </label>
          <span className='multi-page-grade-hint'>
            先选定年级，再从本年级 {gradeExercises.length} 种题型中随机生成或自由组合
          </span>
        </div>

        <div className='multi-page-random'>
          <span className='multi-page-section-title'>随机生成</span>
          <span className='multi-page-random-hint'>从当前年级随机选题，每页一种题型</span>
          <label className='multi-page-field'>
            <span>页数</span>
            <input
              type='number'
              min={1}
              max={MAX_RANDOM_PAGES}
              value={randomPages}
              aria-label='随机页数'
              onChange={event => setRandomPages(
                Math.min(MAX_RANDOM_PAGES, Math.max(1, parseInt(event.target.value, 10) || 1))
              )}
            />
          </label>
          <label className='multi-page-field'>
            <span>每页题量</span>
            <input
              type='number'
              min={1}
              max={MAX_QUESTIONS_PER_PAGE}
              value={randomCount}
              aria-label='随机每页题量'
              onChange={event => setRandomCount(
                Math.min(MAX_QUESTIONS_PER_PAGE, Math.max(1, parseInt(event.target.value, 10) || 1))
              )}
            />
          </label>
          <button type='button' className='multi-page-btn multi-page-random-generate' onClick={generateRandom}>
            随机生成
          </button>
        </div>

        <div className='multi-page-list-heading'>
          <span className='multi-page-section-title'>自定义题型</span>
          <div className='multi-page-list-actions'>
            <button type='button' className='multi-page-btn' onClick={addType}>添加题型</button>
            <button type='button' className='gen-button multi-page-generate' onClick={generate}>生成多页</button>
          </div>
        </div>
        <div className='multi-page-list'>
          {types.map((row, index) =>
            <div className='multi-page-row' key={row.id}>
              <span className='multi-page-index'>类型 {index + 1}</span>
              <label className='multi-page-field multi-page-type'>
                <span>题型</span>
                <select
                  value={row.typeKey}
                  aria-label={`第${index + 1}种题型`}
                  onChange={event => updateType(row.id, { typeKey: event.target.value })}
                >
                  {gradeGroups.map(group =>
                    <optgroup key={group.title} label={group.title}>
                      {group.buttons.map(button =>
                        <option key={button.key} value={button.key}>{button.label}</option>
                      )}
                    </optgroup>
                  )}
                </select>
              </label>
              <label className='multi-page-field multi-page-pages'>
                <span>页数</span>
                <input
                  type='number'
                  min={1}
                  max={MAX_PAGES_PER_TYPE}
                  value={row.pages}
                  aria-label={`第${index + 1}种题型页数`}
                  onChange={event => updateType(row.id, {
                    pages: Math.min(MAX_PAGES_PER_TYPE, Math.max(1, parseInt(event.target.value, 10) || 1))
                  })}
                />
              </label>
              <label className='multi-page-field multi-page-count'>
                <span>每页题量</span>
                <input
                  type='number'
                  min={1}
                  max={MAX_QUESTIONS_PER_PAGE}
                  value={row.count}
                  aria-label={`第${index + 1}种题型每页题量`}
                  onChange={event => updateType(row.id, {
                    count: Math.min(MAX_QUESTIONS_PER_PAGE, Math.max(1, parseInt(event.target.value, 10) || 1))
                  })}
                />
              </label>
              <button
                type='button'
                className='multi-page-remove'
                disabled={types.length === 1}
                onClick={() => removeType(row.id)}
              >
                删除
              </button>
            </div>
          )}
        </div>

        <div className='multi-page-footer'>
          <span>每种题型最多 {MAX_PAGES_PER_TYPE} 页，每页最多 {MAX_QUESTIONS_PER_PAGE} 题</span>
          {output.length > 0 && (
            <button type='button' className='multi-page-print' onClick={printAll}>
              打印全部（{output.length}页 / {totalQuestions}题）
            </button>
          )}
        </div>
      </section>

      {output.length === 0
        ? <p className='multi-page-empty noprint'>先选择年级，再点击“随机生成”或配置自定义题型后点击“生成多页”。</p>
        : <div className='multi-page-output'>
          {output.map((page, index) =>
            <section className='multi-page-sheet' key={page.id} aria-label={`第${index + 1}页练习题`}>
              <div className='multi-page-sheet-label noprint'>第 {index + 1} 页 · {page.label}</div>
              <Paper className='question-pager'>
                <QuestionTitleView count={page.questions.length} compare={page.compare} />
                <QuestionView questions={page.questions} />
              </Paper>
            </section>
          )}
        </div>}
    </>
  )
}

export default MultiPageView
