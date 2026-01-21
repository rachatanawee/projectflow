'use client'

import { ChevronRight, Home } from 'lucide-react'
import Link from 'next/link'
import { useParams, usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

interface BreadcrumbItem {
  label: string
  href: string
}

export function Breadcrumbs() {
  const params = useParams()
  const pathname = usePathname()
  const locale = params.locale as string
  const projectId = params.id as string
  const [projectName, setProjectName] = useState<string>('')

  useEffect(() => {
    // Load project name from mock data
    if (projectId) {
      const mockProjects = [
        { id: '1', name: 'E-Commerce Platform' },
        { id: '2', name: 'Warehouse Management System' },
        { id: '3', name: 'API Gateway' }
      ]
      const project = mockProjects.find(p => p.id === projectId)
      if (project) {
        setProjectName(project.name)
      }
    }
  }, [projectId])

  const getBreadcrumbs = (): BreadcrumbItem[] => {
    const breadcrumbs: BreadcrumbItem[] = []

    // Always start with Projects
    breadcrumbs.push({
      label: 'Projects',
      href: `/${locale}/projects`
    })

    // If we're in a project, add project name
    if (projectId && projectName) {
      // Add current page
      const pathParts = pathname.split('/').filter(Boolean)
      const lastPart = pathParts[pathParts.length - 1]
      
      const pageNames: Record<string, string> = {
        'dashboard': 'Dashboard',
        'tasks': 'Tasks',
        'gantt': 'Gantt Chart',
        'requirements': 'Requirements',
        'epics': 'Epics',
        'costs': 'Costs',
        'risks': 'Risks',
        'team': 'Team',
        'settings': 'Settings',
        'ai': 'AI Tools',
        'acceptance': 'Acceptance',
        'traceability': 'Traceability',
        'workload': 'Workload'
      }

      // If we're on dashboard, just show project name
      if (lastPart === 'dashboard') {
        breadcrumbs.push({
          label: projectName,
          href: `/${locale}/projects/${projectId}/dashboard`
        })
      } else {
        // Otherwise show project name as link and current page
        breadcrumbs.push({
          label: projectName,
          href: `/${locale}/projects/${projectId}/dashboard`
        })
        
        if (lastPart && pageNames[lastPart]) {
          breadcrumbs.push({
            label: pageNames[lastPart],
            href: pathname
          })
        }
      }
    }

    return breadcrumbs
  }

  const breadcrumbs = getBreadcrumbs()

  if (breadcrumbs.length <= 1) {
    return null
  }

  return (
    <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
      <Link 
        href={`/${locale}/projects`}
        className="hover:text-gray-900 transition-colors"
      >
        <Home className="h-4 w-4" />
      </Link>
      {breadcrumbs.map((item, index) => (
        <div key={`${item.href}-${index}`} className="flex items-center space-x-2">
          <ChevronRight className="h-4 w-4 text-gray-400" />
          {index === breadcrumbs.length - 1 ? (
            <span className="font-medium text-gray-900">{item.label}</span>
          ) : (
            <Link 
              href={item.href}
              className="hover:text-gray-900 transition-colors"
            >
              {item.label}
            </Link>
          )}
        </div>
      ))}
    </nav>
  )
}
