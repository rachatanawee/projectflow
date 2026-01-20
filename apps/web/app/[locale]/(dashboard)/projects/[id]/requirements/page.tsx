'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ProjectLayout } from '@/components/project-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, FileText, CheckCircle2, Clock, XCircle } from 'lucide-react'
import { mockRequirements } from '@/lib/mock-data'

export default function RequirementsPage() {
  const params = useParams()
  const router = useRouter()
  const projectId = params.id as string
  
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('mock_token')
    if (!token) {
      router.push('/en/login')
      return
    }
    setTimeout(() => setIsLoading(false), 500)
  }, [projectId, router])

  const requirements = mockRequirements.filter(r => r.projectId === projectId)

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      draft: 'bg-gray-100 text-gray-700',
      approved: 'bg-green-100 text-green-700',
      in_progress: 'bg-blue-100 text-blue-700',
      completed: 'bg-purple-100 text-purple-700',
      rejected: 'bg-red-100 text-red-700'
    }
    return colors[status] || colors.draft
  }

  const getPriorityColor = (priority: string) => {
    const colors: Record<string, string> = {
      critical: 'bg-red-100 text-red-700',
      high: 'bg-orange-100 text-orange-700',
      medium: 'bg-yellow-100 text-yellow-700',
      low: 'bg-gray-100 text-gray-700'
    }
    return colors[priority] || colors.medium
  }

  if (isLoading) {
    return (
      <ProjectLayout projectId={projectId}>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading requirements...</p>
          </div>
        </div>
      </ProjectLayout>
    )
  }

  return (
    <ProjectLayout projectId={projectId}>
      <div className="p-6">
        <div className="bg-white border-b mb-6 -m-6 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Requirements</h1>
              <p className="text-sm text-gray-600">{requirements.length} requirements</p>
            </div>
            <Button className="bg-purple-600 hover:bg-purple-700">
              <Plus className="h-4 w-4 mr-2" />
              New Requirement
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          {requirements.map((req) => (
            <Card key={req.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-2">{req.title}</CardTitle>
                    <p className="text-sm text-gray-600">{req.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <Badge className={getStatusColor(req.status)}>
                      {req.status.replace('_', ' ')}
                    </Badge>
                    <Badge className={getPriorityColor(req.priority)}>
                      {req.priority}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Owner: {req.owner}</span>
                    <span className="text-gray-600">Category: {req.category}</span>
                  </div>
                  <div>
                    <div className="text-sm font-medium mb-2">Acceptance Criteria ({req.acceptanceCriteria.length})</div>
                    <div className="space-y-1">
                      {req.acceptanceCriteria.map((ac) => (
                        <div key={ac.id} className="flex items-center gap-2 text-sm">
                          {ac.status === 'passed' && <CheckCircle2 className="h-4 w-4 text-green-500" />}
                          {ac.status === 'in_progress' && <Clock className="h-4 w-4 text-blue-500" />}
                          {ac.status === 'failed' && <XCircle className="h-4 w-4 text-red-500" />}
                          {ac.status === 'not_started' && <div className="h-4 w-4 border-2 rounded-full" />}
                          <span className={ac.status === 'passed' ? 'line-through text-gray-500' : ''}>{ac.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  {req.linkedIssues.length > 0 && (
                    <div className="text-sm text-gray-600">
                      Linked Issues: {req.linkedIssues.length}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </ProjectLayout>
  )
}
