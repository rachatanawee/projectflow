'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  GitBranch, Users, DollarSign, AlertTriangle, 
  CheckCircle2, Clock, RefreshCw, Printer, Brain, TrendingUp, AlertCircle, Code2, FileCode, Bug, TrendingDown, Wallet
} from 'lucide-react'
import { mockProjectsAPI, mockTasksAPI, mockChartData, type MockProject, type MockTask } from '@/lib/mock-data'
import { ProjectLayout } from '@/components/project-layout'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

export default function ProjectDashboardPage() {
  const params = useParams()
  const router = useRouter()
  const projectId = params.id as string
  
  const [project] = useState<MockProject | null>(mockProjectsAPI.getSync(projectId))
  const [tasks] = useState<MockTask[]>(mockTasksAPI.listSync(projectId))

  if (!project) {
    return (
      <ProjectLayout projectId={projectId}>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Project not found</h2>
            <Button onClick={() => router.push('/en/projects')}>Back to Projects</Button>
          </div>
        </div>
      </ProjectLayout>
    )
  }

  const taskStats = {
    total: tasks.length,
    done: tasks.filter(t => t.status === 'done').length,
    inProgress: tasks.filter(t => t.status === 'in_progress').length,
    todo: tasks.filter(t => t.status === 'todo').length,
    blocked: tasks.filter(t => t.status === 'blocked').length
  }

  const budgetPercentage = Math.round((project.spent / project.budget) * 100)
  
  const workloadData = projectId === '2' ? [
    { name: 'Diana Prince', tasks: 8, hours: 64 },
    { name: 'Clark Kent', tasks: 6, hours: 48 },
    { name: 'Barry Allen', tasks: 8, hours: 64 },
    { name: 'Hal Jordan', tasks: 5, hours: 40 },
    { name: 'Oliver Queen', tasks: 4, hours: 32 },
  ] : mockChartData.workloadDistribution()
  
  // Generate stable burndown data without random values
  const burndownData = projectId === '2' ? (() => {
    const data = []
    for (let i = 0; i <= 40; i++) {
      data.push({
        day: i,
        ideal: 35 - (i * 0.875),
        actual: 35 - (i * 0.8) + (i % 3 === 0 ? 1 : i % 5 === 0 ? -1 : 0)
      })
    }
    return data
  })() : mockChartData.burndownChart()
  
  const costData = projectId === '2' ? [
    { month: 'Jan', estimated: 400000, actual: 380000 },
    { month: 'Feb', estimated: 800000, actual: 800000 },
    { month: 'Mar', estimated: 1200000, actual: 1150000 },
    { month: 'Apr', estimated: 1600000, actual: 1580000 },
    { month: 'May', estimated: 2000000, actual: 1950000 },
    { month: 'Jun', estimated: 2400000, actual: 2300000 },
  ] : mockChartData.costTrends()
  
  const taskStatusData = [
    { name: 'Done', value: taskStats.done, color: '#10b981' },
    { name: 'In Progress', value: taskStats.inProgress, color: '#3b82f6' },
    { name: 'To Do', value: taskStats.todo, color: '#6b7280' },
    { name: 'Blocked', value: taskStats.blocked, color: '#ef4444' },
  ].filter(item => item.value > 0)

  return (
    <ProjectLayout projectId={projectId}>
      <div className="p-6">
        {/* Header */}
        <div className="bg-white border-b mb-6 -m-6 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-purple-100 p-2 rounded-lg">
                <GitBranch className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{project.name}</h1>
                <p className="text-sm text-gray-600">{project.description}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => router.push(`/${params.locale}/projects/${projectId}/dashboard/report`)}
              >
                <Printer className="h-4 w-4 mr-2" />
                Print Report
              </Button>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Tasks</CardTitle>
              <GitBranch className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{taskStats.total}</div>
              <p className="text-xs text-gray-600 mt-1">{taskStats.done} completed</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">In Progress</CardTitle>
              <Clock className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{taskStats.inProgress}</div>
              <p className="text-xs text-gray-600 mt-1">{taskStats.todo} in backlog</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Budget Used</CardTitle>
              <DollarSign className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{budgetPercentage}%</div>
              <p className="text-xs text-gray-600 mt-1">
                ฿{project.spent.toLocaleString()} / ฿{project.budget.toLocaleString()}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Team Members</CardTitle>
              <Users className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{project.members}</div>
              <p className="text-xs text-gray-600 mt-1">Active contributors</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* AI Insights Card */}
          <Card className="lg:col-span-2 border-purple-200 bg-gradient-to-br from-purple-50 to-white">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-purple-600" />
                <CardTitle>AI Project Insights</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="bg-white p-4 rounded-lg border border-purple-100">
                  <div className="flex items-start gap-3">
                    <TrendingUp className="h-5 w-5 text-green-600 mt-1" />
                    <div>
                      <h4 className="font-semibold text-sm mb-1">Project Health: Good</h4>
                      <p className="text-xs text-gray-600">On track with {Math.round((taskStats.done / taskStats.total) * 100)}% completion. Budget utilization is healthy at {budgetPercentage}%.</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-lg border border-purple-100">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-amber-600 mt-1" />
                    <div>
                      <h4 className="font-semibold text-sm mb-1">Bottleneck Detected</h4>
                      <p className="text-xs text-gray-600">{taskStats.blocked} blocked tasks may delay sprint. Consider resource reallocation.</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-lg border border-purple-100">
                  <div className="flex items-start gap-3">
                    <Brain className="h-5 w-5 text-purple-600 mt-1" />
                    <div>
                      <h4 className="font-semibold text-sm mb-1">Recommendation</h4>
                      <p className="text-xs text-gray-600">Team velocity is {taskStats.inProgress > 5 ? 'high' : 'moderate'}. Consider adding {taskStats.todo > 10 ? 'more resources' : 'buffer time'} for upcoming sprint.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Code Analysis Section */}
              <div className="bg-white p-4 rounded-lg border border-purple-100">
                <div className="flex items-center gap-2 mb-3">
                  <Code2 className="h-5 w-5 text-purple-600" />
                  <h4 className="font-semibold text-sm">AI Code Analysis</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-600">Code Quality</span>
                      <span className="text-xs font-semibold text-green-600">A</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div className="bg-green-500 h-1.5 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                    <p className="text-xs text-gray-500">85% maintainability score</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-600">Test Coverage</span>
                      <span className="text-xs font-semibold text-blue-600">72%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '72%' }}></div>
                    </div>
                    <p className="text-xs text-gray-500">Target: 80% coverage</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-600">Technical Debt</span>
                      <span className="text-xs font-semibold text-amber-600">Low</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: '25%' }}></div>
                    </div>
                    <p className="text-xs text-gray-500">~12 hours to resolve</p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <FileCode className="h-4 w-4 text-gray-600" />
                      <span className="text-xs text-gray-600">Files</span>
                    </div>
                    <p className="text-lg font-bold text-gray-900">247</p>
                  </div>
                  <div>
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Code2 className="h-4 w-4 text-gray-600" />
                      <span className="text-xs text-gray-600">Lines</span>
                    </div>
                    <p className="text-lg font-bold text-gray-900">18.5K</p>
                  </div>
                  <div>
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Bug className="h-4 w-4 text-red-600" />
                      <span className="text-xs text-gray-600">Issues</span>
                    </div>
                    <p className="text-lg font-bold text-red-600">3</p>
                  </div>
                </div>
              </div>
              
              {/* Cost Analysis Section */}
              <div className="bg-white p-4 rounded-lg border border-purple-100 mt-4">
                <div className="flex items-center gap-2 mb-3">
                  <Wallet className="h-5 w-5 text-purple-600" />
                  <h4 className="font-semibold text-sm">AI Cost Analysis</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-600">Budget Health</span>
                      <span className={`text-xs font-semibold ${
                        budgetPercentage > 90 ? 'text-red-600' : 
                        budgetPercentage > 75 ? 'text-amber-600' : 
                        'text-green-600'
                      }`}>
                        {budgetPercentage > 90 ? 'Critical' : budgetPercentage > 75 ? 'Warning' : 'Healthy'}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div className={`h-1.5 rounded-full ${
                        budgetPercentage > 90 ? 'bg-red-500' : 
                        budgetPercentage > 75 ? 'bg-amber-500' : 
                        'bg-green-500'
                      }`} style={{ width: `${budgetPercentage}%` }}></div>
                    </div>
                    <p className="text-xs text-gray-500">฿{project.spent.toLocaleString()} / ฿{project.budget.toLocaleString()}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-600">Burn Rate</span>
                      <span className="text-xs font-semibold text-blue-600">฿{Math.round(project.spent / 6).toLocaleString()}/mo</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '65%' }}></div>
                    </div>
                    <p className="text-xs text-gray-500">Avg monthly spending</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-600">Cost Efficiency</span>
                      <span className="text-xs font-semibold text-green-600">Good</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div className="bg-green-500 h-1.5 rounded-full" style={{ width: '78%' }}></div>
                    </div>
                    <p className="text-xs text-gray-500">฿{Math.round(project.spent / taskStats.done).toLocaleString()} per task</p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <DollarSign className="h-4 w-4 text-gray-600" />
                      <span className="text-xs text-gray-600">Remaining</span>
                    </div>
                    <p className="text-lg font-bold text-gray-900">฿{(project.budget - project.spent).toLocaleString()}</p>
                  </div>
                  <div>
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <TrendingDown className="h-4 w-4 text-green-600" />
                      <span className="text-xs text-gray-600">Saved</span>
                    </div>
                    <p className="text-lg font-bold text-green-600">฿{Math.round((project.budget * 0.05)).toLocaleString()}</p>
                  </div>
                  <div>
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <TrendingUp className="h-4 w-4 text-blue-600" />
                      <span className="text-xs text-gray-600">Projected</span>
                    </div>
                    <p className="text-lg font-bold text-blue-600">฿{Math.round(project.spent * 1.15).toLocaleString()}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Task Status Pie Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Task Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={taskStatusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {taskStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Workload Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Team Workload</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={workloadData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="tasks" fill="#8b5cf6" name="Tasks" />
                  <Bar dataKey="hours" fill="#3b82f6" name="Hours" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Burndown Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Sprint Burndown</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={burndownData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" label={{ value: 'Days', position: 'insideBottom', offset: -5 }} />
                  <YAxis label={{ value: 'Tasks Remaining', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="ideal" stroke="#6b7280" strokeDasharray="5 5" name="Ideal" />
                  <Line type="monotone" dataKey="actual" stroke="#8b5cf6" strokeWidth={2} name="Actual" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Cost Trends */}
          <Card>
            <CardHeader>
              <CardTitle>Cost Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={costData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value: number) => `฿${value.toLocaleString()}`} />
                  <Legend />
                  <Line type="monotone" dataKey="estimated" stroke="#6b7280" strokeDasharray="5 5" name="Estimated" />
                  <Line type="monotone" dataKey="actual" stroke="#10b981" strokeWidth={2} name="Actual" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="bg-green-100 p-2 rounded-full">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Task completed</p>
                  <p className="text-xs text-gray-600">Setup Authentication System</p>
                  <p className="text-xs text-gray-400 mt-1">2 hours ago</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-blue-100 p-2 rounded-full">
                  <Clock className="h-4 w-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Task started</p>
                  <p className="text-xs text-gray-600">Design Dashboard UI</p>
                  <p className="text-xs text-gray-400 mt-1">5 hours ago</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-purple-100 p-2 rounded-full">
                  <Users className="h-4 w-4 text-purple-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Member added</p>
                  <p className="text-xs text-gray-600">Barry Allen joined the team</p>
                  <p className="text-xs text-gray-400 mt-1">1 day ago</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => router.push(`/${params.locale}/projects/${projectId}/tasks`)}>
                <GitBranch className="h-5 w-5" />
                <span className="text-sm">View Tasks</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => router.push(`/${params.locale}/projects/${projectId}/team`)}>
                <Users className="h-5 w-5" />
                <span className="text-sm">Team</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => router.push(`/${params.locale}/projects/${projectId}/costs`)}>
                <DollarSign className="h-5 w-5" />
                <span className="text-sm">Costs</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => router.push(`/${params.locale}/projects/${projectId}/risks`)}>
                <AlertTriangle className="h-5 w-5" />
                <span className="text-sm">Risks</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </ProjectLayout>
  )
}
