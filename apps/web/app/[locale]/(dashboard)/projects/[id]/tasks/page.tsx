'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { ProjectLayout } from '@/components/project-layout'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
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
  Search, CheckCircle2, Clock, Circle, XCircle,
  Calendar, User, Sparkles, Trash2, GitBranch, ChevronLeft, ChevronRight, PlusCircle
} from 'lucide-react'
import { mockTasksAPI, type MockTask } from '@/lib/mock-data'
import { toast } from 'sonner'

interface GeneratedTask {
  title: string
  description: string
  priority: 'low' | 'medium' | 'high' | 'critical'
  dueDate: string
  estimate: number
}

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export default function TasksPage() {
  const params = useParams()
  const projectId = params.id as string
  
  const [tasks] = useState<MockTask[]>(mockTasksAPI.listSync(projectId))
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [priorityFilter, setPriorityFilter] = useState<string>('all')
  
  // AI Task Generation
  const [currentPrompt, setCurrentPrompt] = useState('')
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([])
  const [sprintDuration, setSprintDuration] = useState('2')
  const [sprintStartDate, setSprintStartDate] = useState(new Date().toISOString().split('T')[0])
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedTasks, setGeneratedTasks] = useState<GeneratedTask[]>([])
  
  // Review Dialog
  const [showReviewDialog, setShowReviewDialog] = useState(false)
  const [isSyncing, setIsSyncing] = useState(false)
  const [leftCollapsed, setLeftCollapsed] = useState(false)
  const [rightCollapsed, setRightCollapsed] = useState(false)

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || task.status === statusFilter
    const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter
    return matchesSearch && matchesStatus && matchesPriority
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'done': return <CheckCircle2 className="h-4 w-4 text-green-500" />
      case 'in_progress': return <Clock className="h-4 w-4 text-blue-500" />
      case 'blocked': return <XCircle className="h-4 w-4 text-red-500" />
      default: return <Circle className="h-4 w-4 text-gray-400" />
    }
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      done: 'bg-green-100 text-green-700',
      in_progress: 'bg-blue-100 text-blue-700',
      todo: 'bg-gray-100 text-gray-700',
      blocked: 'bg-red-100 text-red-700'
    }
    return variants[status] || variants.todo
  }

  const getPriorityBadge = (priority: string) => {
    const variants: Record<string, string> = {
      critical: 'bg-red-100 text-red-700',
      high: 'bg-orange-100 text-orange-700',
      medium: 'bg-yellow-100 text-yellow-700',
      low: 'bg-gray-100 text-gray-700'
    }
    return variants[priority] || variants.medium
  }

  const handleGenerateTasks = async () => {
    if (!currentPrompt.trim()) {
      toast.error('Please enter a prompt')
      return
    }

    const userMessage: ChatMessage = {
      role: 'user',
      content: currentPrompt,
      timestamp: new Date()
    }
    setChatHistory(prev => [...prev, userMessage])
    setCurrentPrompt('')
    setIsGenerating(true)
    
    setTimeout(() => {
      const sprintStart = new Date(sprintStartDate)
      
      const mockGeneratedTasks: GeneratedTask[] = [
        {
          title: 'Setup project infrastructure',
          description: 'Initialize project with necessary dependencies and configuration',
          priority: 'high',
          dueDate: new Date(sprintStart.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          estimate: 8
        },
        {
          title: 'Design database schema',
          description: 'Create database tables and relationships based on requirements',
          priority: 'high',
          dueDate: new Date(sprintStart.getTime() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          estimate: 6
        },
        {
          title: 'Implement authentication',
          description: 'Build user authentication and authorization system',
          priority: 'critical',
          dueDate: new Date(sprintStart.getTime() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          estimate: 12
        },
        {
          title: 'Create API endpoints',
          description: 'Develop RESTful API endpoints for core functionality',
          priority: 'high',
          dueDate: new Date(sprintStart.getTime() + 8 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          estimate: 16
        }
      ]
      
      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: `Generated ${mockGeneratedTasks.length} tasks based on your requirements.`,
        timestamp: new Date()
      }
      setChatHistory(prev => [...prev, assistantMessage])
      
      setGeneratedTasks(mockGeneratedTasks)
      setIsGenerating(false)
      toast.success(`Generated ${mockGeneratedTasks.length} tasks`)
    }, 2000)
  }

  const handleResetChat = () => {
    setChatHistory([])
    setGeneratedTasks([])
    setCurrentPrompt('')
  }

  const handleSubmitToGitLab = () => {
    toast.success(`${generatedTasks.length} tasks submitted to GitLab`)
    setShowReviewDialog(false)
    setGeneratedTasks([])
    setChatHistory([])
  }

  const handleSyncGitLab = async () => {
    setIsSyncing(true)
    setTimeout(() => {
      toast.success('Synced 12 issues from GitLab')
      setIsSyncing(false)
    }, 1500)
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
        <div className="flex gap-6">
          <div className={`bg-white border rounded-lg transition-all ${leftCollapsed ? 'w-16 p-2' : 'flex-1 p-6'}`}>
            {leftCollapsed ? (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setLeftCollapsed(false)}
                className="w-full"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            ) : (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-purple-600" />
                    AI Task Generator
                  </h2>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setLeftCollapsed(true)}
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </Button>
                </div>

                <div className="p-4 bg-gray-50 border rounded-lg mb-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-xs">Sprint Start</Label>
                      <Input
                        type="date"
                        value={sprintStartDate}
                        onChange={(e) => setSprintStartDate(e.target.value)}
                        className="mt-1 h-9"
                      />
                    </div>
                    <div>
                      <Label className="text-xs">Duration</Label>
                      <Select value={sprintDuration} onValueChange={setSprintDuration}>
                        <SelectTrigger className="mt-1 h-9">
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

                <div className="space-y-3 max-h-[400px] overflow-y-auto">
                  {chatHistory.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-64 text-center px-4">
                      <Sparkles className="h-12 w-12 text-gray-300 mb-3" />
                      <h3 className="text-base font-semibold text-gray-700 mb-2">
                        Start Generating Tasks
                      </h3>
                      <p className="text-sm text-gray-500 max-w-sm">
                        Describe what you want to build, and I'll generate tasks. 
                        You can refine and add more details as we go.
                      </p>
                    </div>
                  ) : (
                    <>
                      {chatHistory.map((message, index) => (
                        <div
                          key={index}
                          className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`max-w-[85%] rounded-lg p-3 ${
                              message.role === 'user'
                                ? 'bg-purple-600 text-white'
                                : 'bg-gray-100 text-gray-900'
                            }`}
                          >
                            <div className="flex items-start gap-2">
                              {message.role === 'assistant' && (
                                <Sparkles className="h-3 w-3 mt-0.5 flex-shrink-0" />
                              )}
                              <div className="flex-1">
                                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                                <p className={`text-xs mt-1 ${
                                  message.role === 'user' ? 'text-purple-200' : 'text-gray-500'
                                }`}>
                                  {message.timestamp.toLocaleTimeString()}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </>
                  )}
                </div>

                <div className="mt-4">
                  <Textarea
                    placeholder={chatHistory.length === 0 
                      ? "e.g., Build a user authentication system with email/password login..."
                      : "Add more details or refinements..."
                    }
                    value={currentPrompt}
                    onChange={(e) => setCurrentPrompt(e.target.value)}
                    rows={3}
                    className="resize-none mb-2"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                        handleGenerateTasks()
                      }
                    }}
                  />
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      {chatHistory.length > 0 && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleResetChat}
                          disabled={isGenerating}
                        >
                          <XCircle className="h-3 w-3 mr-1" />
                          Reset
                        </Button>
                      )}
                      <span className="text-xs text-gray-500 flex items-center">
                        Cmd/Ctrl + Enter
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => {
                          if (!currentPrompt.trim()) {
                            toast.error('Please enter a prompt')
                            return
                          }
                          handleGenerateTasks()
                          setTimeout(() => {
                            setCurrentPrompt('')
                          }, 2100)
                        }}
                        disabled={isGenerating || !currentPrompt.trim()}
                        size="sm"
                        variant="outline"
                        className="border-purple-200 text-purple-700"
                      >
                        <PlusCircle className="h-3 w-3 mr-1" />
                        Add More
                      </Button>
                      <Button
                        onClick={handleGenerateTasks}
                        disabled={isGenerating || !currentPrompt.trim()}
                        size="sm"
                        className="bg-purple-600 hover:bg-purple-700"
                      >
                        {isGenerating ? (
                          <>
                            <Clock className="h-3 w-3 mr-1 animate-spin" />
                            Generating...
                          </>
                        ) : (
                          <>
                            <Sparkles className="h-3 w-3 mr-1" />
                            {chatHistory.length === 0 ? 'Generate' : 'Refine'}
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          <div className={`bg-white border rounded-lg transition-all ${rightCollapsed ? 'w-16 p-2' : 'flex-1 p-6'}`}>
            {rightCollapsed ? (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setRightCollapsed(false)}
                className="w-full"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
            ) : (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold">Tasks</h2>
                  <div className="flex gap-2">
                    <Button
                      onClick={handleSyncGitLab}
                      disabled={isSyncing}
                      size="sm"
                      variant="outline"
                    >
                      <GitBranch className="h-3 w-3 mr-1" />
                      {isSyncing ? 'Syncing...' : 'Sync GitLab'}
                    </Button>
                    {generatedTasks.length > 0 && (
                      <Button
                        onClick={() => setShowReviewDialog(true)}
                        size="sm"
                        className="bg-purple-600 hover:bg-purple-700"
                      >
                        Review & Submit ({generatedTasks.length})
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setRightCollapsed(true)}
                    >
                      <ChevronRight className="h-5 w-5" />
                    </Button>
                  </div>
                </div>

                <div className="flex gap-2 mb-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-3 w-3 text-gray-400" />
                    <Input
                      type="text"
                      placeholder="Search..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-7 h-8 text-sm"
                    />
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-32 h-8 text-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="todo">To Do</SelectItem>
                      <SelectItem value="in_progress">In Progress</SelectItem>
                      <SelectItem value="done">Done</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                    <SelectTrigger className="w-32 h-8 text-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Priority</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {generatedTasks.length > 0 && (
                  <div className="p-4 bg-purple-50 border rounded-lg mb-4">
                    <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-purple-600" />
                      AI Generated Tasks ({generatedTasks.length})
                    </h3>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {generatedTasks.map((task, index) => (
                        <Card key={index} className="bg-white">
                          <CardContent className="p-2">
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex-1 min-w-0">
                                <h4 className="font-medium text-xs truncate">{task.title}</h4>
                                <div className="flex items-center gap-2 mt-1">
                                  <Badge className={`text-xs py-0 ${
                                    task.priority === 'critical' ? 'bg-red-100 text-red-700' :
                                    task.priority === 'high' ? 'bg-orange-100 text-orange-700' :
                                    task.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                                    'bg-gray-100 text-gray-700'
                                  }`}>
                                    {task.priority}
                                  </Badge>
                                  <span className="text-xs text-gray-500">
                                    {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-2 max-h-[600px] overflow-y-auto">
                  {filteredTasks.map((task) => (
                    <Card key={task.id} className="hover:shadow-md transition-shadow cursor-pointer bg-white">
                      <CardContent className="p-3">
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5">
                            {getStatusIcon(task.status)}
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-sm text-gray-900 mb-1 truncate">{task.title}</h3>
                            <p className="text-xs text-gray-600 line-clamp-1">{task.description}</p>

                            <div className="flex flex-wrap items-center gap-2 mt-2">
                              <Badge className={`text-xs py-0 ${getStatusBadge(task.status)}`}>
                                {task.status.replace('_', ' ')}
                              </Badge>
                              <Badge className={`text-xs py-0 ${getPriorityBadge(task.priority)}`}>
                                {task.priority}
                              </Badge>
                              
                              {task.assigneeName && (
                                <div className="flex items-center gap-1 text-gray-600">
                                  <User className="h-3 w-3" />
                                  <span className="text-xs">{task.assigneeName}</span>
                                </div>
                              )}
                              
                              {task.dueDate && (
                                <div className="flex items-center gap-1 text-gray-600">
                                  <Calendar className="h-3 w-3" />
                                  <span className="text-xs">
                                    {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}

                  {filteredTasks.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-64 text-center">
                      <Circle className="h-12 w-12 text-gray-300 mb-3" />
                      <h3 className="text-base font-medium text-gray-700 mb-2">No tasks found</h3>
                      <p className="text-sm text-gray-500">
                        {searchQuery || statusFilter !== 'all' || priorityFilter !== 'all'
                          ? 'Try adjusting your filters'
                          : 'Generate tasks using AI on the left'}
                      </p>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Review Dialog */}
      {showReviewDialog && (
        <Dialog open={showReviewDialog} onOpenChange={setShowReviewDialog}>
          <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Review Generated Tasks</DialogTitle>
              <DialogDescription>
                Review and edit the AI-generated tasks before submitting to GitLab
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-3 py-4">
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

                        <div className="grid grid-cols-3 gap-3">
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
      )}
    </ProjectLayout>
  )
}
