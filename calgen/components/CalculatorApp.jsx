'use client'

import { useEffect, useReducer, useState } from 'react'
import Container from '@mui/material/Container'
import CssBaseline from '@mui/material/CssBaseline'
import Paper from '@mui/material/Paper'
import { ThemeProvider } from '@mui/material/styles'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import Typography from '@mui/material/Typography'
import HeaderView from '@/components/HeaderView'
import LayoutHeaderView from '@/components/LayoutHeaderView'
import MultiPageView from '@/components/MultiPageView'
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
  const [mode, setMode] = useState('single')

  useEffect(() => {
    const savedSettings = initSettingsFromLocationSearch(window.location.search)
    dispatch({ type: 'updateSettings', value: savedSettings })
  }, [])

  const updateSettings = (newValue, urlParams) => {
    dispatch({ type: 'updateSettings', value: newValue })
    window.history.replaceState(null, '', getQueryParamsUrl(urlParams))
  }

  const applyQuickSettings = options => {
    const nextSettings = { compare: 0, ...options }
    dispatch({ type: 'updateSettings', value: nextSettings })
    window.history.replaceState(null, '', getQueryParamsUrl(nextSettings))
    dispatch({
      type: 'generateQuestions',
      questions: generateQuestions(
        nextSettings.questionType,
        nextSettings.rangeMin,
        nextSettings.rangeMax,
        nextSettings.numberCount,
        nextSettings.numberDigits,
        nextSettings.count,
        nextSettings.blank,
        nextSettings.brackets,
        nextSettings.compare,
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
        <Typography variant="h4" component="h1" align="center" className={mode === 'multi' ? 'noprint' : undefined}>
          小学数学计算题生成器
        </Typography>
        <ToggleButtonGroup
          exclusive
          size="small"
          className='print-mode-switch noprint'
          aria-label='输出模式'
          value={mode}
          onChange={(_event, nextMode) => {
            if (nextMode) {
              setMode(nextMode)
            }
          }}
        >
          <ToggleButton value='single'>单页练习</ToggleButton>
          <ToggleButton value='multi'>多页打印</ToggleButton>
        </ToggleButtonGroup>
        {mode === 'single'
          ? <>
            <HeaderView state={state} onSettingsChange={updateSettings} onGenerate={generate} />
            <div className='question-layout'>
              <QuickBarView onQuick={applyQuickSettings} />
              <Paper className="question-pager">
                <QuestionTitleView count={state.count} compare={state.compare} />
                <QuestionView questions={state.questions} />
              </Paper>
            </div>
          </>
          : <MultiPageView />}
      </Container>
    </ThemeProvider>
  )
}