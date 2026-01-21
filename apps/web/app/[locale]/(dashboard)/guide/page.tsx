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
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
        {/* Header */}
        <div className="bg-white border-b shadow-sm">
          <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="flex items-center gap-4 mb-3">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-3 rounded-xl shadow-lg">
                <BookOpen className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-gray-900 tracking-tight">คู่มือการใช้งาน ProjectFlow</h1>
                <p className="text-gray-600 text-lg mt-1">
                  ระบบบริหารจัดการโปรเจกต์ด้วย AI และ GitLab Integration
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
          {/* Executive Summary */}
          <Card className="border border-slate-200 shadow-xl bg-white">
            <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 border-b">
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Target className="h-6 w-6 text-blue-600" />
                สรุปสำหรับผู้บริหาร
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">ProjectFlow คืออะไร?</h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  <span className="font-semibold text-blue-600">ProjectFlow</span> เป็นระบบบริหารจัดการโปรเจกต์ที่ขับเคลื่อนด้วย AI 
                  ออกแบบมาเพื่อช่วยทีมพัฒนาซอฟต์แวร์ในการวางแผน ดำเนินการ และติดตามโปรเจกต์อย่างมีประสิทธิภาพ 
                  โดยใช้ <span className="font-bold text-blue-700">GitLab CE เป็นแกนหลัก (Core)</span> ในการจัดเก็บ Requirements, Tasks และ Assignments 
                  พร้อมการเชื่อมต่อแบบ Real-time
                </p>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-200 mb-4 shadow-sm">
                <div className="flex items-start gap-3">
                  <GitBranch className="h-8 w-8 text-blue-700 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-blue-900 text-lg mb-2">🎯 GitLab เป็นแกนหลัก (Core System)</h4>
                    <p className="text-blue-800 mb-3">
                      ProjectFlow ใช้ <strong>GitLab CE</strong> เป็นระบบหลักในการจัดเก็บและจัดการข้อมูลทั้งหมด:
                    </p>
                    <ul className="space-y-2 text-sm text-blue-900">
                      <li className="flex items-start gap-2">
                        <span className="bg-blue-600 text-white px-2 py-0.5 rounded text-xs font-bold mt-0.5">REQ</span>
                        <span><strong>Requirements</strong> → จัดเก็บเป็น GitLab Issues พร้อม label "requirement"</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="bg-emerald-600 text-white px-2 py-0.5 rounded text-xs font-bold mt-0.5">TASK</span>
                        <span><strong>Tasks</strong> → สร้างเป็น GitLab Issues พร้อม Milestone และ Assignee</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="bg-indigo-600 text-white px-2 py-0.5 rounded text-xs font-bold mt-0.5">ASSIGN</span>
                        <span><strong>Assignments</strong> → มอบหมายงานผ่าน GitLab Assignee และ Due Date</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="bg-amber-600 text-white px-2 py-0.5 rounded text-xs font-bold mt-0.5">SYNC</span>
                        <span><strong>Real-time Sync</strong> → อัพเดทสถานะอัตโนมัติจาก GitLab</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-5 rounded-xl border border-emerald-200 shadow-sm">
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="h-6 w-6 text-emerald-600" />
                    <h4 className="font-bold text-gray-900">ประโยชน์ที่ได้รับ</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span><strong>ลดความซ้ำซ้อน</strong> ระหว่าง Requirements, Tasks และ Tests ด้วยการเชื่อมโยงผ่าน GitLab</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span><strong>เพิ่มความชัดเจน</strong> ด้วย Acceptance Criteria ที่เชื่อมโยงกับ Requirements และ Test Cases</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span><strong>Traceability</strong> ติดตามได้ว่า Requirement ไหนถูกแปลงเป็น Task และ Test อะไรบ้าง</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span><strong>ลดเวลาวางแผน 60%</strong> ด้วย AI Task Generation และ Single Source of Truth</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-5 rounded-xl border border-blue-200 shadow-sm">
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
                <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-5 rounded-xl border border-indigo-200 text-center shadow-sm hover:shadow-md transition-shadow">
                  <Sparkles className="h-10 w-10 text-indigo-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-gray-900 mb-1">AI-Powered</h3>
                  <p className="text-sm text-gray-600">สร้าง Tasks และประมาณการอัตโนมัติ</p>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-5 rounded-xl border border-blue-200 text-center shadow-sm hover:shadow-md transition-shadow">
                  <GitBranch className="h-10 w-10 text-blue-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-gray-900 mb-1">GitLab Integration</h3>
                  <p className="text-sm text-gray-600">เชื่อมต่อกับ GitLab CE แบบ Seamless</p>
                </div>
                <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-5 rounded-xl border border-emerald-200 text-center shadow-sm hover:shadow-md transition-shadow">
                  <BarChart3 className="h-10 w-10 text-emerald-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-gray-900 mb-1">Real-time Monitoring</h3>
                  <p className="text-sm text-gray-600">ติดตามความคืบหน้าแบบ Real-time</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Workflow */}
          <Card className="border border-slate-200 shadow-xl bg-white">
            <CardHeader className="bg-gradient-to-r from-slate-50 to-indigo-50 border-b">
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Workflow className="h-6 w-6 text-indigo-600" />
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
                  title: 'สร้าง Tasks ด้วย AI → GitLab',
                  role: 'PM',
                  desc: 'ใช้ AI สร้าง Tasks อัตโนมัติและ Submit ไปยัง GitLab',
                  details: 'PM ใช้ AI Task Generator เพื่อสร้าง Tasks จาก Requirements โดยอัตโนมัติ พร้อมประมาณการเวลา จากนั้น Submit ไปยัง GitLab เพื่อสร้าง Issues และ Milestones',
                  steps: [
                    'ใส่ Requirements ที่ต้องการพัฒนา',
                    'กำหนด Sprint Start Date และ Duration',
                    'AI สร้าง Tasks พร้อมประมาณการ',
                    'ปรับแต่งแบบ Iterative',
                    '✅ Submit to GitLab → สร้าง Issues + Milestones + Assignees'
                  ]
                },
                {
                  num: 3,
                  color: 'green',
                  title: 'ขั้นตอนดำเนินการ (Execution) บน GitLab',
                  role: 'Development Team',
                  desc: 'ทำงานตาม GitLab Issues และอัพเดทสถานะ',
                  details: 'ทีมพัฒนาทำงานตาม GitLab Issues ที่ได้รับมอบหมาย อัพเดทสถานะผ่าน GitLab และระบบจะ Sync อัตโนมัติ',
                  items: [
                    { icon: ListTodo, title: 'Tasks (GitLab Issues)', desc: 'ทำงานและอัพเดทสถานะใน GitLab' },
                    { icon: Calendar, title: 'Gantt Chart', desc: 'แสดง Timeline จาก GitLab Milestones' },
                    { icon: CheckSquare, title: 'Acceptance', desc: 'ติดตาม Acceptance Criteria จาก Issues' }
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
          <Card className="border border-slate-200 shadow-xl bg-white">
            <CardHeader className="bg-gradient-to-r from-slate-50 to-emerald-50 border-b">
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Sparkles className="h-6 w-6 text-emerald-600" />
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
                    title: 'GitLab Integration (Core)',
                    desc: 'GitLab CE เป็นแกนหลักในการจัดเก็บ Requirements, Tasks และ Assignments แบบ Real-time',
                    benefits: ['Requirements → GitLab Issues (label: requirement)', 'Tasks → GitLab Issues + Milestones', 'Auto-sync Status จาก GitLab', 'Link กับ Merge Requests และ Commits']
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
          <Card className="border border-slate-200 shadow-xl bg-white">
            <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 border-b">
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Zap className="h-6 w-6 text-blue-600" />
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
                  title: 'สร้าง Tasks ด้วย AI และ Submit to GitLab',
                  desc: 'ใช้ AI Task Generator ในหน้า Tasks เพื่อสร้าง Tasks จาก Requirements อัตโนมัติ แล้ว Submit ไปยัง GitLab',
                  details: ['คลิก Generate with AI', 'Copy Requirements จากหน้า Requirements', 'กำหนด Sprint Start Date และ Duration', 'Review Tasks ที่ AI สร้างให้', '✅ Submit to GitLab → สร้าง Issues, Milestones, Assignees']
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
          <Card className="border border-slate-200 shadow-xl bg-white">
            <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100 border-b">
              <CardTitle className="flex items-center gap-2 text-2xl">
                <BookOpen className="h-6 w-6 text-slate-600" />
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
