'use client'

import { useState } from 'react'
import Container from '@mui/material/Container'
import CssBaseline from '@mui/material/CssBaseline'
import Paper from '@mui/material/Paper'
import { ThemeProvider } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import LayoutHeaderView from '@/components/LayoutHeaderView'
import QuestionTitleView from '@/components/QuestionTitleView'
import theme from '@/lib/theme'
import {
  generateWordProblems,
  getGradeEntry,
  getKnowledgeLabel,
  getKnowledgePoints,
  wordProblemGrades,
} from '@/lib/wordProblems/catalog'
import './WordProblemApp.css'

const MAX_PROBLEMS = 10
const DEFAULT_GRADE = 3
const DEFAULT_COUNT = 8

function WordProblemApp() {
  const [grade, setGrade] = useState(DEFAULT_GRADE)
  const [knowledgeId, setKnowledgeId] = useState(() => getKnowledgePoints(DEFAULT_GRADE)[0].id)
  const [count, setCount] = useState(DEFAULT_COUNT)
  const [problems, setProblems] = useState([])
  const [meta, setMeta] = useState(null)

  const gradeEntry = getGradeEntry(grade)
  const knowledgePoints = gradeEntry.knowledgePoints
  const templateCount = knowledgePoints.reduce((total, point) => total + point.templates.length, 0)

  const clearOutput = () => {
    setProblems([])
    setMeta(null)
  }

  const changeGrade = event => {
    const nextGrade = parseInt(event.target.value, 10)
    setGrade(nextGrade)
    setKnowledgeId(getKnowledgePoints(nextGrade)[0].id)
    clearOutput()
  }

  const changeKnowledge = event => {
    setKnowledgeId(event.target.value)
    clearOutput()
  }

  const changeCount = event => {
    setCount(Math.min(MAX_PROBLEMS, Math.max(1, parseInt(event.target.value, 10) || 1)))
    clearOutput()
  }

  const generate = () => {
    setProblems(generateWordProblems(grade, knowledgeId, count))
    setMeta({
      gradeLabel: gradeEntry.label,
      knowledgeLabel: getKnowledgeLabel(grade, knowledgeId),
    })
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <LayoutHeaderView activeTab="wordProblems" />
      <Container maxWidth="lg" className="main-cont word-problem-page">
        <Typography variant="h4" component="h1" align="center" className="noprint">
          小学应用题生成器
        </Typography>

        <section className="word-problem-builder noprint" aria-label="应用题设置">
          <div className="word-problem-fields">
            <label className="word-problem-field">
              <span>年级</span>
              <select aria-label="年级" value={grade} onChange={changeGrade}>
                {wordProblemGrades.map(item =>
                  <option key={item.grade} value={item.grade}>{item.label}</option>
                )}
              </select>
            </label>

            <label className="word-problem-field word-problem-knowledge">
              <span>知识点</span>
              <select aria-label="知识点" value={knowledgeId} onChange={changeKnowledge}>
                <option value="all">本年级综合</option>
                {knowledgePoints.map(point =>
                  <option key={point.id} value={point.id}>{point.label}</option>
                )}
              </select>
            </label>

            <label className="word-problem-field word-problem-count">
              <span>题量</span>
              <input
                type="number"
                aria-label="题量"
                min={1}
                max={MAX_PROBLEMS}
                value={count}
                onChange={changeCount}
              />
            </label>
          </div>

          <div className="word-problem-builder-footer">
            <p className="word-problem-hint">
              题目均按整数或最多两位小数生成；本年级共 {templateCount} 个模板，单页最多 {MAX_PROBLEMS} 题。
            </p>
            <button type="button" className="gen-button word-problem-generate" onClick={generate}>
              生成应用题
            </button>
          </div>
        </section>

        {problems.length === 0
          ? <p className="word-problem-empty noprint">选择年级和知识点后，点击“生成应用题”。</p>
          : <>
            <div className="word-problem-toolbar noprint">
              <button type="button" className="word-problem-print" onClick={() => window.print()}>
                打印应用题（{problems.length}题）
              </button>
            </div>
            <Paper className="question-pager word-problem-pager">
              <QuestionTitleView
                count={problems.length}
                title={`小学${meta.gradeLabel}应用题`}
                subtitle={`知识点：${meta.knowledgeLabel}`}
              />
              <ol className="word-problem-list" aria-label="应用题列表">
                {problems.map((item, index) =>
                  <li className="word-problem-item" key={`${item.templateId}-${index}`}>
                    <span className="word-problem-index">{index + 1}.</span>
                    <div className="word-problem-body">
                      <p className="word-problem-text">{item.text}</p>
                      <div className="word-problem-space" aria-hidden="true" />
                    </div>
                  </li>
                )}
              </ol>
            </Paper>
          </>}
      </Container>
    </ThemeProvider>
  )
}

export default WordProblemApp
