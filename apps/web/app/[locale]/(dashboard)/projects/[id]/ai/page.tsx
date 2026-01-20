'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ProjectLayout } from '@/components/project-layout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Sparkles, FileText, GitBranch, TestTube, MessageSquare } from 'lucide-react'

export default function AIToolsPage() {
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

  const aiTools = [
    {
      icon: GitBranch,
      title: 'Task Generation',
      description: 'Generate tasks from requirements using AI',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: FileText,
      title: 'Diagram Generator',
      description: 'Create Mermaid diagrams automatically',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      icon: TestTube,
      title: 'Test Scenarios',
      description: 'Generate BDD test scenarios',
      color: 'bg-green-100 text-green-600'
    },
    {
      icon: MessageSquare,
      title: 'Meeting to Tasks',
      description: 'Convert meeting notes to action items',
      color: 'bg-orange-100 text-orange-600'
    }
  ]

  if (isLoading) {
    return (
      <ProjectLayout projectId={projectId}>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading AI tools...</p>
          </div>
        </div>
      </ProjectLayout>
    )
  }

  return (
    <ProjectLayout projectId={projectId}>
      <div className="p-6">
        <div className="bg-white border-b mb-6 -m-6 p-6">
          <div className="flex items-center gap-3">
            <Sparkles className="h-8 w-8 text-purple-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">AI Tools</h1>
              <p className="text-sm text-gray-600">Boost productivity with AI-powered features</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {aiTools.map((tool, idx) => {
            const Icon = tool.icon
            return (
              <Card key={idx} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg ${tool.color} flex items-center justify-center mb-3`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle>{tool.title}</CardTitle>
                  <CardDescription>{tool.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-purple-600 hover:bg-purple-700">
                    <Sparkles className="h-4 w-4 mr-2" />
                    Launch Tool
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </ProjectLayout>
  )
}
