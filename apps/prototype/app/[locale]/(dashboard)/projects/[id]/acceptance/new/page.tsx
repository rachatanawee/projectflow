'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ProjectLayout } from '@/components/project-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ArrowLeft, Save, CheckSquare } from 'lucide-react'
import { toast } from 'sonner'

export default function NewTestCasePage() {
  const params = useParams()
  const router = useRouter()
  const projectId = params.id as string
  const locale = params.locale as string

  const [formData, setFormData] = useState({
    testCaseId: '',
    title: '',
    description: '',
    requirement: '',
    acceptanceCriteria: '',
    preconditions: '',
    steps: '',
    expectedResult: '',
    actualResult: '',
    status: 'pending',
    priority: 'medium',
    assignee: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.title.trim()) {
      toast.error('Please enter test case title')
      return
    }

    if (!formData.requirement) {
      toast.error('Please select a requirement')
      return
    }

    // Simulate saving
    setTimeout(() => {
      toast.success('Test case created successfully!')
      router.push(`/${locale}/projects/${projectId}/acceptance`)
    }, 500)
  }

  const handleCancel = () => {
    router.push(`/${locale}/projects/${projectId}/acceptance`)
  }

  // Mock requirements for selection
  const requirements = projectId === '2' 
    ? [
        { id: 'wms-req-1', title: 'Goods Receipt Management' },
        { id: 'wms-req-3', title: 'Inventory Tracking' },
        { id: 'wms-req-5', title: 'Order Picking' },
        { id: 'wms-req-11', title: 'Mobile App for Warehouse Staff' }
      ]
    : [
        { id: 'req-1', title: 'User Authentication System' },
        { id: 'req-3', title: 'Dashboard with Analytics' }
      ]

  return (
    <ProjectLayout projectId={projectId}>
      <div className="p-6 max-w-5xl mx-auto">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCancel}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Acceptance Criteria
        </Button>

        <Card className="border-2">
          <CardHeader className="border-b bg-gray-50">
            <div className="flex items-center gap-3">
              <div className="bg-purple-100 p-3 rounded-lg">
                <CheckSquare className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <CardTitle className="text-2xl">Create New Test Case</CardTitle>
                <p className="text-sm text-gray-600 mt-1">
                  Test Case ใช้ตรวจสอบว่า Acceptance Criteria ทำงานถูกต้องตามที่กำหนด
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Test Case ID & Title */}
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="testCaseId" className="text-base font-semibold">
                    Test Case ID
                  </Label>
                  <Input
                    id="testCaseId"
                    value={formData.testCaseId}
                    onChange={(e) => setFormData({ ...formData, testCaseId: e.target.value })}
                    placeholder="e.g., TC-001"
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label htmlFor="title" className="text-base font-semibold">
                    Test Case Title <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g., Verify user can login with valid credentials"
                    required
                  />
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description" className="text-base font-semibold">
                  Description
                </Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Brief description of what this test case validates..."
                  rows={3}
                  className="resize-none"
                />
              </div>

              {/* Requirement & Acceptance Criteria */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="requirement" className="text-base font-semibold">
                    Related Requirement <span className="text-red-500">*</span>
                  </Label>
                  <Select 
                    value={formData.requirement} 
                    onValueChange={(value) => setFormData({ ...formData, requirement: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select requirement" />
                    </SelectTrigger>
                    <SelectContent>
                      {requirements.map((req) => (
                        <SelectItem key={req.id} value={req.id}>
                          {req.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="acceptanceCriteria" className="text-base font-semibold">
                    Acceptance Criteria
                  </Label>
                  <Input
                    id="acceptanceCriteria"
                    value={formData.acceptanceCriteria}
                    onChange={(e) => setFormData({ ...formData, acceptanceCriteria: e.target.value })}
                    placeholder="Which acceptance criteria does this test?"
                  />
                </div>
              </div>

              {/* Preconditions */}
              <div className="space-y-2">
                <Label htmlFor="preconditions" className="text-base font-semibold">
                  Preconditions
                </Label>
                <Textarea
                  id="preconditions"
                  value={formData.preconditions}
                  onChange={(e) => setFormData({ ...formData, preconditions: e.target.value })}
                  placeholder="What needs to be set up before running this test?"
                  rows={2}
                  className="resize-none"
                />
                <p className="text-xs text-gray-500">
                  เงื่อนไขเบื้องต้นที่ต้องเตรียมก่อนทดสอบ เช่น ข้อมูล user, สถานะระบบ
                </p>
              </div>

              {/* Test Steps */}
              <div className="space-y-2">
                <Label htmlFor="steps" className="text-base font-semibold">
                  Test Steps
                </Label>
                <Textarea
                  id="steps"
                  value={formData.steps}
                  onChange={(e) => setFormData({ ...formData, steps: e.target.value })}
                  placeholder="1. Navigate to login page&#10;2. Enter valid username&#10;3. Enter valid password&#10;4. Click login button"
                  rows={5}
                  className="resize-none font-mono text-sm"
                />
                <p className="text-xs text-gray-500">
                  ขั้นตอนการทดสอบทีละขั้น (แต่ละบรรทัดคือ 1 ขั้นตอน)
                </p>
              </div>

              {/* Expected Result */}
              <div className="space-y-2">
                <Label htmlFor="expectedResult" className="text-base font-semibold">
                  Expected Result
                </Label>
                <Textarea
                  id="expectedResult"
                  value={formData.expectedResult}
                  onChange={(e) => setFormData({ ...formData, expectedResult: e.target.value })}
                  placeholder="User should be redirected to dashboard and see welcome message"
                  rows={3}
                  className="resize-none"
                />
                <p className="text-xs text-gray-500">
                  ผลลัพธ์ที่คาดหวังเมื่อทดสอบสำเร็จ
                </p>
              </div>

              {/* Actual Result */}
              <div className="space-y-2">
                <Label htmlFor="actualResult" className="text-base font-semibold">
                  Actual Result
                </Label>
                <Textarea
                  id="actualResult"
                  value={formData.actualResult}
                  onChange={(e) => setFormData({ ...formData, actualResult: e.target.value })}
                  placeholder="Leave empty until test is executed..."
                  rows={3}
                  className="resize-none"
                />
                <p className="text-xs text-gray-500">
                  ผลลัพธ์จริงที่ได้จากการทดสอบ (กรอกหลังทดสอบ)
                </p>
              </div>

              {/* Status, Priority, Assignee */}
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="status" className="text-base font-semibold">
                    Status
                  </Label>
                  <Select 
                    value={formData.status} 
                    onValueChange={(value) => setFormData({ ...formData, status: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="in_progress">In Progress</SelectItem>
                      <SelectItem value="passed">Passed</SelectItem>
                      <SelectItem value="failed">Failed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="priority" className="text-base font-semibold">
                    Priority
                  </Label>
                  <Select 
                    value={formData.priority} 
                    onValueChange={(value) => setFormData({ ...formData, priority: value })}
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
                  <Label htmlFor="assignee" className="text-base font-semibold">
                    Assignee
                  </Label>
                  <Input
                    id="assignee"
                    value={formData.assignee}
                    onChange={(e) => setFormData({ ...formData, assignee: e.target.value })}
                    placeholder="Tester name"
                  />
                </div>
              </div>

              {/* Info Box */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-semibold text-blue-900 mb-2 text-sm">💡 Tips for Writing Test Cases</h4>
                <ul className="text-xs text-blue-800 space-y-1">
                  <li>• Test Case ควรมีขั้นตอนที่ชัดเจนและทำซ้ำได้</li>
                  <li>• แต่ละ Test Case ควรทดสอบ Acceptance Criteria เพียง 1 ข้อ</li>
                  <li>• ระบุ Expected Result ให้ชัดเจนเพื่อให้ตรวจสอบได้ว่า Pass หรือ Fail</li>
                  <li>• เขียน Preconditions ให้ครบถ้วนเพื่อให้คนอื่นทดสอบซ้ำได้</li>
                </ul>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4 border-t">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCancel}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-purple-600 hover:bg-purple-700"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Create Test Case
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </ProjectLayout>
  )
}
