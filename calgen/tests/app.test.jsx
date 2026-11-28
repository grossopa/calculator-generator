import { render, screen } from '@testing-library/react';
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
})