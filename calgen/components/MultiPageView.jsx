import { useRef, useState } from 'react'
import Paper from '@mui/material/Paper'
import QuestionTitleView from '@/components/QuestionTitleView'
import QuestionView from '@/components/QuestionView'
import { generateQuestions } from '@/lib/calc/generateQuestions'
import { findQuickExercise, quickExercises, quickGroups } from '@/lib/calc/quickExercises'
import './MultiPageView.css'

const MAX_QUESTIONS_PER_PAGE = 50
const MAX_PAGES_PER_TYPE = 20

const defaultMultiplication = quickExercises.find(exercise => exercise.groupTitle === '乘法') || quickExercises[1]
const defaultTypeKeys = [quickExercises[0]?.key, defaultMultiplication?.key || quickExercises[0]?.key]

function createInitialTypes() {
  return defaultTypeKeys.map((typeKey, index) => ({
    id: index + 1,
    typeKey,
    pages: 1,
    count: MAX_QUESTIONS_PER_PAGE,
  }))
}

function MultiPageView() {
  const [types, setTypes] = useState(createInitialTypes)
  const [output, setOutput] = useState([])
  const nextId = useRef(defaultTypeKeys.length + 1)

  const updateTypes = updater => {
    setTypes(updater)
    setOutput([])
  }

  const updateType = (id, changes) => {
    updateTypes(current => current.map(row => row.id === id ? { ...row, ...changes } : row))
  }

  const addType = () => {
    const lastKey = types[types.length - 1]?.typeKey
    const lastIndex = quickExercises.findIndex(exercise => exercise.key === lastKey)
    const nextExercise = quickExercises[(lastIndex + 1) % quickExercises.length]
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
      const options = exercise.options
      const compare = options.compare ?? 0
      return Array.from({ length: row.pages }, (_, pageIndex) => ({
        id: `${row.id}-${pageIndex}`,
        label: exercise.label,
        compare,
        questions: generateQuestions(
          options.questionType,
          options.rangeMin,
          options.rangeMax,
          options.numberCount,
          options.numberDigits,
          row.count,
          options.blank,
          options.brackets,
          compare,
        ),
      }))
    }))
  }

  const printAll = () => window.print()
  const totalQuestions = output.reduce((sum, page) => sum + page.questions.length, 0)

  return (
    <>
      <section className='multi-page-builder noprint' aria-label='多页打印设置'>
        <div className='multi-page-heading'>
          <div>
            <h2>多页打印模式</h2>
            <p>每种题型可设置页数和每页题量，单页最多 {MAX_QUESTIONS_PER_PAGE} 题，确保一页 A4 完整输出。</p>
          </div>
          <div className='multi-page-actions'>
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
                  {quickGroups.map(group =>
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
        ? <p className='multi-page-empty noprint'>配置好题型、页数和每页题量后，点击“生成多页”即可同时输出并打印。</p>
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
