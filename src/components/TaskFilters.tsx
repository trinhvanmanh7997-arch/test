import { Button, DatePicker, Input, Select } from 'antd'
import dayjs from 'dayjs'
import { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { selectTaskFilters } from '../store/selectors'
import { resetFilters, setFilter } from '../features/tasks/tasksSlice'
import { priorityOptions, statusOptions } from '../utils/taskHelpers'
import { useDebouncedValue } from '../utils/useDebouncedValue'

const { RangePicker } = DatePicker

export const TaskFilters = () => {
  const dispatch = useAppDispatch()
  const filters = useAppSelector(selectTaskFilters)
  const [searchValue, setSearchValue] = useState(filters.searchText)
  const debouncedSearch = useDebouncedValue(searchValue, 300)

  useEffect(() => {
    setSearchValue(filters.searchText)
  }, [filters.searchText])

  useEffect(() => {
    dispatch(setFilter({ searchText: debouncedSearch }))
  }, [debouncedSearch, dispatch])

  return (
    <div className="grid gap-3 lg:grid-cols-[2fr,1.4fr,1.1fr,1.8fr,auto]">
      <Input.Search
        allowClear
        placeholder="Tim theo tieu de"
        value={searchValue}
        onChange={(event) => setSearchValue(event.target.value)}
      />

      <Select
        mode="multiple"
        allowClear
        placeholder="Loc trang thai"
        options={statusOptions}
        value={filters.status}
        onChange={(value) => dispatch(setFilter({ status: value }))}
      />

      <Select
        allowClear
        placeholder="Loc uu tien"
        options={priorityOptions}
        value={filters.priority}
        onChange={(value) => dispatch(setFilter({ priority: value }))}
      />

      <RangePicker
        className="w-full"
        format="DD/MM/YYYY"
        value={
          filters.dateRange
            ? [
                filters.dateRange[0] ? dayjs(filters.dateRange[0]) : null,
                filters.dateRange[1] ? dayjs(filters.dateRange[1]) : null,
              ]
            : null
        }
        onChange={(value) =>
          dispatch(
            setFilter({
              dateRange: value ? [value[0]?.startOf('day').toISOString() ?? null, value[1]?.endOf('day').toISOString() ?? null] : null,
            }),
          )
        }
      />

      <Button onClick={() => dispatch(resetFilters())}>Reset</Button>
    </div>
  )
}
