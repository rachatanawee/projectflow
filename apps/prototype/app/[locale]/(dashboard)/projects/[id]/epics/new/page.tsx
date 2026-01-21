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
import { ArrowLeft, Save, GitBranch } from 'lucide-react'
import { toast } from 'sonner'

export default function NewEpicPage() {
  const params = useParams()
  const router = useRouter()
  const projectId = params.id as string
  const locale = params.locale as string

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'planning',
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    owner: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.title.trim()) {
      toast.error('Please enter epic title')
      return
    }

    // Simulate saving
    setTimeout(() => {
      toast.success('Epic created successfully!')
      router.push(`/${locale}/projects/${projectId}/epics`)
    }, 500)
  }

  const handleCancel = () => {
    router.push(`/${locale}/projects/${projectId}/epics`)
  }

  return (
    <ProjectLayout projectId={projectId}>
      <div className="p-6 max-w-4xl mx-auto">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCancel}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Epics
        </Button>

        <Card className="border-2">
          <CardHeader className="border-b bg-gray-50">
            <div className="flex items-center gap-3">
              <div className="bg-purple-100 p-3 rounded-lg">
                <GitBranch className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <CardTitle className="text-2xl">Create New Epic</CardTitle>
                <p className="text-sm text-gray-600 mt-1">
                  Epic คือกลุ่มของ Requirements หรือ Features ขนาดใหญ่ที่สามารถแบ่งย่อยเป็น Tasks ได้หลายๆ งาน
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="title" className="text-base font-semibold">
                  Epic Title <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., User Authentication System"
                  className="text-base"
                  required
                />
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
                  placeholder="Describe the epic and its objectives..."
                  rows={5}
                  className="resize-none"
                />
                <p className="text-xs text-gray-500">
                  อธิบายวัตถุประสงค์และขอบเขตของ Epic นี้
                </p>
              </div>

              {/* Status */}
              <div className="space-y-2">
                <Label htmlFor="status" className="text-base font-semibold">
                  Status
                </Label>
                <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="planning">Planning</SelectItem>
                    <SelectItem value="in_progress">In Progress</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate" className="text-base font-semibold">
                    Start Date
                  </Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate" className="text-base font-semibold">
                    Target End Date
                  </Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    min={formData.startDate}
                  />
                </div>
              </div>

              {/* Owner */}
              <div className="space-y-2">
                <Label htmlFor="owner" className="text-base font-semibold">
                  Epic Owner
                </Label>
                <Input
                  id="owner"
                  value={formData.owner}
                  onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
                  placeholder="e.g., John Doe"
                />
                <p className="text-xs text-gray-500">
                  ผู้รับผิดชอบหลักของ Epic นี้
                </p>
              </div>

              {/* Info Box */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-semibold text-blue-900 mb-2 text-sm">💡 Tips for Creating Epics</h4>
                <ul className="text-xs text-blue-800 space-y-1">
                  <li>• Epic ควรมีขนาดใหญ่พอที่จะแบ่งเป็น Requirements หรือ Tasks ย่อยได้หลายๆ งาน</li>
                  <li>• ใช้ชื่อที่ชัดเจนและสื่อความหมายถึงฟีเจอร์หรือกลุ่มงานที่ต้องทำ</li>
                  <li>• Epic ควรมีมูลค่าทางธุรกิจที่ชัดเจนและสามารถวัดผลได้</li>
                  <li>• หลังจากสร้าง Epic แล้ว คุณสามารถเพิ่ม Requirements และ Tasks ที่เกี่ยวข้องได้</li>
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
                  Create Epic
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </ProjectLayout>
  )
}
