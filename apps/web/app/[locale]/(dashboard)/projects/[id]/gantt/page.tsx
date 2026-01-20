'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ProjectLayout } from '@/components/project-layout'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ZoomIn, ZoomOut, Calendar, ChevronLeft, ChevronRight
} from 'lucide-react'
import { mockTasksAPI, mockMilestones, type MockTask } from '@/lib/mock-data'
import { toast } from 'sonner'

export default function GanttPage() {
  const params = useParams()
  const router = useRouter()
  const projectId = params.id as string
  
  const [tasks, setTasks] = useState<MockTask[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [zoom, setZoom] = useState(1)
  const [currentMonth, setCurrentMonth] = useState(new Date())

  useEffect(() => {
    const token = localStorage.getItem('mock_token')
    if (!token) {
      router.push('/en/login')
      return
    }
    loadTasks()
  }, [projectId, router])

  async function loadTasks() {
    try {
      const data = await mockTasksAPI.list(projectId)
      setTasks(data)
    } catch (error) {
      toast.error('Failed to load tasks')
    } finally {
      setIsLoading(false)
    }
  }

  // Generate calendar days for current month
  const getDaysInMonth = () => {
    const year = currentMonth.getFullYear()
    const month = currentMonth.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const days = []
    
    for (let d = new Date(firstDay); d <= lastDay; d.setDate(d.getDate() + 1)) {
      days.push(new Date(d))
    }
    return days
  }

  const days = getDaysInMonth()
  const dayWidth = 40 * zoom

  // Calculate task position and width
  const getTaskPosition = (task: MockTask) => {
    if (!task.startDate || !task.dueDate) return null
    
    const start = new Date(task.startDate)
    const end = new Date(task.dueDate)
    const firstDay = days[0]
    
    const startOffset = Math.floor((start.getTime() - firstDay.getTime()) / (1000 * 60 * 60 * 24))
    const duration = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1
    
    return {
      left: startOffset * dayWidth,
      width: duration * dayWidth
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'done': return 'bg-green-500'
      case 'in_progress': return 'bg-blue-500'
      case 'blocked': return 'bg-red-500'
      default: return 'bg-gray-400'
    }
  }

  const scheduledTasks = tasks.filter(t => t.startDate && t.dueDate)
  const unscheduledTasks = tasks.filter(t => !t.startDate || !t.dueDate)

  if (isLoading) {
    return (
      <ProjectLayout projectId={projectId}>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading Gantt chart...</p>
          </div>
        </div>
      </ProjectLayout>
    )
  }

  return (
    <ProjectLayout projectId={projectId}>
      <div className="p-6">
        {/* Header */}
        <div className="bg-white border-b mb-6 -m-6 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Gantt Chart</h1>
              <p className="text-sm text-gray-600">
                {scheduledTasks.length} scheduled tasks, {unscheduledTasks.length} unscheduled
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() - 1)))}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Calendar className="h-4 w-4 mr-2" />
                {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() + 1)))}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
              <div className="border-l pl-2 ml-2 flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setZoom(Math.max(0.5, zoom - 0.25))}
                  disabled={zoom <= 0.5}
                >
                  <ZoomOut className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setZoom(Math.min(2, zoom + 0.25))}
                  disabled={zoom >= 2}
                >
                  <ZoomIn className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Gantt Chart */}
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <div className="min-w-max">
                {/* Timeline Header */}
                <div className="flex border-b bg-gray-50 sticky top-0 z-10">
                  <div className="w-64 flex-shrink-0 p-3 border-r font-semibold">Task</div>
                  <div className="flex">
                    {days.map((day, idx) => (
                      <div
                        key={idx}
                        className="border-r text-center p-2 text-xs"
                        style={{ width: dayWidth }}
                      >
                        <div className="font-semibold">{day.getDate()}</div>
                        <div className="text-gray-500">
                          {day.toLocaleDateString('en-US', { weekday: 'short' })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Milestones */}
                {mockMilestones.filter(m => m.projectId === projectId).map((milestone) => (
                  <div key={milestone.id} className="flex border-b bg-purple-50">
                    <div className="w-64 flex-shrink-0 p-3 border-r">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                        <span className="font-semibold text-sm">{milestone.title}</span>
                      </div>
                    </div>
                    <div className="flex-1 relative h-12">
                      {/* Milestone marker */}
                      <div className="absolute top-0 bottom-0 w-0.5 bg-purple-600" style={{ left: 0 }}>
                        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 bg-purple-600 rotate-45"></div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Scheduled Tasks */}
                {scheduledTasks.map((task) => {
                  const position = getTaskPosition(task)
                  if (!position) return null

                  return (
                    <div key={task.id} className="flex border-b hover:bg-gray-50">
                      <div className="w-64 flex-shrink-0 p-3 border-r">
                        <div className="text-sm font-medium truncate">{task.title}</div>
                        <div className="text-xs text-gray-500">{task.assigneeName}</div>
                      </div>
                      <div className="flex-1 relative h-16 p-2">
                        <div
                          className={`absolute top-1/2 -translate-y-1/2 h-8 rounded ${getStatusColor(task.status)} opacity-80 hover:opacity-100 transition-opacity cursor-pointer`}
                          style={{
                            left: position.left,
                            width: position.width
                          }}
                        >
                          <div className="px-2 py-1 text-white text-xs truncate">
                            {task.title}
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}

                {/* Unscheduled Tasks Section */}
                {unscheduledTasks.length > 0 && (
                  <>
                    <div className="flex border-b bg-gray-100">
                      <div className="w-64 flex-shrink-0 p-3 border-r font-semibold">
                        Unscheduled Tasks
                      </div>
                      <div className="flex-1"></div>
                    </div>
                    {unscheduledTasks.map((task) => (
                      <div key={task.id} className="flex border-b hover:bg-gray-50">
                        <div className="w-64 flex-shrink-0 p-3 border-r">
                          <div className="text-sm font-medium truncate">{task.title}</div>
                          <div className="text-xs text-gray-500">{task.assigneeName || 'Unassigned'}</div>
                        </div>
                        <div className="flex-1 p-3">
                          <Badge variant="outline" className="text-xs">No dates set</Badge>
                        </div>
                      </div>
                    ))}
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Legend */}
        <div className="mt-6 flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span>Done</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span>In Progress</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-400 rounded"></div>
            <span>To Do</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span>Blocked</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-purple-600 rotate-45"></div>
            <span>Milestone</span>
          </div>
        </div>
      </div>
    </ProjectLayout>
  )
}
