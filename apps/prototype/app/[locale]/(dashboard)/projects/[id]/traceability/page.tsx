'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { ProjectLayout } from '@/components/project-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { mockRequirements, mockTasks } from '@/lib/mock-data'
import { CheckCircle2, Circle, Link2, Search, Filter } from 'lucide-react'

export default function TraceabilityPage() {
  const params = useParams()
  const projectId = params.id as string

  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [mappingFilter, setMappingFilter] = useState<string>('all')

  const requirements = mockRequirements.filter(r => r.projectId === projectId)
  const tasks = mockTasks.filter(t => t.projectId === projectId)

  const getTasksForRequirement = (reqId: string) => {
    return tasks.filter(t => t.requirementId === reqId)
  }

  const getStatusColor = (status: string) => {
    const colors = {
      done: 'bg-green-100 text-green-700',
      in_progress: 'bg-blue-100 text-blue-700',
      todo: 'bg-gray-100 text-gray-700',
      blocked: 'bg-red-100 text-red-700'
    }
    return colors[status as keyof typeof colors] || colors.todo
  }

  const getPriorityColor = (priority: string) => {
    const colors = {
      critical: 'bg-red-100 text-red-700',
      high: 'bg-orange-100 text-orange-700',
      medium: 'bg-yellow-100 text-yellow-700',
      low: 'bg-gray-100 text-gray-700'
    }
    return colors[priority as keyof typeof colors] || colors.medium
  }

  const totalMapped = requirements.filter(r => getTasksForRequirement(r.id).length > 0).length
  const totalUnmapped = requirements.length - totalMapped

  const filteredRequirements = requirements.filter(req => {
    const linkedTasks = getTasksForRequirement(req.id)
    const hasTasks = linkedTasks.length > 0

    const matchesSearch = req.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         req.description.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || req.status === statusFilter
    
    const matchesMapping = mappingFilter === 'all' ||
                          (mappingFilter === 'mapped' && hasTasks) ||
                          (mappingFilter === 'unmapped' && !hasTasks)

    return matchesSearch && matchesStatus && matchesMapping
  })

  return (
    <ProjectLayout projectId={projectId}>
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Link2 className="h-6 w-6" />
            Requirements Traceability Matrix
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Mapping between requirements and implementation tasks
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setMappingFilter('all')}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Requirements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{requirements.length}</div>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setMappingFilter('mapped')}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Mapped</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{totalMapped}</div>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setMappingFilter('unmapped')}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Unmapped</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{totalUnmapped}</div>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-4">
          <CardContent className="p-4">
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search requirements..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  variant={statusFilter === 'all' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('all')}
                >
                  All
                </Button>
                <Button
                  variant={statusFilter === 'in_progress' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('in_progress')}
                >
                  In Progress
                </Button>
                <Button
                  variant={statusFilter === 'approved' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('approved')}
                >
                  Approved
                </Button>
                <Button
                  variant={statusFilter === 'draft' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('draft')}
                >
                  Draft
                </Button>
              </div>
            </div>
            {(searchQuery || statusFilter !== 'all' || mappingFilter !== 'all') && (
              <div className="mt-3 flex items-center gap-2">
                <Filter className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-600">Active filters:</span>
                {searchQuery && (
                  <Badge variant="secondary" className="gap-1">
                    Search: {searchQuery}
                  </Badge>
                )}
                {statusFilter !== 'all' && (
                  <Badge variant="secondary">
                    Status: {statusFilter}
                  </Badge>
                )}
                {mappingFilter !== 'all' && (
                  <Badge variant="secondary">
                    {mappingFilter === 'mapped' ? 'Mapped only' : 'Unmapped only'}
                  </Badge>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setSearchQuery('')
                    setStatusFilter('all')
                    setMappingFilter('all')
                  }}
                  className="h-6 text-xs"
                >
                  Clear all
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            {filteredRequirements.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <Filter className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                <p>No requirements match your filters</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredRequirements.map((req) => {
                  const linkedTasks = getTasksForRequirement(req.id)
                  const hasTasks = linkedTasks.length > 0

                  return (
                    <div key={req.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            {hasTasks ? (
                              <CheckCircle2 className="h-5 w-5 text-green-500" />
                            ) : (
                              <Circle className="h-5 w-5 text-gray-300" />
                            )}
                            <h3 className="font-semibold text-lg">{req.title}</h3>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{req.description}</p>
                          <div className="flex gap-2">
                            <Badge className={getPriorityColor(req.priority)}>
                              {req.priority}
                            </Badge>
                            <Badge variant="outline">{req.category}</Badge>
                          </div>
                        </div>
                      </div>

                      {hasTasks ? (
                        <div className="mt-4 pl-7">
                          <div className="text-sm font-medium text-gray-700 mb-2">
                            Linked Tasks ({linkedTasks.length})
                          </div>
                          <div className="space-y-2">
                            {linkedTasks.map((task) => (
                              <div key={task.id} className="flex items-center gap-3 p-2 bg-gray-50 rounded">
                                <Badge className={getStatusColor(task.status)} variant="outline">
                                  {task.status.replace('_', ' ')}
                                </Badge>
                                <span className="text-sm flex-1">{task.title}</span>
                                <span className="text-xs text-gray-500">{task.assigneeName}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="mt-4 pl-7">
                          <div className="text-sm text-orange-600 bg-orange-50 p-2 rounded">
                            No tasks linked to this requirement
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </ProjectLayout>
  )
}
