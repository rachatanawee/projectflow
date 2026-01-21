'use client'

import React, { useState, useMemo } from 'react'
import { useParams } from 'next/navigation'
import { ProjectLayout } from '@/components/project-layout'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { 
  ZoomIn, ZoomOut, Calendar, Sparkles, Clock, Trash2, ChevronDown, ChevronRight
} from 'lucide-react'
import { mockTasksAPI, mockMilestones, type MockTask } from '@/lib/mock-data'
import { toast } from 'sonner'

interface GeneratedTask {
  title: string
  description: string
  priority: 'low' | 'medium' | 'high' | 'critical'
  startDate: string
  dueDate: string
  estimate: number
  assignee?: string
}

export default function GanttPage() {
  const params = useParams()
  const projectId = params.id as string
  
  const [tasks] = useState<MockTask[]>(mockTasksAPI.listSync(projectId))
  const [zoom, setZoom] = useState(1)
  const [collapsedMilestones, setCollapsedMilestones] = useState<string[]>([])
  
  // AI Task Generation Dialog
  const [showAIDialog, setShowAIDialog] = useState(false)
  const [requirements, setRequirements] = useState('')
  const [sprintDuration, setSprintDuration] = useState('2')
  const [sprintStartDate, setSprintStartDate] = useState(new Date().toISOString().split('T')[0])
  const [isGenerating, setIsGenerating] = useState(false)
  
  // Review Dialog
  const [showReviewDialog, setShowReviewDialog] = useState(false)
  const [generatedTasks, setGeneratedTasks] = useState<GeneratedTask[]>([])

  // Calculate date range from all tasks
  const getDateRange = () => {
    const scheduledTasks = tasks.filter(t => t.startDate && t.dueDate)
    if (scheduledTasks.length === 0) {
      // Default to current month if no tasks
      const now = new Date()
      return {
        start: new Date(now.getFullYear(), now.getMonth(), 1),
        end: new Date(now.getFullYear(), now.getMonth() + 1, 0)
      }
    }

    const dates = scheduledTasks.flatMap(t => [
      new Date(t.startDate!),
      new Date(t.dueDate!)
    ])
    
    const minDate = new Date(Math.min(...dates.map(d => d.getTime())))
    const maxDate = new Date(Math.max(...dates.map(d => d.getTime())))
    
    // Start from beginning of first month, end at end of last month
    return {
      start: new Date(minDate.getFullYear(), minDate.getMonth(), 1),
      end: new Date(maxDate.getFullYear(), maxDate.getMonth() + 1, 0)
    }
  }

  // Generate all days in the date range
  const getAllDays = () => {
    const { start, end } = getDateRange()
    const days = []
    
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      days.push(new Date(d))
    }
    return days
  }

  const dateRange = useMemo(() => getDateRange(), [tasks])
  const days = useMemo(() => getAllDays(), [tasks])
  const dayWidth = useMemo(() => 40 * zoom, [zoom])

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

  // Group tasks by milestone
  const tasksByMilestone = scheduledTasks.reduce((acc, task) => {
    const milestone = task.milestone || 'No Milestone'
    if (!acc[milestone]) {
      acc[milestone] = []
    }
    acc[milestone].push(task)
    return acc
  }, {} as Record<string, MockTask[]>)

  // Get milestone order
  const milestoneOrder = ['Phase 1', 'Phase 2', 'Phase 3', 'Phase 4']
  const orderedMilestones = milestoneOrder.filter(m => tasksByMilestone[m])

  const toggleMilestone = (milestone: string) => {
    setCollapsedMilestones(prev => {
      const newCollapsed = prev.includes(milestone)
        ? prev.filter(m => m !== milestone)
        : [...prev, milestone]
      return newCollapsed
    })
  }

  const toggleAllMilestones = () => {
    setCollapsedMilestones(prev => {
      if (prev.length === orderedMilestones.length) {
        return []
      }
      return [...orderedMilestones]
    })
  }

  const handleZoomOut = () => setZoom(prev => Math.max(0.5, prev - 0.25))
  const handleZoomIn = () => setZoom(prev => Math.min(4, prev + 0.25))

  const handleGenerateTasks = async () => {
    if (!requirements.trim()) {
      toast.error('Please enter requirements')
      return
    }

    setIsGenerating(true)
    
    // Simulate AI generation
    setTimeout(() => {
      const sprintStart = new Date(sprintStartDate)
      
      // Mock AI-generated tasks with dates
      const mockGeneratedTasks: GeneratedTask[] = [
        {
          title: 'Setup project infrastructure',
          description: 'Initialize project with necessary dependencies and configuration',
          priority: 'high',
          startDate: new Date(sprintStart).toISOString().split('T')[0],
          dueDate: new Date(sprintStart.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          estimate: 8
        },
        {
          title: 'Design database schema',
          description: 'Create database tables and relationships based on requirements',
          priority: 'high',
          startDate: new Date(sprintStart.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          dueDate: new Date(sprintStart.getTime() + 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          estimate: 6
        },
        {
          title: 'Implement authentication',
          description: 'Build user authentication and authorization system',
          priority: 'critical',
          startDate: new Date(sprintStart.getTime() + 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          dueDate: new Date(sprintStart.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          estimate: 12
        },
        {
          title: 'Create API endpoints',
          description: 'Develop RESTful API endpoints for core functionality',
          priority: 'high',
          startDate: new Date(sprintStart.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          dueDate: new Date(sprintStart.getTime() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          estimate: 16
        },
        {
          title: 'Build UI components',
          description: 'Design and implement reusable UI components',
          priority: 'medium',
          startDate: new Date(sprintStart.getTime() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          dueDate: new Date(sprintStart.getTime() + 12 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          estimate: 10
        }
      ]
      
      setGeneratedTasks(mockGeneratedTasks)
      setIsGenerating(false)
      setShowAIDialog(false)
      setShowReviewDialog(true)
      toast.success(`Generated ${mockGeneratedTasks.length} tasks`)
    }, 2000)
  }

  const handleSubmitToGitLab = () => {
    toast.success(`${generatedTasks.length} tasks submitted to GitLab`)
    setShowReviewDialog(false)
    setGeneratedTasks([])
    setRequirements('')
  }

  const handleDeleteTask = (index: number) => {
    setGeneratedTasks(prev => prev.filter((_, i) => i !== index))
    toast.success('Task removed')
  }

  const handleEditTask = (index: number, field: keyof GeneratedTask, value: string | number) => {
    setGeneratedTasks(prev => prev.map((task, i) => 
      i === index ? { ...task, [field]: value } : task
    ))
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
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAIDialog(true)}
              className="border-purple-200 text-purple-700 hover:bg-purple-50"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Generate with AI
            </Button>
            
            <div className="border-l h-8 mx-2"></div>
            
            <Button variant="outline" size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              {dateRange.start.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
              {' - '}
              {dateRange.end.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
            </Button>
            
            <div className="border-l h-8 mx-2"></div>
            
            <Button
              variant="outline"
              size="sm"
              type="button"
              onClick={handleZoomOut}
              disabled={zoom <= 0.5}
            >
              <ZoomOut className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              type="button"
              onClick={handleZoomIn}
              disabled={zoom >= 4}
            >
              <ZoomIn className="h-4 w-4" />
            </Button>
            
            <div className="border-l h-8 mx-2"></div>
            
            <Button
              variant="outline"
              size="sm"
              type="button"
              onClick={toggleAllMilestones}
            >
              {collapsedMilestones.length === orderedMilestones.length ? (
                <>
                  <ChevronDown className="h-4 w-4 mr-2" />
                  Expand All
                </>
              ) : (
                <>
                  <ChevronRight className="h-4 w-4 mr-2" />
                  Collapse All
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Gantt Chart */}
        <Card>
          <CardContent className="p-0">
            <div className="relative" style={{ height: 'calc(100vh - 300px)' }}>
              <div className="absolute inset-0 overflow-auto">
                <table className="w-full border-collapse" style={{ minWidth: 'max-content' }}>
                  <thead className="sticky top-0 z-30 bg-gray-50">
                    <tr>
                      <th className="w-64 p-3 border-r font-semibold text-left sticky left-0 z-40 bg-gray-50 shadow-[4px_0_8px_-2px_rgba(0,0,0,0.15)]">Task</th>
                      <th className="p-0 border-0">
                        <div className="flex" style={{ width: days.length * dayWidth }}>
                          {days.map((day, idx) => {
                            const isFirstOfMonth = day.getDate() === 1
                            return (
                              <div
                                key={idx}
                                className={`border-r text-center p-2 text-xs ${isFirstOfMonth ? 'border-l-2 border-l-purple-400' : ''}`}
                                style={{ width: dayWidth }}
                              >
                                {isFirstOfMonth && (
                                  <div className="font-bold text-purple-700 mb-1">
                                    {day.toLocaleDateString('en-US', { month: 'short' })}
                                  </div>
                                )}
                                <div className="font-semibold">{day.getDate()}</div>
                                <div className="text-gray-500">
                                  {day.toLocaleDateString('en-US', { weekday: 'short' })}
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>

                    {/* Milestones */}
                    {mockMilestones.filter(m => m.projectId === projectId).map((milestone) => {
                      const milestoneDate = new Date(milestone.dueDate)
                      const firstDay = days[0]
                      const offset = Math.floor((milestoneDate.getTime() - firstDay.getTime()) / (1000 * 60 * 60 * 24))
                      
                      return (
                        <tr key={milestone.id} className="border-b bg-purple-50">
                          <td className="w-64 p-3 border-r bg-purple-50 sticky left-0 z-20 shadow-[4px_0_8px_-2px_rgba(0,0,0,0.15)]">
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                              <span className="font-semibold text-sm">{milestone.title}</span>
                            </div>
                            <div className="text-xs text-gray-600 ml-5">
                              Due: {new Date(milestone.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                            </div>
                          </td>
                          <td className="p-0">
                            <div className="relative h-12" style={{ width: days.length * dayWidth }}>
                              {offset >= 0 && offset < days.length && (
                                <div
                                  className="absolute top-0 bottom-0 w-0.5 bg-purple-600"
                                  style={{ left: offset * dayWidth }}
                                >
                                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 bg-purple-600 rotate-45"></div>
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      )
                    })}

                    {/* Tasks grouped by milestone */}
                    {orderedMilestones.map((milestoneName) => {
                      const isCollapsed = collapsedMilestones.includes(milestoneName)
                      const tasksInMilestone = tasksByMilestone[milestoneName]
                      
                      return (
                        <React.Fragment key={milestoneName}>
                          <tr className="border-b bg-gray-100 cursor-pointer hover:bg-gray-200" onClick={() => toggleMilestone(milestoneName)}>
                            <td className="w-64 p-2 border-r bg-gray-100 sticky left-0 z-20 shadow-[4px_0_8px_-2px_rgba(0,0,0,0.15)]">
                              <div className="flex items-center gap-2">
                                {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                                <span className="font-semibold text-sm">{milestoneName}</span>
                                <span className="text-xs text-gray-500">({tasksInMilestone.length})</span>
                              </div>
                            </td>
                            <td className="p-0">
                              <div style={{ width: days.length * dayWidth }}></div>
                            </td>
                          </tr>
                          {!isCollapsed && tasksInMilestone.map((task) => {
                            const position = getTaskPosition(task)
                            if (!position) return null
                            return (
                              <tr key={task.id} className="border-b hover:bg-gray-50">
                                <td className="w-64 p-3 border-r bg-white sticky left-0 z-20 shadow-[4px_0_8px_-2px_rgba(0,0,0,0.15)]">
                                  <div className="text-sm font-medium truncate">{task.title}</div>
                                  <div className="text-xs text-gray-500">{task.assigneeName}</div>
                                </td>
                                <td className="p-0">
                                  <div className="relative h-16 p-2" style={{ width: days.length * dayWidth }}>
                                    <div
                                      className={`absolute top-1/2 -translate-y-1/2 h-8 rounded ${getStatusColor(task.status)} opacity-80 hover:opacity-100 transition-opacity cursor-pointer`}
                                      style={{ left: position.left, width: position.width }}
                                    >
                                      <div className="px-2 py-1 text-white text-xs truncate">{task.title}</div>
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            )
                          })}
                        </React.Fragment>
                      )
                    })}

                    {/* Unscheduled Tasks */}
                    {unscheduledTasks.length > 0 && (
                      <>
                        <tr className="border-b bg-gray-100">
                          <td className="w-64 p-3 border-r font-semibold bg-gray-100 sticky left-0 z-20 shadow-[4px_0_8px_-2px_rgba(0,0,0,0.15)]">
                            Unscheduled Tasks
                          </td>
                          <td className="p-0">
                            <div style={{ width: days.length * dayWidth }}></div>
                          </td>
                        </tr>
                        {unscheduledTasks.map((task) => (
                          <tr key={task.id} className="border-b hover:bg-gray-50">
                            <td className="w-64 p-3 border-r bg-white sticky left-0 z-20 shadow-[4px_0_8px_-2px_rgba(0,0,0,0.15)]">
                              <div className="text-sm font-medium truncate">{task.title}</div>
                              <div className="text-xs text-gray-500">{task.assigneeName || 'Unassigned'}</div>
                            </td>
                            <td className="p-3">
                              <Badge variant="outline" className="text-xs">No dates set</Badge>
                            </td>
                          </tr>
                        ))}
                      </>
                    )}
                  </tbody>
                </table>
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

      {/* AI Task Generation Dialog */}
      <Dialog open={showAIDialog} onOpenChange={setShowAIDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-purple-600" />
              Generate Tasks with AI
            </DialogTitle>
            <DialogDescription>
              Describe your requirements and sprint details. AI will generate tasks with timeline.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="requirements">Requirements</Label>
              <Textarea
                id="requirements"
                placeholder="Describe what needs to be built... (e.g., Build a user authentication system with email/password login, social auth, and password reset)"
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                rows={6}
                className="resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="sprint-start">Sprint Start Date</Label>
                <Input
                  id="sprint-start"
                  type="date"
                  value={sprintStartDate}
                  onChange={(e) => setSprintStartDate(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sprint-duration">Sprint Duration (weeks)</Label>
                <Select value={sprintDuration} onValueChange={setSprintDuration}>
                  <SelectTrigger id="sprint-duration">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 week</SelectItem>
                    <SelectItem value="2">2 weeks</SelectItem>
                    <SelectItem value="3">3 weeks</SelectItem>
                    <SelectItem value="4">4 weeks</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAIDialog(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleGenerateTasks}
              disabled={isGenerating || !requirements.trim()}
              className="bg-purple-600 hover:bg-purple-700"
            >
              {isGenerating ? (
                <>
                  <Clock className="h-4 w-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Generate Tasks
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Review Generated Tasks Dialog with Timeline Preview */}
      <Dialog open={showReviewDialog} onOpenChange={setShowReviewDialog}>
        <DialogContent className="max-w-5xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Review Generated Tasks</DialogTitle>
            <DialogDescription>
              Review and edit the AI-generated tasks with timeline before submitting to GitLab
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Timeline Preview */}
            <Card className="bg-purple-50 border-purple-200">
              <CardContent className="p-4">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Timeline Preview
                </h3>
                <div className="space-y-2">
                  {generatedTasks.map((task, index) => (
                    <div key={index} className="flex items-center gap-3 text-sm">
                      <div className="w-4 h-4 rounded-full bg-purple-600"></div>
                      <div className="flex-1">
                        <span className="font-medium">{task.title}</span>
                      </div>
                      <div className="text-gray-600">
                        {new Date(task.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        {' → '}
                        {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </div>
                      <Badge className={
                        task.priority === 'critical' ? 'bg-red-100 text-red-700' :
                        task.priority === 'high' ? 'bg-orange-100 text-orange-700' :
                        task.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-700'
                      }>
                        {task.priority}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Editable Task List */}
            <div className="space-y-3">
              {generatedTasks.map((task, index) => (
                <Card key={index} className="border-2">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex-1 space-y-3">
                        <div className="space-y-2">
                          <Label className="text-xs text-gray-500">Title</Label>
                          <Input
                            value={task.title}
                            onChange={(e) => handleEditTask(index, 'title', e.target.value)}
                            className="font-semibold"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label className="text-xs text-gray-500">Description</Label>
                          <Textarea
                            value={task.description}
                            onChange={(e) => handleEditTask(index, 'description', e.target.value)}
                            rows={2}
                            className="resize-none"
                          />
                        </div>

                        <div className="grid grid-cols-4 gap-3">
                          <div className="space-y-2">
                            <Label className="text-xs text-gray-500">Priority</Label>
                            <Select 
                              value={task.priority} 
                              onValueChange={(value) => handleEditTask(index, 'priority', value)}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="low">Low</SelectItem>
                                <SelectItem value="medium">Medium</SelectItem>
                                <SelectItem value="high">High</SelectItem>
                                <SelectItem value="critical">Critical</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label className="text-xs text-gray-500">Start Date</Label>
                            <Input
                              type="date"
                              value={task.startDate}
                              onChange={(e) => handleEditTask(index, 'startDate', e.target.value)}
                            />
                          </div>

                          <div className="space-y-2">
                            <Label className="text-xs text-gray-500">Due Date</Label>
                            <Input
                              type="date"
                              value={task.dueDate}
                              onChange={(e) => handleEditTask(index, 'dueDate', e.target.value)}
                            />
                          </div>

                          <div className="space-y-2">
                            <Label className="text-xs text-gray-500">Estimate (hours)</Label>
                            <Input
                              type="number"
                              value={task.estimate}
                              onChange={(e) => handleEditTask(index, 'estimate', parseInt(e.target.value))}
                            />
                          </div>
                        </div>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteTask(index)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {generatedTasks.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No tasks to review
                </div>
              )}
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowReviewDialog(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleSubmitToGitLab}
              disabled={generatedTasks.length === 0}
              className="bg-purple-600 hover:bg-purple-700"
            >
              Submit to GitLab ({generatedTasks.length} tasks)
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </ProjectLayout>
  )
}
