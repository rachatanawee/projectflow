'use client'

import { useState, useEffect } from 'react'
import { Search, FileText, ListTodo, Users, Settings, Calendar, DollarSign, AlertTriangle } from 'lucide-react'
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from './ui/command'
import { useParams, useRouter } from 'next/navigation'

interface SearchItem {
  id: string
  title: string
  description: string
  href: string
  icon: any
  category: string
}

export function QuickSearch() {
  const [open, setOpen] = useState(false)
  const params = useParams()
  const router = useRouter()
  const locale = params.locale as string
  const projectId = params.id as string

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }

    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [])

  const searchItems: SearchItem[] = projectId ? [
    // Planning
    { id: 'requirements', title: 'Requirements', description: 'Manage project requirements', href: `/${locale}/projects/${projectId}/requirements`, icon: FileText, category: 'Planning' },
    { id: 'epics', title: 'Epics', description: 'View and manage epics', href: `/${locale}/projects/${projectId}/epics`, icon: FileText, category: 'Planning' },
    
    // Execution
    { id: 'tasks', title: 'Tasks', description: 'View and manage tasks', href: `/${locale}/projects/${projectId}/tasks`, icon: ListTodo, category: 'Execution' },
    { id: 'gantt', title: 'Gantt Chart', description: 'View project timeline', href: `/${locale}/projects/${projectId}/gantt`, icon: Calendar, category: 'Execution' },
    
    // Monitoring
    { id: 'dashboard', title: 'Dashboard', description: 'Project overview', href: `/${locale}/projects/${projectId}/dashboard`, icon: Settings, category: 'Monitoring' },
    { id: 'costs', title: 'Costs', description: 'Track project costs', href: `/${locale}/projects/${projectId}/costs`, icon: DollarSign, category: 'Monitoring' },
    { id: 'risks', title: 'Risks', description: 'Manage project risks', href: `/${locale}/projects/${projectId}/risks`, icon: AlertTriangle, category: 'Monitoring' },
    
    // Team
    { id: 'team', title: 'Team', description: 'Manage team members', href: `/${locale}/projects/${projectId}/team`, icon: Users, category: 'Team' },
    { id: 'settings', title: 'Settings', description: 'Project settings', href: `/${locale}/projects/${projectId}/settings`, icon: Settings, category: 'Settings' },
  ] : []

  const handleSelect = (href: string) => {
    router.push(href)
    setOpen(false)
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors w-full"
      >
        <Search className="h-4 w-4" />
        <span>Quick search...</span>
        <kbd className="ml-auto pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-gray-100 px-1.5 font-mono text-[10px] font-medium text-gray-600">
          <span className="text-xs">⌘</span>K
        </kbd>
      </button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type to search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          {['Planning', 'Execution', 'Monitoring', 'Team', 'Settings'].map((category) => {
            const items = searchItems.filter(item => item.category === category)
            if (items.length === 0) return null

            return (
              <CommandGroup key={category} heading={category}>
                {items.map((item) => {
                  const Icon = item.icon
                  return (
                    <CommandItem
                      key={item.id}
                      value={item.title}
                      onSelect={() => handleSelect(item.href)}
                    >
                      <Icon className="mr-2 h-4 w-4" />
                      <div className="flex flex-col">
                        <span>{item.title}</span>
                        <span className="text-xs text-gray-500">{item.description}</span>
                      </div>
                    </CommandItem>
                  )
                })}
              </CommandGroup>
            )
          })}
        </CommandList>
      </CommandDialog>
    </>
  )
}
