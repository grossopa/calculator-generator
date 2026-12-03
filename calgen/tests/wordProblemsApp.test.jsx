import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import WordProblemApp from '@/components/WordProblemApp'

test('word problem page generates exercises by grade and knowledge point', async () => {
  const user = userEvent.setup()
  render(<WordProblemApp />)

  expect(screen.getByRole('heading', { name: '小学应用题生成器' })).toBeInTheDocument()
  expect(screen.getByLabelText('年级')).toHaveValue('3')
  expect(screen.getByLabelText('知识点')).toHaveValue('g3-multiply-one')
  expect(screen.getByText(/本年级共 160 个模板/)).toBeInTheDocument()

  const countInput = screen.getByLabelText('题量')
  expect(countInput).toHaveAttribute('max', '10')
  fireEvent.change(countInput, { target: { value: '99' } })
  expect(Number(countInput.value)).toBe(10)

  await user.selectOptions(screen.getByLabelText('年级'), '2')
  expect(screen.getByLabelText('知识点')).toHaveValue('g2-multiply')
  await user.selectOptions(screen.getByLabelText('知识点'), 'g2-divide')
  fireEvent.change(countInput, { target: { value: '6' } })

  await user.click(screen.getByRole('button', { name: '生成应用题' }))
  const items = screen.getAllByRole('listitem')
  expect(items).toHaveLength(6)
  items.forEach(item => {
    expect(item.textContent).toContain('？')
    expect(item.textContent).not.toMatch(/NaN|undefined|答案/)
  })

  expect(screen.getByText(/小学二年级应用题/)).toBeInTheDocument()
  expect(screen.getByText('知识点：表内除法')).toBeInTheDocument()
  expect(screen.getByText(/共6题/)).toBeInTheDocument()
  expect(screen.getByRole('button', { name: '打印应用题（6题）' })).toBeInTheDocument()
})

test('new knowledge point types generate printable exercises', async () => {
  const user = userEvent.setup()
  render(<WordProblemApp />)

  await user.selectOptions(screen.getByLabelText('年级'), '6')
  await user.selectOptions(screen.getByLabelText('知识点'), 'g6-scale')
  fireEvent.change(screen.getByLabelText('题量'), { target: { value: '5' } })
  await user.click(screen.getByRole('button', { name: '生成应用题' }))

  const items = screen.getAllByRole('listitem')
  expect(items).toHaveLength(5)
  items.forEach(item => {
    expect(item.textContent).toContain('？')
    expect(item.textContent).not.toMatch(/NaN|undefined|答案/)
  })

  expect(screen.getByText(/小学六年级应用题/)).toBeInTheDocument()
  expect(screen.getByText('知识点：比例尺')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: '打印应用题（5题）' })).toBeInTheDocument()
})
