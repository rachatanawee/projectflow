'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ProjectLayout } from '@/components/project-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, AlertTriangle, GitBranch } from 'lucide-react'
import { mockRisks } from '@/lib/mock-data'
import { toast } from 'sonner'

export default function RisksPage() {
  const params = useParams()
  const router = useRouter()
  const projectId = params.id as string
  const [isSyncing, setIsSyncing] = useState(false)

  const risks = mockRisks.filter(r => r.projectId === projectId)

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      identified: 'bg-yellow-100 text-yellow-700',
      mitigating: 'bg-blue-100 text-blue-700',
      resolved: 'bg-green-100 text-green-700',
      occurred: 'bg-red-100 text-red-700'
    }
    return colors[status] || colors.identified
  }

  const getRiskLevel = (score: number) => {
    if (score >= 15) return { label: 'Critical', color: 'bg-red-500' }
    if (score >= 10) return { label: 'High', color: 'bg-orange-500' }
    if (score >= 5) return { label: 'Medium', color: 'bg-yellow-500' }
    return { label: 'Low', color: 'bg-green-500' }
  }

  const handleSyncGitLab = async () => {
    setIsSyncing(true)
    setTimeout(() => {
      toast.success('Synced 5 risks from GitLab (label: risk)')
      setIsSyncing(false)
    }, 1500)
  }

  return (
    <ProjectLayout projectId={projectId}>
      <div className="p-6">
        <div className="bg-white border-b mb-6 -m-6 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Risk Management</h1>
              <p className="text-sm text-gray-600">{risks.length} risks identified</p>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={handleSyncGitLab}
                disabled={isSyncing}
                variant="outline"
              >
                <GitBranch className="h-4 w-4 mr-2" />
                {isSyncing ? 'Syncing...' : 'Sync GitLab'}
              </Button>
              <Button className="bg-purple-600 hover:bg-purple-700" onClick={() => router.push(`/${params.locale}/projects/${projectId}/risks/new`)}>
                <Plus className="h-4 w-4 mr-2" />
                New Risk
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {risks.map((risk) => {
            const riskLevel = getRiskLevel(risk.score)
            return (
              <Card key={risk.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <AlertTriangle className={`h-5 w-5 ${riskLevel.color.replace('bg-', 'text-')}`} />
                    <Badge className={getStatusColor(risk.status)}>
                      {risk.status}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{risk.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">{risk.description}</p>
                  
                  <div className="space-y-3">
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <div className="text-gray-600">Impact</div>
                        <div className="font-semibold">{risk.impact}/5</div>
                      </div>
                      <div>
                        <div className="text-gray-600">Probability</div>
                        <div className="font-semibold">{risk.probability}/5</div>
                      </div>
                      <div>
                        <div className="text-gray-600">Score</div>
                        <div className="font-semibold flex items-center gap-1">
                          <div className={`w-2 h-2 rounded-full ${riskLevel.color}`}></div>
                          {risk.score}
                        </div>
                      </div>
                    </div>

                    {risk.mitigation && (
                      <div>
                        <div className="text-sm font-medium text-gray-700 mb-1">Mitigation</div>
                        <p className="text-sm text-gray-600">{risk.mitigation}</p>
                      </div>
                    )}

                    {risk.owner && (
                      <div className="text-sm text-gray-600">
                        Owner: {risk.owner}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </ProjectLayout>
  )
}
