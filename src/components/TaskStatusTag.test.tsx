import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { TaskStatusTag } from './TaskStatusTag'

describe('TaskStatusTag', () => {
  it('renders label for in progress status', () => {
    render(<TaskStatusTag status="in_progress" />)

    expect(screen.getByText('In Progress')).toBeInTheDocument()
  })
})
