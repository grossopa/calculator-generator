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

test('multi-page mode generates separate pages with per-page limits', async () => {
  const user = userEvent.setup()
  render(<CalculatorApp />)

  await user.click(screen.getByRole('button', { name: '多页打印' }))
  expect(screen.getByRole('heading', { name: '多页打印模式' })).toBeInTheDocument()

  const countInputs = screen.getAllByLabelText(/第\d页题量/)
  expect(countInputs).toHaveLength(2)
  expect(countInputs[0]).toHaveAttribute('max', '50')
  countInputs.forEach(input => expect(Number(input.value)).toBe(50))

  await user.selectOptions(screen.getByLabelText('第2页题型'), '4-0')
  fireEvent.change(countInputs[0], { target: { value: '10' } })
  fireEvent.change(countInputs[1], { target: { value: '99' } })
  expect(Number(countInputs[0].value)).toBe(10)
  expect(Number(countInputs[1].value)).toBe(50)

  await user.click(screen.getByRole('button', { name: '生成多页' }))
  const cells = screen.getAllByRole('cell')
  expect(cells).toHaveLength(60)
  expect(cells.filter(cell => cell.textContent.includes('○'))).toHaveLength(50)
  expect(screen.getByText(/共10题/)).toBeInTheDocument()
  expect(screen.getByText(/共50题/)).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /打印全部/ })).toBeInTheDocument()

  await user.click(screen.getAllByRole('button', { name: '删除' })[0])
  expect(screen.getAllByLabelText(/第\d页题量/)).toHaveLength(1)
  expect(screen.getByRole('button', { name: '删除' })).toBeDisabled()
})