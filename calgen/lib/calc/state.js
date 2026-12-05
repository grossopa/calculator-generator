export const initialState = {
  questionType: 1,
  rangeMin: 0,
  rangeMax: 20,
  numberCount: 2,
  numberDigits: [1, 1],
  count: 50,
  blank: 2,
  brackets: 0,
  compare: 0,
  questions: []
}

export const UPDATE_SETTINGS = 'updateSettings'
export const GENERATE_QUESTIONS = 'generateQuestions'

export const calcReducer = (state, action) => {
  switch (action.type) {
    case UPDATE_SETTINGS: {
      const next = { ...state, ...action.value }
      // to align the number digits with number count
      if (next.numberCount !== next.numberDigits.length) {
        next.numberDigits = Array.from({ length: next.numberCount }, (_, i) => next.numberDigits[i] || 1)
      }
      return next
    }
    case GENERATE_QUESTIONS:
      return { ...state, questions: action.questions }
    default:
      return state
  }
}

export const initSettingsFromLocationSearch = search => {
  const newValue = {}
  new URLSearchParams(search).forEach((value, key) => {
    newValue[key] = key === 'numberDigits'
      ? value.split(',').map(s => parseInt(s, 10))
      : parseInt(value, 10)
  })

  return newValue
}

export const getQueryParamsUrl = params => {
  const { questionType, rangeMin, rangeMax, numberCount, count, blank, brackets } = params
  const numberDigits = params.numberDigits || []
  const compare = params.compare ?? 0
  return `?questionType=${questionType}&rangeMin=${rangeMin}&rangeMax=${rangeMax}&numberCount=${numberCount}&numberDigits=${numberDigits.join(",")}&count=${count}&blank=${blank}&brackets=${brackets}&compare=${compare}`
}