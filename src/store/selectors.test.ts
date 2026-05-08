import { describe, expect, it } from 'vitest'
import tasksReducer, { setFilter, setSorter } from '../features/tasks/tasksSlice'
import { selectFilteredTasks, selectTaskStats } from './selectors'
import type { RootState } from './store'

const buildState = (): RootState => ({
  tasks: tasksReducer(undefined, { type: 'init' }),
})

describe('task selectors', () => {
  it('filters by text and status', () => {
    let state = buildState()
    state = {
      tasks: tasksReducer(state.tasks, setFilter({ searchText: 'Landing', status: ['todo'] })),
    }

    const results = selectFilteredTasks(state)

    expect(results.length).toBeGreaterThan(0)
    expect(results.every((task) => task.title.includes('Landing') && task.status === 'todo')).toBe(true)
  })

  it('returns stable stats', () => {
    const stats = selectTaskStats(buildState())

    expect(stats.total).toBe(24)
    expect(stats.todo + stats.inProgress + stats.done).toBe(stats.total)
  })

  it('sorts by priority desc', () => {
    let state = buildState()
    state = {
      tasks: tasksReducer(
        state.tasks,
        setSorter({
          field: 'priority',
          order: 'descend',
        }),
      ),
    }

    const results = selectFilteredTasks(state)

    expect(results[0]?.priority).toBe('high')
  })
})
