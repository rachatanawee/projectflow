'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ProjectLayout } from '@/components/project-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, CheckSquare, CheckCircle2, Clock, XCircle, FileText } from 'lucide-react'

interface AcceptanceCriterion {
  id: string
  text: string
  status: 'pending' | 'in_progress' | 'passed' | 'failed'
  testCases: string[]
}

interface Requirement {
  id: string
  title: string
  description: string
  priority: 'must' | 'should' | 'could' | 'wont'
  category: string
  epic?: string
  acceptanceCriteria?: string[]
}

export default function AcceptancePage() {
  const params = useParams()
  const router = useRouter()
  const projectId = params.id as string
  const locale = params.locale as string

  // Load requirements with acceptance criteria
  const [requirements] = useState<Requirement[]>(() => {
    if (projectId === '2') {
      return [
        {
          id: 'wms-req-1',
          title: 'Goods Receipt Management',
          description: 'System to receive incoming goods with barcode scanning, quality inspection, and automatic location assignment',
          priority: 'must',
          category: 'functional',
          epic: 'Inbound Operations',
          acceptanceCriteria: [
            'Scan barcode to receive goods',
            'Auto-assign storage location based on rules',
            'Record quality inspection results'
          ]
        },
        {
          id: 'wms-req-2',
          title: 'Put-away Process',
          description: 'Optimize storage location assignment and guide warehouse staff to proper locations',
          priority: 'must',
          category: 'functional',
          epic: 'Inbound Operations',
          acceptanceCriteria: [
            'Calculate optimal storage location',
            'Display put-away instructions on mobile device'
          ]
        },
        {
          id: 'wms-req-3',
          title: 'Inventory Tracking',
          description: 'Real-time inventory tracking with lot/serial number management and expiry date monitoring',
          priority: 'must',
          category: 'functional',
          epic: 'Inventory Management',
          acceptanceCriteria: [
            'Track inventory by lot number',
            'Alert on expiring products',
            'Real-time stock level updates'
          ]
        },
        {
          id: 'wms-req-4',
          title: 'Cycle Counting',
          description: 'Automated cycle counting schedule and variance reporting',
          priority: 'should',
          category: 'functional',
          epic: 'Inventory Management',
          acceptanceCriteria: [
            'Generate cycle count tasks automatically',
            'Report inventory variances'
          ]
        },
        {
          id: 'wms-req-5',
          title: 'Order Picking',
          description: 'Multi-strategy picking (wave, batch, zone) with pick path optimization',
          priority: 'must',
          category: 'functional',
          epic: 'Outbound Operations',
          acceptanceCriteria: [
            'Support wave picking strategy',
            'Optimize pick path to minimize travel',
            'Batch multiple orders for efficiency'
          ]
        },
        {
          id: 'wms-req-6',
          title: 'Packing Station',
          description: 'Packing verification, label printing, and shipping documentation',
          priority: 'should',
          category: 'functional',
          epic: 'Outbound Operations',
          acceptanceCriteria: [
            'Verify picked items before packing',
            'Print shipping labels automatically'
          ]
        },
        {
          id: 'wms-req-10',
          title: 'Barcode & RFID Support',
          description: 'Support multiple barcode formats and RFID tag reading',
          priority: 'must',
          category: 'technical',
          epic: 'Mobile Application',
          acceptanceCriteria: [
            'Scan 1D and 2D barcodes',
            'Read RFID tags'
          ]
        },
        {
          id: 'wms-req-11',
          title: 'Mobile App for Warehouse Staff',
          description: 'Android/iOS app for all warehouse operations with offline capability',
          priority: 'must',
          category: 'technical',
          epic: 'Mobile Application',
          acceptanceCriteria: [
            'Work offline and sync when online',
            'Support all warehouse operations'
          ]
        }
      ]
    }
    return [
      {
        id: 'req-1',
        title: 'User Authentication System',
        description: 'Users must be able to register, login, and logout securely',
        priority: 'must',
        category: 'functional',
        acceptanceCriteria: [
          'User can register with email and password',
          'User can login with valid credentials',
          'User can logout successfully',
          'Social login works for Google, Facebook, GitHub'
        ]
      },
      {
        id: 'req-2',
        title: 'Password Reset Functionality',
        description: 'Users should be able to reset their password via email verification link',
        priority: 'should',
        category: 'functional',
        acceptanceCriteria: [
          'User receives reset email within 5 minutes',
          'Reset link expires after 1 hour',
          'User can set new password successfully'
        ]
      },
      {
        id: 'req-3',
        title: 'Dashboard with Analytics',
        description: 'Display key metrics and charts showing user activity',
        priority: 'must',
        category: 'functional',
        acceptanceCriteria: [
          'Dashboard loads within 2 seconds',
          'Charts update in real-time',
          'All metrics are accurate',
          'Responsive on mobile devices'
        ]
      }
    ]
  })

  // Convert to acceptance criteria with status
  const [acceptanceCriteria] = useState<AcceptanceCriterion[]>(() => {
    const criteria: AcceptanceCriterion[] = []
    requirements.forEach((req) => {
      req.acceptanceCriteria?.forEach((ac, index) => {
        // Assign different statuses for demo
        let status: 'pending' | 'in_progress' | 'passed' | 'failed' = 'pending'
        if (index === 0) status = 'passed'
        else if (index === 1) status = 'in_progress'
        
        criteria.push({
          id: `${req.id}-ac-${index}`,
          text: ac,
          status: status,
          testCases: status === 'passed' ? ['TC-001', 'TC-002'] : []
        })
      })
    })
    return criteria
  })

  const totalCriteria = acceptanceCriteria.length
  const passedCriteria = acceptanceCriteria.filter(ac => ac.status === 'passed').length
  const inProgressCriteria = acceptanceCriteria.filter(ac => ac.status === 'in_progress').length
  const failedCriteria = acceptanceCriteria.filter(ac => ac.status === 'failed').length

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'passed': return <CheckCircle2 className="h-4 w-4 text-green-500" />
      case 'in_progress': return <Clock className="h-4 w-4 text-blue-500" />
      case 'failed': return <XCircle className="h-4 w-4 text-red-500" />
      default: return <div className="h-4 w-4 border-2 rounded-full border-gray-300" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'passed': return 'bg-green-100 text-green-700'
      case 'in_progress': return 'bg-blue-100 text-blue-700'
      case 'failed': return 'bg-red-100 text-red-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const getPriorityColor = (priority: string) => {
    const colors = {
      must: 'bg-red-100 text-red-700',
      should: 'bg-orange-100 text-orange-700',
      could: 'bg-yellow-100 text-yellow-700',
      wont: 'bg-gray-100 text-gray-700'
    }
    return colors[priority as keyof typeof colors]
  }

  return (
    <ProjectLayout projectId={projectId}>
      <div className="p-6">
        <div className="bg-white border-b mb-6 -m-6 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Acceptance Criteria</h1>
              <p className="text-sm text-gray-600 mt-1">
                {passedCriteria} / {totalCriteria} criteria passed • 
                Acceptance Criteria คือเงื่อนไขที่ต้องผ่านเพื่อยืนยันว่า Requirement ทำงานถูกต้อง
              </p>
            </div>
            <Button 
              onClick={() => router.push(`/${locale}/projects/${projectId}/acceptance/new`)}
              className="bg-purple-600 hover:bg-purple-700"
            >
              <Plus className="h-4 w-4 mr-2" />
              New Test Case
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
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
              <CardTitle className="text-sm font-medium text-gray-600">In Progress</CardTitle>
              <Clock className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{inProgressCriteria}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Failed</CardTitle>
              <XCircle className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{failedCriteria}</div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {requirements.map((req) => (
            <Card key={req.id} className="border-2">
              <CardHeader className="bg-gray-50 border-b">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="h-5 w-5 text-gray-600" />
                      <CardTitle className="text-lg">{req.title}</CardTitle>
                    </div>
                    <p className="text-sm text-gray-600">{req.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <Badge className={getPriorityColor(req.priority)}>
                      {req.priority.toUpperCase()}
                    </Badge>
                    {req.epic && (
                      <Badge className="bg-indigo-100 text-indigo-700">
                        {req.epic}
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <CheckSquare className="h-4 w-4" />
                  Acceptance Criteria ({req.acceptanceCriteria?.length || 0})
                </h4>
                <div className="space-y-2">
                  {req.acceptanceCriteria?.map((ac, index) => {
                    const criterion = acceptanceCriteria.find(c => c.text === ac)
                    return (
                      <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        {getStatusIcon(criterion?.status || 'pending')}
                        <div className="flex-1">
                          <p className={`text-sm ${criterion?.status === 'passed' ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                            {ac}
                          </p>
                          {criterion && criterion.testCases.length > 0 && (
                            <div className="mt-1 flex items-center gap-2">
                              <span className="text-xs text-gray-500">
                                Test Cases: {criterion.testCases.join(', ')}
                              </span>
                            </div>
                          )}
                        </div>
                        <Badge className={getStatusColor(criterion?.status || 'pending')}>
                          {(criterion?.status || 'pending').replace('_', ' ')}
                        </Badge>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </ProjectLayout>
  )
}
