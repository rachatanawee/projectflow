'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ProjectLayout } from '@/components/project-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, CheckSquare, CheckCircle2, Clock, XCircle } from 'lucide-react'
import { mockRequirements, mockTestCases } from '@/lib/mock-data'

export default function AcceptancePage() {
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
  const totalCriteria = requirements.reduce((sum, r) => sum + r.acceptanceCriteria.length, 0)
  const passedCriteria = requirements.reduce((sum, r) => 
    sum + r.acceptanceCriteria.filter(ac => ac.status === 'passed').length, 0
  )

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'passed': return <CheckCircle2 className="h-4 w-4 text-green-500" />
      case 'in_progress': return <Clock className="h-4 w-4 text-blue-500" />
      case 'failed': return <XCircle className="h-4 w-4 text-red-500" />
      default: return <div className="h-4 w-4 border-2 rounded-full" />
    }
  }

  if (isLoading) {
    return (
      <ProjectLayout projectId={projectId}>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading acceptance criteria...</p>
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
              <h1 className="text-2xl font-bold text-gray-900">Acceptance Criteria</h1>
              <p className="text-sm text-gray-600">
                {passedCriteria} / {totalCriteria} criteria passed
              </p>
            </div>
            <Button className="bg-purple-600 hover:bg-purple-700">
              <Plus className="h-4 w-4 mr-2" />
              New Test Case
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Criteria</CardTitle>
              <CheckSquare className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalCriteria}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Passed</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{passedCriteria}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Test Cases</CardTitle>
              <CheckSquare className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{mockTestCases.length}</div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {requirements.map((req) => (
            <Card key={req.id}>
              <CardHeader>
                <CardTitle className="text-lg">{req.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {req.acceptanceCriteria.map((ac) => (
                    <div key={ac.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                      {getStatusIcon(ac.status)}
                      <div className="flex-1">
                        <p className={`text-sm ${ac.status === 'passed' ? 'line-through text-gray-500' : ''}`}>
                          {ac.text}
                        </p>
                        {ac.testCases.length > 0 && (
                          <div className="mt-1 text-xs text-gray-500">
                            {ac.testCases.length} test case(s)
                          </div>
                        )}
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {ac.status.replace('_', ' ')}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </ProjectLayout>
  )
}
