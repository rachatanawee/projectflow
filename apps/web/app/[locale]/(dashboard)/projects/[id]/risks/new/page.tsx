'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ProjectLayout } from '@/components/project-layout'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ArrowLeft, Save } from 'lucide-react'
import { toast } from 'sonner'

export default function NewRiskPage() {
  const params = useParams()
  const router = useRouter()
  const projectId = params.id as string
  const locale = params.locale as string

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')
  const [impact, setImpact] = useState('3')
  const [probability, setProbability] = useState('3')
  const [status, setStatus] = useState('identified')
  const [mitigation, setMitigation] = useState('')
  const [contingency, setContingency] = useState('')
  const [owner, setOwner] = useState('')
  const [dueDate, setDueDate] = useState('')

  const score = parseInt(impact) * parseInt(probability)

  const getRiskLevel = (score: number) => {
    if (score >= 15) return { label: 'Critical', color: 'text-red-600 bg-red-50' }
    if (score >= 10) return { label: 'High', color: 'text-orange-600 bg-orange-50' }
    if (score >= 5) return { label: 'Medium', color: 'text-yellow-600 bg-yellow-50' }
    return { label: 'Low', color: 'text-green-600 bg-green-50' }
  }

  const riskLevel = getRiskLevel(score)

  const handleSubmit = () => {
    if (!title || !description || !category || !owner) {
      toast.error('Please fill in all required fields')
      return
    }

    toast.success('Risk created successfully')
    router.push(`/${locale}/projects/${projectId}/risks`)
  }

  return (
    <ProjectLayout projectId={projectId}>
      <div className="p-6">
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={() => router.push(`/${locale}/projects/${projectId}/risks`)}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Risks
          </Button>
          <h1 className="text-2xl font-bold">Add New Risk</h1>
          <p className="text-gray-600">Identify and document project risks</p>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-6">
            <Card>
              <CardContent className="p-6 space-y-4">
                <div>
                  <Label>Risk Title *</Label>
                  <Input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Database performance degradation"
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label>Description *</Label>
                  <Textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the risk in detail..."
                    rows={4}
                    className="mt-1"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Category *</Label>
                    <Select value={category} onValueChange={setCategory}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="technical">Technical</SelectItem>
                        <SelectItem value="operational">Operational</SelectItem>
                        <SelectItem value="financial">Financial</SelectItem>
                        <SelectItem value="external">External</SelectItem>
                        <SelectItem value="organizational">Organizational</SelectItem>
                        <SelectItem value="project_management">Project Management</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Status</Label>
                    <Select value={status} onValueChange={setStatus}>
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="identified">Identified</SelectItem>
                        <SelectItem value="mitigating">Mitigating</SelectItem>
                        <SelectItem value="resolved">Resolved</SelectItem>
                        <SelectItem value="occurred">Occurred</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Owner *</Label>
                    <Select value={owner} onValueChange={setOwner}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select owner" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Bruce Wayne">Bruce Wayne</SelectItem>
                        <SelectItem value="Diana Prince">Diana Prince</SelectItem>
                        <SelectItem value="Clark Kent">Clark Kent</SelectItem>
                        <SelectItem value="Barry Allen">Barry Allen</SelectItem>
                        <SelectItem value="Hal Jordan">Hal Jordan</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Review Date</Label>
                    <Input
                      type="date"
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                      className="mt-1"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 space-y-4">
                <h3 className="font-semibold">Risk Response</h3>
                
                <div>
                  <Label>Mitigation Strategy</Label>
                  <Textarea
                    value={mitigation}
                    onChange={(e) => setMitigation(e.target.value)}
                    placeholder="How will you reduce the likelihood or impact of this risk?"
                    rows={3}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label>Contingency Plan</Label>
                  <Textarea
                    value={contingency}
                    onChange={(e) => setContingency(e.target.value)}
                    placeholder="What will you do if this risk occurs?"
                    rows={3}
                    className="mt-1"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardContent className="p-6 space-y-4">
                <h3 className="font-semibold">Risk Assessment</h3>

                <div>
                  <Label>Impact (1-5)</Label>
                  <Select value={impact} onValueChange={setImpact}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 - Negligible</SelectItem>
                      <SelectItem value="2">2 - Minor</SelectItem>
                      <SelectItem value="3">3 - Moderate</SelectItem>
                      <SelectItem value="4">4 - Major</SelectItem>
                      <SelectItem value="5">5 - Severe</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Probability (1-5)</Label>
                  <Select value={probability} onValueChange={setProbability}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 - Rare</SelectItem>
                      <SelectItem value="2">2 - Unlikely</SelectItem>
                      <SelectItem value="3">3 - Possible</SelectItem>
                      <SelectItem value="4">4 - Likely</SelectItem>
                      <SelectItem value="5">5 - Almost Certain</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="pt-4 border-t">
                  <div className="text-sm text-gray-600 mb-2">Risk Score</div>
                  <div className={`text-3xl font-bold ${riskLevel.color} p-4 rounded-lg text-center`}>
                    {score}
                  </div>
                  <div className="text-center mt-2">
                    <span className={`text-sm font-semibold ${riskLevel.color}`}>
                      {riskLevel.label} Risk
                    </span>
                  </div>
                </div>

                <div className="text-xs text-gray-500 space-y-1">
                  <div>• 1-4: Low Risk</div>
                  <div>• 5-9: Medium Risk</div>
                  <div>• 10-14: High Risk</div>
                  <div>• 15-25: Critical Risk</div>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-2">
              <Button
                onClick={handleSubmit}
                className="flex-1 bg-purple-600 hover:bg-purple-700"
              >
                <Save className="h-4 w-4 mr-2" />
                Save Risk
              </Button>
              <Button
                variant="outline"
                onClick={() => router.push(`/${locale}/projects/${projectId}/risks`)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      </div>
    </ProjectLayout>
  )
}
