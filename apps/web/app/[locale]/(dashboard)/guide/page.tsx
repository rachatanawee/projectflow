'use client'

import { ProjectLayout } from '@/components/project-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  BookOpen, Users, FileText, GitBranch, ListTodo, Calendar, 
  CheckSquare, DollarSign, AlertTriangle, Sparkles, ArrowRight,
  Target, Workflow, BarChart3, Zap, Shield, TrendingUp
} from 'lucide-react'

export default function GuidePage() {
  return (
    <ProjectLayout>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
        {/* Header */}
        <div className="bg-white border-b shadow-sm">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-purple-500 p-2 rounded-lg">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900">คู่มือการใช้งาน ProjectFlow</h1>
            </div>
            <p className="text-gray-600 text-lg">
              เรียนรู้วิธีใช้งาน ProjectFlow สำหรับการบริหารจัดการโปรเจกต์ด้วย AI
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
          {/* Executive Summary */}
          <Card className="border-2 border-purple-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-blue-50">
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Target className="h-6 w-6 text-purple-600" />
                สรุปสำหรับผู้บริหาร
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">ProjectFlow คืออะไร?</h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  <span className="font-semibold text-purple-600">ProjectFlow</span> เป็นระบบบริหารจัดการโปรเจกต์ที่ขับเคลื่อนด้วย AI 
                  ออกแบบมาเพื่อช่วยทีมพัฒนาซอฟต์แวร์ในการวางแผน ดำเนินการ และติดตามโปรเจกต์อย่างมีประสิทธิภาพ 
                  พร้อมการเชื่อมต่อกับ GitLab CE
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-green-50 p-5 rounded-lg border-2 border-green-200">
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="h-6 w-6 text-green-600" />
                    <h4 className="font-bold text-gray-900">ประโยชน์ที่ได้รับ</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span><strong>ลดเวลาวางแผน 60%</strong> ด้วย AI Task Generation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span><strong>เพิ่มความแม่นยำ</strong>ในการประมาณการและจัดสรรทรัพยากร</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span><strong>ติดตามแบบ Real-time</strong> ลดความเสี่ยงในโปรเจกต์</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-blue-50 p-5 rounded-lg border-2 border-blue-200">
                  <div className="flex items-center gap-2 mb-3">
                    <Users className="h-6 w-6 text-blue-600" />
                    <h4 className="font-bold text-gray-900">ผู้ใช้งานหลัก</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span><strong>Project Manager (PM)</strong> - วางแผนและติดตามโปรเจกต์</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span><strong>System Analyst (SA)</strong> - กำหนด Requirements</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span><strong>Development Team</strong> - ทำงานตาม Tasks</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-purple-50 p-4 rounded-lg border border-purple-200 text-center">
                  <Sparkles className="h-10 w-10 text-purple-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-gray-900 mb-1">AI-Powered</h3>
                  <p className="text-sm text-gray-600">สร้าง Tasks และประมาณการอัตโนมัติ</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 text-center">
                  <GitBranch className="h-10 w-10 text-blue-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-gray-900 mb-1">GitLab Integration</h3>
                  <p className="text-sm text-gray-600">เชื่อมต่อกับ GitLab CE แบบ Seamless</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg border border-green-200 text-center">
                  <BarChart3 className="h-10 w-10 text-green-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-gray-900 mb-1">Real-time Monitoring</h3>
                  <p className="text-sm text-gray-600">ติดตามความคืบหน้าแบบ Real-time</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Workflow */}
          <Card className="border-2 border-blue-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50">
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Workflow className="h-6 w-6 text-blue-600" />
                ขั้นตอนการทำงาน (Workflow)
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              {[
                {
                  num: 1,
                  color: 'purple',
                  title: 'ขั้นตอนวางแผน (Planning)',
                  role: 'PM & SA',
                  desc: 'กำหนด Requirements และ Epics',
                  details: 'PM และ SA ร่วมกันกำหนดความต้องการของโปรเจกต์ โดยสามารถ Paste บันทึกการประชุมเพื่อให้ AI สรุป Requirements อัตโนมัติ พร้อม Acceptance Criteria',
                  items: [
                    { icon: FileText, title: 'Requirements', desc: 'อัพโหลดบันทึกการประชุมหรือกำหนด Requirements ด้วยตนเอง' },
                    { icon: GitBranch, title: 'Epics', desc: 'แบ่งโปรเจกต์เป็น Features และ Epics' }
                  ]
                },
                {
                  num: 2,
                  color: 'blue',
                  title: 'สร้าง Tasks ด้วย AI',
                  role: 'PM',
                  desc: 'ใช้ AI สร้าง Tasks อัตโนมัติ',
                  details: 'PM ใช้ AI Task Generator เพื่อสร้าง Tasks จาก Requirements โดยอัตโนมัติ พร้อมประมาณการเวลา',
                  steps: [
                    'ใส่ Requirements ที่ต้องการพัฒนา',
                    'กำหนด Sprint Start Date และ Duration',
                    'AI สร้าง Tasks พร้อมประมาณการ',
                    'ปรับแต่งแบบ Iterative',
                    'Review และ Submit ไปยัง GitLab'
                  ]
                },
                {
                  num: 3,
                  color: 'green',
                  title: 'ขั้นตอนดำเนินการ (Execution)',
                  role: 'Development Team',
                  desc: 'ทำงานและติดตามความคืบหน้า',
                  details: 'ทีมพัฒนาทำงานตาม Tasks ที่ได้รับมอบหมาย และอัพเดทสถานะผ่านระบบ',
                  items: [
                    { icon: ListTodo, title: 'Tasks', desc: 'จัดการและอัพเดทสถานะงาน' },
                    { icon: Calendar, title: 'Gantt Chart', desc: 'แสดง Timeline และ Dependencies' },
                    { icon: CheckSquare, title: 'Acceptance', desc: 'ติดตาม Acceptance Criteria' }
                  ]
                },
                {
                  num: 4,
                  color: 'orange',
                  title: 'ขั้นตอนติดตาม (Monitoring)',
                  role: 'PM & Stakeholders',
                  desc: 'ติดตามและควบคุมโปรเจกต์',
                  details: 'PM และ Stakeholders ติดตามความคืบหน้า งบประมาณ และความเสี่ยงของโปรเจกต์',
                  items: [
                    { icon: BarChart3, title: 'Dashboard', desc: 'ภาพรวมโปรเจกต์แบบ Real-time' },
                    { icon: DollarSign, title: 'Costs', desc: 'ติดตามงบประมาณและค่าใช้จ่าย' },
                    { icon: AlertTriangle, title: 'Risks', desc: 'ระบุและจัดการความเสี่ยง' }
                  ]
                }
              ].map((step, idx) => (
                <div key={idx} className="relative">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className={`bg-${step.color}-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl`}>
                        {step.num}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className={`bg-${step.color}-50 border-2 border-${step.color}-200 rounded-lg p-6`}>
                        <div className="flex items-center gap-2 mb-3">
                          <Badge className={`bg-${step.color}-600 text-white text-sm`}>{step.title}</Badge>
                          <Badge variant="outline" className={`text-${step.color}-600 border-${step.color}-300 text-sm`}>{step.role}</Badge>
                        </div>
                        <h3 className="font-bold text-xl text-gray-900 mb-2">{step.desc}</h3>
                        <p className="text-gray-700 mb-4">{step.details}</p>
                        {step.steps && (
                          <ol className="space-y-2 text-sm text-gray-700">
                            {step.steps.map((s, i) => (
                              <li key={i} className="flex gap-2">
                                <span className={`bg-${step.color}-100 text-${step.color}-700 font-bold px-2 py-0.5 rounded text-xs`}>{i + 1}</span>
                                <span>{s}</span>
                              </li>
                            ))}
                          </ol>
                        )}
                        {step.items && (
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            {step.items.map((item, i) => {
                              const Icon = item.icon
                              return (
                                <div key={i} className={`flex items-start gap-3 bg-white p-4 rounded border border-${step.color}-200`}>
                                  <Icon className={`h-6 w-6 text-${step.color}-600 mt-0.5 flex-shrink-0`} />
                                  <div>
                                    <p className="font-semibold text-gray-900 mb-1">{item.title}</p>
                                    <p className="text-sm text-gray-600">{item.desc}</p>
                                  </div>
                                </div>
                              )
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  {idx < 3 && <div className={`absolute left-6 top-14 bottom-0 w-0.5 bg-gradient-to-b from-${step.color}-300`}></div>}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Key Features */}
          <Card className="border-2 border-green-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50">
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Sparkles className="h-6 w-6 text-green-600" />
                ฟีเจอร์หลัก (Key Features)
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {[
                  {
                    icon: Sparkles,
                    color: 'purple',
                    title: 'AI Requirements Analyzer',
                    desc: 'Paste บันทึกการประชุมเพื่อให้ AI วิเคราะห์และสรุป Requirements อัตโนมัติ พร้อม Acceptance Criteria',
                    benefits: ['วิเคราะห์บันทึกการประชุมภาษาไทยและอังกฤษ', 'สร้าง Requirements พร้อม Acceptance Criteria', 'จัดหมวดหมู่และกำหนด Priority อัตโนมัติ']
                  },
                  {
                    icon: Sparkles,
                    color: 'purple',
                    title: 'AI Task Generation',
                    desc: 'สร้าง Tasks จาก Requirements อัตโนมัติด้วย AI พร้อมประมาณการเวลาที่แม่นยำ',
                    benefits: ['ลดเวลาวางแผนจาก 2-3 วัน เหลือ 30 นาที', 'ประมาณการที่แม่นยำกว่า Manual Planning', 'ปรับแต่งได้แบบ Iterative']
                  },
                  {
                    icon: GitBranch,
                    color: 'blue',
                    title: 'GitLab Integration',
                    desc: 'เชื่อมต่อกับ GitLab CE แบบ Seamless สำหรับ Issue Tracking และ Version Control',
                    benefits: ['Sync Tasks กับ GitLab Issues', 'Auto-update Status จาก GitLab', 'Link กับ Merge Requests']
                  },
                  {
                    icon: Calendar,
                    color: 'green',
                    title: 'Interactive Gantt Chart',
                    desc: 'แสดง Timeline โปรเจกต์แบบ Interactive พร้อมฟีเจอร์ย่อ/ขยาย Milestones',
                    benefits: ['Freeze Task Column เมื่อ Scroll', 'Collapse/Expand Milestones', 'Zoom In/Out Timeline']
                  },
                  {
                    icon: BarChart3,
                    color: 'orange',
                    title: 'Real-time Analytics',
                    desc: 'ติดตามความคืบหน้า ค่าใช้จ่าย และความเสี่ยงแบบ Real-time',
                    benefits: ['Progress & Velocity Charts', 'Budget vs Actual Spending', 'Risk Heat Map']
                  },
                  {
                    icon: Shield,
                    color: 'red',
                    title: 'Risk Management',
                    desc: 'ระบุ ติดตาม และจัดการความเสี่ยงของโปรเจกต์อย่างเป็นระบบ',
                    benefits: ['Risk Register & Assessment', 'Mitigation Planning', 'Risk Monitoring & Alerts']
                  },
                  {
                    icon: Users,
                    color: 'indigo',
                    title: 'Team Collaboration',
                    desc: 'จัดการทีม บทบาท และการกระจาย Workload อย่างมีประสิทธิภาพ',
                    benefits: ['Team Member Management', 'Workload Distribution', 'Performance Tracking']
                  }
                ].map((feature, idx) => {
                  const Icon = feature.icon
                  return (
                    <div key={idx} className={`bg-white p-5 rounded-lg border-2 border-${feature.color}-200 hover:shadow-md transition-shadow`}>
                      <div className="flex items-start gap-3">
                        <div className={`bg-${feature.color}-100 p-3 rounded-lg`}>
                          <Icon className={`h-6 w-6 text-${feature.color}-600`} />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg text-gray-900 mb-2">{feature.title}</h3>
                          <p className="text-sm text-gray-600 mb-3">{feature.desc}</p>
                          <div className={`bg-${feature.color}-50 p-3 rounded border border-${feature.color}-200`}>
                            <ul className={`text-xs text-${feature.color}-700 space-y-1`}>
                              {feature.benefits.map((b, i) => (
                                <li key={i}>• {b}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Getting Started */}
          <Card className="border-2 border-indigo-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50">
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Zap className="h-6 w-6 text-indigo-600" />
                เริ่มต้นใช้งาน (Getting Started)
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              {[
                {
                  num: 1,
                  color: 'indigo',
                  title: 'สร้างหรือเลือก Project',
                  desc: 'เริ่มต้นด้วยการสร้าง Project ใหม่หรือเลือก Project ที่มีอยู่จากหน้า Projects',
                  details: ['ชื่อ Project และคำอธิบาย', 'GitLab Project URL และ Access Token', 'งบประมาณและ Timeline', 'AI Provider (OpenAI, Claude, Gemini)']
                },
                {
                  num: 2,
                  color: 'purple',
                  title: 'กำหนด Requirements',
                  desc: 'ไปที่หน้า Requirements และกำหนดความต้องการของโปรเจกต์ โดยสามารถ Paste บันทึกการประชุมให้ AI วิเคราะห์',
                  details: [
                    'Paste บันทึกการประชุม (Meeting Transcript) ในช่อง AI Requirements Analyzer',
                    'คลิก Analyze with AI เพื่อให้ AI สรุป Requirements พร้อม Acceptance Criteria',
                    'ตรวจสอบและแก้ไข Requirements ที่ AI สร้างให้',
                    'กำหนด Epic, Priority และ Category สำหรับแต่ละ Requirement',
                    'คลิก Save เพื่อบันทึก'
                  ]
                },
                {
                  num: 3,
                  color: 'blue',
                  title: 'สร้าง Tasks ด้วย AI',
                  desc: 'ใช้ AI Task Generator ในหน้า Tasks เพื่อสร้าง Tasks จาก Requirements อัตโนมัติ',
                  details: ['คลิก Generate with AI', 'Copy Requirements จากหน้า Requirements', 'กำหนด Sprint Start Date และ Duration', 'Review และ Submit to GitLab']
                },
                {
                  num: 4,
                  color: 'green',
                  title: 'ติดตามความคืบหน้า',
                  desc: 'ใช้ Dashboard, Gantt Chart และเครื่องมืออื่นๆ เพื่อติดตามความคืบหน้าของโปรเจกต์',
                  details: ['Dashboard: ภาพรวมและ Metrics', 'Gantt Chart: Timeline และ Dependencies', 'Costs: งบประมาณและค่าใช้จ่าย', 'Risks: ความเสี่ยงและการจัดการ']
                }
              ].map((step, idx) => (
                <div key={idx} className={`flex items-start gap-4 p-5 bg-${step.color}-50 rounded-lg border-2 border-${step.color}-200`}>
                  <div className={`bg-${step.color}-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0`}>
                    {step.num}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-700 mb-3">{step.desc}</p>
                    <div className={`bg-white p-3 rounded border border-${step.color}-200`}>
                      <ul className="text-xs text-gray-600 space-y-1">
                        {step.details.map((d, i) => (
                          <li key={i}>• {d}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Support */}
          <Card className="border-2 border-gray-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100">
              <CardTitle className="flex items-center gap-2 text-2xl">
                <BookOpen className="h-6 w-6 text-gray-600" />
                ต้องการความช่วยเหลือ?
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { icon: BookOpen, color: 'purple', title: 'Documentation', desc: 'อ่านเอกสารเพิ่มเติมได้ที่ Wiki' },
                  { icon: Users, color: 'blue', title: 'Community', desc: 'ถามคำถามในชุมชนผู้ใช้งาน' },
                  { icon: Sparkles, color: 'green', title: 'Support', desc: 'ติดต่อทีม Support สำหรับความช่วยเหลือ' }
                ].map((item, idx) => {
                  const Icon = item.icon
                  return (
                    <div key={idx} className="text-center p-5 bg-gray-50 rounded-lg border border-gray-200">
                      <div className={`bg-${item.color}-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3`}>
                        <Icon className={`h-6 w-6 text-${item.color}-600`} />
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </ProjectLayout>
  )
}
