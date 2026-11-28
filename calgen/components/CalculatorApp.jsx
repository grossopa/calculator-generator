'use client'

import { useEffect, useReducer } from 'react'
import Container from '@mui/material/Container'
import CssBaseline from '@mui/material/CssBaseline'
import Paper from '@mui/material/Paper'
import { ThemeProvider } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import HeaderView from '@/components/HeaderView'
import LayoutHeaderView from '@/components/LayoutHeaderView'
import QuestionTitleView from '@/components/QuestionTitleView'
import QuestionView from '@/components/QuestionView'
import QuickBarView from '@/components/QuickBarView'
import { generateQuestions } from '@/lib/calc/generateQuestions'
import theme from '@/lib/theme'
import {
  calcReducer,
  getQueryParamsUrl,
  initSettingsFromLocationSearch,
  initialState,
} from '@/lib/calc/state'

export default function CalculatorApp() {
  const [state, dispatch] = useReducer(calcReducer, initialState)

  useEffect(() => {
    const savedSettings = initSettingsFromLocationSearch(window.location.search)
    dispatch({ type: 'updateSettings', value: savedSettings })
  }, [])

  const updateSettings = (newValue, urlParams) => {
    dispatch({ type: 'updateSettings', value: newValue })
    window.history.replaceState(null, '', getQueryParamsUrl(urlParams))
  }

  const applyQuickSettings = options => {
    dispatch({ type: 'updateSettings', value: options })
    window.history.replaceState(null, '', getQueryParamsUrl(options))
    dispatch({
      type: 'generateQuestions',
      questions: generateQuestions(
        options.questionType,
        options.rangeMin,
        options.rangeMax,
        options.numberCount,
        options.numberDigits,
        options.count,
        options.blank,
        options.brackets,
      ),
    })
  }

  const generate = (...args) => {
    dispatch({ type: 'generateQuestions', questions: generateQuestions(...args) })
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <LayoutHeaderView />
      <Container maxWidth="lg" className="main-cont">
        <Typography variant="h4" component="h1" align="center">小学数学计算题生成器</Typography>
        <HeaderView state={state} onSettingsChange={updateSettings} onGenerate={generate} />
        <div className='question-layout'>
          <QuickBarView onQuick={applyQuickSettings} />
          <Paper className="question-pager">
            <QuestionTitleView count={state.count} />
            <QuestionView questions={state.questions} />
          </Paper>
        </div>
      </Container>
    </ThemeProvider>
  )
}