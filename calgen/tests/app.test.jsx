import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import CalculatorApp from '@/components/CalculatorApp';

test('renders the generator and generates valid questions', async () => {
  const user = userEvent.setup()
  render(<CalculatorApp />)

  expect(screen.getByRole('heading', { name: '小学数学计算题生成器' })).toBeInTheDocument()
  expect(screen.getByText(/共50题/)).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: '生成' }))

  let cells = screen.getAllByRole('cell')
  expect(cells).toHaveLength(50)
  cells.forEach(cell => {
    expect(cell.textContent).toContain('=')
    expect(cell.textContent).not.toMatch(/NaN|undefined/)
  })

  await user.click(screen.getByRole('button', { name: '10以内加法' }))
  expect(window.location.search).toContain('questionType=1')
  expect(window.location.search).toContain('rangeMax=10')
  cells = screen.getAllByRole('cell')
  expect(cells).toHaveLength(50)
  cells.forEach(cell => {
    const match = cell.textContent.match(/^(\d+)\+(\d+)=___$/)
    expect(match).not.toBeNull()
    expect(parseInt(match[1], 10) + parseInt(match[2], 10)).toBeLessThan(10)
  })

  await user.click(screen.getByRole('button', { name: '个位余数除法' }))
  cells = screen.getAllByRole('cell')
  expect(cells).toHaveLength(50)
  cells.forEach(cell => {
    expect(cell.textContent).toMatch(/^\d+÷\d+=___ 余 ___$/)
  })

  await user.click(screen.getByRole('button', { name: '20以内比大小' }))
  expect(window.location.search).toContain('compare=1')
  cells = screen.getAllByRole('cell')
  expect(cells).toHaveLength(50)
  cells.forEach(cell => {
    expect(cell.textContent).toMatch(/^.+\s○\s.+$/)
    expect(cell.textContent).not.toContain('=')
  })
})

test('multi-page mode generates pages with per-type page and question limits', async () => {
  const user = userEvent.setup()
  render(<CalculatorApp />)

  await user.click(screen.getByRole('button', { name: '多页打印' }))
  expect(screen.getByRole('heading', { name: '多页打印模式' })).toBeInTheDocument()
  expect(screen.getByLabelText('年级')).toHaveValue('2')

  const pagesInputs = screen.getAllByLabelText(/第\d种题型页数/)
  const countInputs = screen.getAllByLabelText(/第\d种题型每页题量/)
  expect(pagesInputs).toHaveLength(2)
  expect(countInputs).toHaveLength(2)
  expect(pagesInputs[0]).toHaveAttribute('max', '20')
  expect(countInputs[0]).toHaveAttribute('max', '50')
  pagesInputs.forEach(input => expect(Number(input.value)).toBe(1))
  countInputs.forEach(input => expect(Number(input.value)).toBe(50))

  await user.selectOptions(screen.getByLabelText('第2种题型'), '4-1')
  fireEvent.change(pagesInputs[0], { target: { value: '2' } })
  fireEvent.change(pagesInputs[1], { target: { value: '99' } })
  fireEvent.change(countInputs[0], { target: { value: '10' } })
  fireEvent.change(countInputs[1], { target: { value: '99' } })
  expect(Number(pagesInputs[0].value)).toBe(2)
  expect(Number(pagesInputs[1].value)).toBe(20)
  expect(Number(countInputs[0].value)).toBe(10)
  expect(Number(countInputs[1].value)).toBe(50)

  fireEvent.change(pagesInputs[1], { target: { value: '1' } })
  await user.click(screen.getByRole('button', { name: '生成多页' }))
  expect(document.querySelectorAll('.multi-page-sheet')).toHaveLength(3)
  const cells = screen.getAllByRole('cell')
  expect(cells).toHaveLength(70)
  expect(cells.filter(cell => cell.textContent.includes('○'))).toHaveLength(50)
  expect(screen.getAllByText(/共10题/)).toHaveLength(2)
  expect(screen.getAllByText(/共50题/)).toHaveLength(1)
  expect(screen.getByRole('button', { name: '打印全部（3页 / 70题）' })).toBeInTheDocument()

  await user.click(screen.getAllByRole('button', { name: '删除' })[0])
  expect(screen.getAllByLabelText(/第\d种题型页数/)).toHaveLength(1)
  expect(screen.getAllByLabelText(/第\d种题型每页题量/)).toHaveLength(1)
  expect(screen.getByRole('button', { name: '删除' })).toBeDisabled()
})

test('random multi-page generation creates distinct typed pages for the selected grade', async () => {
  const user = userEvent.setup()
  render(<CalculatorApp />)

  await user.click(screen.getByRole('button', { name: '多页打印' }))

  await user.selectOptions(screen.getByLabelText('年级'), '2')
  fireEvent.change(screen.getByLabelText('随机页数'), { target: { value: '4' } })
  fireEvent.change(screen.getByLabelText('随机每页题量'), { target: { value: '12' } })
  await user.click(screen.getByRole('button', { name: '随机生成' }))

  expect(document.querySelectorAll('.multi-page-sheet')).toHaveLength(4)
  expect(screen.getAllByRole('cell')).toHaveLength(48)
  expect(screen.getAllByText(/共12题/)).toHaveLength(4)
  const typeLabels = screen.getAllByText(/^第 \d+ 页 · /).map(node => node.textContent.split('·').pop().trim())
  expect(typeLabels).toHaveLength(4)
  expect(new Set(typeLabels).size).toBe(4)
  expect(screen.getByRole('button', { name: '打印全部（4页 / 48题）' })).toBeInTheDocument()
})

test('grade selection filters available types and remaps custom rows', async () => {
  const user = userEvent.setup()
  render(<CalculatorApp />)

  await user.click(screen.getByRole('button', { name: '多页打印' }))

  const gradeSelect = screen.getByLabelText('年级')
  expect(Array.from(gradeSelect.options).map(option => option.textContent))
    .toEqual(['一年级', '二年级', '三年级', '四年级', '五年级', '六年级'])

  const firstTypeOptions = Array.from(screen.getByLabelText('第1种题型').options).map(option => option.textContent)
  expect(firstTypeOptions).toEqual(expect.arrayContaining(['个位数乘法', '100以内比大小']))
  expect(firstTypeOptions).not.toContain('10以内加法')

  await user.selectOptions(gradeSelect, '1')

  const gradeOneOptions = Array.from(screen.getByLabelText('第1种题型').options).map(option => option.textContent)
  expect(gradeOneOptions).toEqual(expect.arrayContaining(['10以内加法', '10以内减法', '20以内比大小']))
  expect(gradeOneOptions).not.toContain('个位数乘法')
  expect(screen.getByLabelText('第1种题型')).toHaveValue('0-0')
  expect(screen.getByLabelText('第2种题型')).toHaveValue('0-1')

  await user.click(screen.getByRole('button', { name: '生成多页' }))
  expect(document.querySelectorAll('.multi-page-sheet')).toHaveLength(2)
  const cells = screen.getAllByRole('cell')
  expect(cells).toHaveLength(100)
  cells.forEach(cell => expect(cell.textContent).toMatch(/^\d+[+-]\d+=___$/))
})