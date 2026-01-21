'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { ProjectLayout } from '@/components/project-layout'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { AlertTriangle, Clock, XCircle, User, Calendar, TrendingUp, CheckCircle2, Search, GitBranch } from 'lucide-react'
import { mockTasksAPI } from '@/lib/mock-data'
import { toast } from 'sonner'

export default function WorkloadPage() {
  const params = useParams()
  const projectId = params.id as string
  
  const [filter, setFilter] = useState<'all' | 'overloaded' | 'available' | 'issues'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  
  const tasks = mockTasksAPI.listSync(projectId)
  const today = new Date()
  
  const overdueTasks = tasks.filter(task => {
    if (!task.dueDate || task.status === 'done') return false
    return new Date(task.dueDate) < today
  })
  
  const blockedTasks = tasks.filter(task => task.status === 'blocked')
  
  const teamWorkload = [
    { 
      name: 'Barry Allen', 
      role: 'Developer',
      totalTasks: 8, 
      inProgress: 3,
      completed: 4,
      overdue: 1,
      totalHours: 64,
      usedHours: 48,
      capacity: 80
    },
    { 
      name: 'Clark Kent', 
      role: 'System Analyst',
      totalTasks: 6, 
      inProgress: 4,
      completed: 2,
      overdue: 0,
      totalHours: 48,
      usedHours: 42,
      capacity: 80
    },
    { 
      name: 'Hal Jordan', 
      role: 'Developer',
      totalTasks: 5, 
      inProgress: 2,
      completed: 2,
      blocked: 1,
      totalHours: 40,
      usedHours: 32,
      capacity: 80
    },
    { 
      name: 'Oliver Queen', 
      role: 'Developer',
      totalTasks: 4, 
      inProgress: 2,
      completed: 2,
      overdue: 0,
      totalHours: 32,
      usedHours: 24,
      capacity: 80
    },
    { 
      name: 'Diana Prince', 
      role: 'Project Manager',
      totalTasks: 3, 
      inProgress: 2,
      completed: 1,
      overdue: 0,
      totalHours: 24,
      usedHours: 18,
      capacity: 40
    }
  ]

  const totalCapacity = teamWorkload.reduce((sum, m) => sum + m.capacity, 0)
  const totalUsed = teamWorkload.reduce((sum, m) => sum + m.usedHours, 0)
  const [isSyncing, setIsSyncing] = useState(false)

  const filteredTeam = teamWorkload.filter(member => {
    const utilizationPercent = Math.round((member.usedHours / member.capacity) * 100)
    const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         member.role.toLowerCase().includes(searchQuery.toLowerCase())
    if (!matchesSearch) return false
    if (filter === 'overloaded') return utilizationPercent > 90
    if (filter === 'available') return utilizationPercent < 50
    if (filter === 'issues') return (member.overdue || 0) > 0 || (member.blocked || 0) > 0
    return true
  })

  const filteredOverdueTasks = overdueTasks.filter(task =>
    task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    task.assigneeName?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredBlockedTasks = blockedTasks.filter(task =>
    task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    task.assigneeName?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleSyncGitLab = async () => {
    setIsSyncing(true)
    setTimeout(() => {
      toast.success('Synced workload data from GitLab')
      setIsSyncing(false)
    }, 1500)
  }

  return (
    <ProjectLayout projectId={projectId}>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold mb-2">Team Workload</h1>
            <p className="text-gray-600">Monitor team capacity, task distribution, and progress</p>
          </div>
          <Button
            onClick={handleSyncGitLab}
            disabled={isSyncing}
            variant="outline"
          >
            <GitBranch className="h-4 w-4 mr-2" />
            {isSyncing ? 'Syncing...' : 'Sync GitLab'}
          </Button>
        </div>

        <div className="mb-4 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Search members, tasks, or requirements..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        <div className="grid grid-cols-4 gap-4">
          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Team Capacity</p>
                  <p className="text-3xl font-bold text-blue-600">{Math.round((totalUsed/totalCapacity)*100)}%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-200 bg-green-50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Completed</p>
                  <p className="text-3xl font-bold text-green-600">{tasks.filter(t => t.status === 'done').length}</p>
                </div>
                <CheckCircle2 className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-red-200 bg-red-50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Overdue</p>
                  <p className="text-3xl font-bold text-red-600">{overdueTasks.length}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-orange-200 bg-orange-50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Blocked</p>
                  <p className="text-3xl font-bold text-orange-600">{blockedTasks.length}</p>
                </div>
                <XCircle className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold">Team Members</h2>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant={filter === 'all' ? 'default' : 'outline'}
                onClick={() => setFilter('all')}
              >
                All ({teamWorkload.length})
              </Button>
              <Button
                size="sm"
                variant={filter === 'overloaded' ? 'default' : 'outline'}
                onClick={() => setFilter('overloaded')}
                className={filter === 'overloaded' ? 'bg-red-600' : ''}
              >
                Overloaded
              </Button>
              <Button
                size="sm"
                variant={filter === 'available' ? 'default' : 'outline'}
                onClick={() => setFilter('available')}
                className={filter === 'available' ? 'bg-green-600' : ''}
              >
                Available
              </Button>
              <Button
                size="sm"
                variant={filter === 'issues' ? 'default' : 'outline'}
                onClick={() => setFilter('issues')}
                className={filter === 'issues' ? 'bg-orange-600' : ''}
              >
                Has Issues
              </Button>
            </div>
          </div>
          <div className="space-y-3">
            {filteredTeam.map((member, idx) => {
              const utilizationPercent = Math.round((member.usedHours / member.capacity) * 100)
              const isOverloaded = utilizationPercent > 90
              const isUnderutilized = utilizationPercent < 50
              
              return (
                <Card key={idx} className={isOverloaded ? 'border-red-200' : isUnderutilized ? 'border-yellow-200' : ''}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-full bg-gradient-to-br from-purple-400 to-blue-500 flex items-center justify-center text-white font-semibold">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h3 className="font-semibold">{member.name}</h3>
                            <p className="text-sm text-gray-600">{member.role}</p>
                          </div>
                          <div className="flex gap-2">
                            {(member.overdue || 0) > 0 && (
                              <Badge className="bg-red-100 text-red-700">
                                {member.overdue} overdue
                              </Badge>
                            )}
                            {(member.blocked || 0) > 0 && (
                              <Badge className="bg-orange-100 text-orange-700">
                                {member.blocked} blocked
                              </Badge>
                            )}
                            {isOverloaded && (
                              <Badge className="bg-red-100 text-red-700">
                                Overloaded
                              </Badge>
                            )}
                            {isUnderutilized && (
                              <Badge className="bg-yellow-100 text-yellow-700">
                                Available
                              </Badge>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-4 gap-4 mb-3">
                          <div>
                            <p className="text-xs text-gray-600">Total Tasks</p>
                            <p className="text-lg font-semibold">{member.totalTasks}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-600">In Progress</p>
                            <p className="text-lg font-semibold text-blue-600">{member.inProgress}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-600">Completed</p>
                            <p className="text-lg font-semibold text-green-600">{member.completed}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-600">Capacity</p>
                            <p className="text-lg font-semibold">{member.usedHours}/{member.capacity}h</p>
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                            <span>Utilization</span>
                            <span className={isOverloaded ? 'text-red-600 font-semibold' : ''}>{utilizationPercent}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full transition-all ${isOverloaded ? 'bg-red-500' : isUnderutilized ? 'bg-yellow-500' : 'bg-green-500'}`}
                              style={{ width: `${utilizationPercent}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {filteredOverdueTasks.length > 0 && (
          <div>
            <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              Overdue Tasks ({filteredOverdueTasks.length})
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {filteredOverdueTasks.map(task => {
                const daysOverdue = Math.floor((today.getTime() - new Date(task.dueDate!).getTime()) / (1000 * 60 * 60 * 24))
                return (
                  <Card key={task.id} className="border-red-200">
                    <CardContent className="p-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <h3 className="font-semibold text-sm mb-1">{task.title}</h3>
                          <div className="flex items-center gap-2 text-xs text-gray-600">
                            <div className="flex items-center gap-1">
                              <User className="h-3 w-3" />
                              {task.assigneeName}
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {new Date(task.dueDate!).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        <Badge className="bg-red-100 text-red-700 whitespace-nowrap">
                          {daysOverdue}d late
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        )}

        {filteredBlockedTasks.length > 0 && (
          <div>
            <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
              <XCircle className="h-5 w-5 text-orange-600" />
              Blocked Tasks ({filteredBlockedTasks.length})
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {filteredBlockedTasks.map(task => (
                <Card key={task.id} className="border-orange-200">
                  <CardContent className="p-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-sm mb-1">{task.title}</h3>
                        <div className="flex items-center gap-2 text-xs text-gray-600">
                          <div className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            {task.assigneeName}
                          </div>
                          {task.dueDate && (
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {new Date(task.dueDate).toLocaleDateString()}
                            </div>
                          )}
                        </div>
                      </div>
                      <Badge className="bg-orange-100 text-orange-700">
                        Blocked
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </ProjectLayout>
  )
}
