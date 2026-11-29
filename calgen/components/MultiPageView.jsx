import { useRef, useState } from 'react'
import Paper from '@mui/material/Paper'
import QuestionTitleView from '@/components/QuestionTitleView'
import QuestionView from '@/components/QuestionView'
import { generateQuestions } from '@/lib/calc/generateQuestions'
import { findQuickExercise, quickExercises, quickGroups } from '@/lib/calc/quickExercises'
import './MultiPageView.css'

const MAX_QUESTIONS_PER_PAGE = 50

const defaultMultiplication = quickExercises.find(exercise => exercise.groupTitle === '乘法') || quickExercises[1]
const defaultTypeKeys = [quickExercises[0]?.key, defaultMultiplication?.key || quickExercises[0]?.key]

function createInitialPages() {
  return defaultTypeKeys.map((typeKey, index) => ({
    id: index + 1,
    typeKey,
    count: MAX_QUESTIONS_PER_PAGE,
  }))
}

function MultiPageView() {
  const [pages, setPages] = useState(createInitialPages)
  const [output, setOutput] = useState([])
  const nextId = useRef(defaultTypeKeys.length + 1)

  const updatePages = updater => {
    setPages(updater)
    setOutput([])
  }

  const updatePage = (id, changes) => {
    updatePages(current => current.map(page => page.id === id ? { ...page, ...changes } : page))
  }

  const addPage = () => {
    const lastKey = pages[pages.length - 1]?.typeKey
    const lastIndex = quickExercises.findIndex(exercise => exercise.key === lastKey)
    const nextExercise = quickExercises[(lastIndex + 1) % quickExercises.length]
    const id = nextId.current
    nextId.current += 1
    updatePages(current => [...current, { id, typeKey: nextExercise.key, count: MAX_QUESTIONS_PER_PAGE }])
  }

  const removePage = id => {
    updatePages(current => current.length <= 1 ? current : current.filter(page => page.id !== id))
  }

  const generate = () => {
    setOutput(pages.map(page => {
      const exercise = findQuickExercise(page.typeKey)
      const options = exercise.options
      const compare = options.compare ?? 0
      return {
        id: page.id,
        label: exercise.label,
        compare,
        questions: generateQuestions(
          options.questionType,
          options.rangeMin,
          options.rangeMax,
          options.numberCount,
          options.numberDigits,
          page.count,
          options.blank,
          options.brackets,
          compare,
        ),
      }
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
            <p>每页选择一种题型，单页最多 {MAX_QUESTIONS_PER_PAGE} 题，确保一页 A4 完整输出。</p>
          </div>
          <div className='multi-page-actions'>
            <button type='button' className='multi-page-btn' onClick={addPage}>添加一页</button>
            <button type='button' className='gen-button multi-page-generate' onClick={generate}>生成多页</button>
          </div>
        </div>

        <div className='multi-page-list'>
          {pages.map((page, index) =>
            <div className='multi-page-row' key={page.id}>
              <span className='multi-page-index'>第 {index + 1} 页</span>
              <label className='multi-page-field multi-page-type'>
                <span>题型</span>
                <select
                  value={page.typeKey}
                  aria-label={`第${index + 1}页题型`}
                  onChange={event => updatePage(page.id, { typeKey: event.target.value })}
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
              <label className='multi-page-field multi-page-count'>
                <span>题量</span>
                <input
                  type='number'
                  min={1}
                  max={MAX_QUESTIONS_PER_PAGE}
                  value={page.count}
                  aria-label={`第${index + 1}页题量`}
                  onChange={event => updatePage(page.id, {
                    count: Math.min(MAX_QUESTIONS_PER_PAGE, Math.max(1, parseInt(event.target.value, 10) || 1))
                  })}
                />
              </label>
              <button
                type='button'
                className='multi-page-remove'
                disabled={pages.length === 1}
                onClick={() => removePage(page.id)}
              >
                删除
              </button>
            </div>
          )}
        </div>

        <div className='multi-page-footer'>
          <span>每页最多 {MAX_QUESTIONS_PER_PAGE} 题</span>
          {output.length > 0 && (
            <button type='button' className='multi-page-print' onClick={printAll}>
              打印全部（{output.length}页 / {totalQuestions}题）
            </button>
          )}
        </div>
      </section>

      {output.length === 0
        ? <p className='multi-page-empty noprint'>配置好每页题型后，点击“生成多页”即可同时输出并打印。</p>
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
