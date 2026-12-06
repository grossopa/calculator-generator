import { quickExercises } from './quickExercises'

const gradeLabels = {
  1: ['10以内加法', '10以内减法', '20以内加法', '20以内减法', '20以内比大小'],
  2: [
    '20以内加减法',
    '20以内加减法(两边）',
    '100以内加减法',
    '100以内加减法(两边）',
    '20以内三个数加减',
    '个位数乘法',
    '个位除法',
    '个位余数除法',
    '100以内比大小',
  ],
  3: [
    '100以内三个数加减',
    '十位乘个位数',
    '两位数乘两位数',
    '十位除法',
    '十位余数除法',
    '乘法比大小',
    '乘除比大小',
    '乘除混合',
  ],
  4: [
    '十位乘个位数',
    '两位数乘两位数',
    '三位数乘一位数',
    '十位除法',
    '十位余数除法',
    '乘除比大小',
    '乘除混合',
  ],
  5: ['两位数乘两位数', '三位数乘一位数', '十位除法', '十位余数除法', '乘除比大小', '乘除混合'],
  6: ['两位数乘两位数', '三位数乘一位数', '十位除法', '十位余数除法', '乘除比大小', '乘除混合'],
}

const gradeNames = ['一', '二', '三', '四', '五', '六']

export const gradeOptions = gradeNames.map((name, index) => ({
  value: index + 1,
  label: `${name}年级`,
}))

export const getGradeExercises = grade => {
  const labels = gradeLabels[grade] || gradeLabels[1]
  return labels
    .map(label => quickExercises.find(exercise => exercise.label === label))
    .filter(Boolean)
}
