import { App as AntApp, ConfigProvider, Layout, Segmented, Switch, Typography, theme } from 'antd'
import { useEffect, useState } from 'react'
import { DashboardPanel } from './components/DashboardPanel'
import { TasksPanel } from './components/TasksPanel'
import { useAppDispatch, useAppSelector } from './store/hooks'
import { selectTaskFilters } from './store/selectors'
import { setFilter } from './features/tasks/tasksSlice'
import { readFiltersFromUrl, writeFiltersToUrl } from './utils/queryParams'

type ViewKey = 'dashboard' | 'tasks'

const viewOptions = [
  { label: 'Dashboard', value: 'dashboard' },
  { label: 'Tasks', value: 'tasks' },
]

export default function App() {
  const dispatch = useAppDispatch()
  const filters = useAppSelector(selectTaskFilters)
  const [activeView, setActiveView] = useState<ViewKey>('dashboard')
  const [isDarkMode, setIsDarkMode] = useState(false)

  useEffect(() => {
    dispatch(setFilter(readFiltersFromUrl()))
  }, [dispatch])

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('taskboard-theme')
    setIsDarkMode(savedTheme === 'dark')
  }, [])

  useEffect(() => {
    writeFiltersToUrl(filters)
  }, [filters])

  useEffect(() => {
    document.body.dataset.theme = isDarkMode ? 'dark' : 'light'
    window.localStorage.setItem('taskboard-theme', isDarkMode ? 'dark' : 'light')
  }, [isDarkMode])

  return (
    <ConfigProvider
      theme={{
        algorithm: isDarkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          colorPrimary: isDarkMode ? '#34d399' : '#0f766e',
          borderRadius: 14,
          colorBgBase: isDarkMode ? '#0b1220' : '#ffffff',
        },
      }}
    >
      <AntApp>
        <Layout className={isDarkMode ? 'app-shell-dark min-h-screen' : 'app-shell-light min-h-screen'}>
          <Layout.Content className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6 lg:px-8">
            <div
              className={
                isDarkMode
                  ? 'mb-6 rounded-[28px] border border-slate-700/80 bg-slate-900/80 p-5 shadow-[0_24px_80px_rgba(2,6,23,0.45)] backdrop-blur'
                  : 'mb-6 rounded-[28px] border border-white/60 bg-white/85 p-5 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur'
              }
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <Typography.Title level={2} className={isDarkMode ? '!mb-1 !text-slate-100' : '!mb-1 !text-slate-900'}>
                    TaskBoard
                  </Typography.Title>
                  <Typography.Paragraph className={isDarkMode ? '!mb-0 !text-slate-400' : '!mb-0 !text-slate-500'}>
                    Trinh Van Manh
                  </Typography.Paragraph>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className={isDarkMode ? 'text-sm text-slate-300' : 'text-sm text-slate-600'}>
                    Dark mode
                  </div>
                  <Switch checked={isDarkMode} onChange={setIsDarkMode} />
                  <Segmented
                    options={viewOptions}
                    value={activeView}
                    onChange={(value) => setActiveView(value as ViewKey)}
                  />
                </div>
              </div>
            </div>

            {activeView === 'tasks' ? <TasksPanel isDarkMode={isDarkMode} /> : <DashboardPanel isDarkMode={isDarkMode} />}
          </Layout.Content>
        </Layout>
      </AntApp>
    </ConfigProvider>
  )
}
