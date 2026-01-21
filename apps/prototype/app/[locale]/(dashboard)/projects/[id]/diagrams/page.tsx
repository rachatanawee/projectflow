'use client'

import { useState, useEffect, useRef } from 'react'
import { useParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { ProjectLayout } from '@/components/project-layout'
import { Network, Download, Maximize2, Copy, Check, Sparkles, Edit, Save, X } from 'lucide-react'
import mermaid from 'mermaid'
import { toast } from 'sonner'

export default function SequenceDiagramsPage() {
  const params = useParams()
  const projectId = params.id as string
  const [copied, setCopied] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editCode, setEditCode] = useState('')
  const [regenerating, setRegenerating] = useState<string | null>(null)
  const initialized = useRef(false)

  useEffect(() => {
    if (!initialized.current) {
      mermaid.initialize({ 
        startOnLoad: true,
        theme: 'default',
        securityLevel: 'loose',
      })
      initialized.current = true
    }
    mermaid.contentLoaded()
  }, [editingId])

  const [diagrams, setDiagrams] = useState([
    {
      id: 'login',
      title: 'User Authentication Flow',
      requirement: 'REQ-001: User Login',
      requirementDetail: 'System shall allow users to authenticate using email and password. Upon successful authentication, system shall generate JWT token and redirect to dashboard.',
      mermaid: `sequenceDiagram
    participant U as User
    participant F as Frontend
    participant A as API Gateway
    participant Auth as Auth Service
    participant DB as Database
    
    U->>F: Enter credentials
    F->>A: POST /api/auth/login
    A->>Auth: Validate credentials
    Auth->>DB: Query user
    DB-->>Auth: User data
    Auth->>Auth: Generate JWT
    Auth-->>A: Token + User info
    A-->>F: 200 OK + Token
    F->>F: Store token
    F-->>U: Redirect to dashboard`
    },
    {
      id: 'receive',
      title: 'Goods Receiving Process',
      requirement: 'REQ-WMS-002: Receive Goods',
      requirementDetail: 'System shall allow warehouse staff to receive goods by scanning PO barcode, verify items, enter quantities, and update inventory in real-time.',
      mermaid: `sequenceDiagram
    participant W as Warehouse Staff
    participant M as Mobile App
    participant API as WMS API
    participant DB as Database
    participant N as Notification Service
    
    W->>M: Scan PO barcode
    M->>API: GET /api/po/{id}
    API->>DB: Fetch PO details
    DB-->>API: PO data
    API-->>M: Display PO items
    W->>M: Scan item barcode
    M->>M: Verify item
    W->>M: Enter quantity
    M->>API: POST /api/receive
    API->>DB: Update inventory
    API->>DB: Create receive record
    DB-->>API: Success
    API->>N: Send notification
    API-->>M: 200 OK
    M-->>W: Show success`
    },
    {
      id: 'picking',
      title: 'Order Picking Flow',
      requirement: 'REQ-WMS-003: Pick Items',
      requirementDetail: 'System shall optimize picking routes, guide pickers to locations, verify scanned items, and track picking progress in real-time.',
      mermaid: `sequenceDiagram
Picker->>MobileApp: Start picking
MobileApp->>API: GET pick list
API->>Database: Get orders
Database-->>API: Order data
API-->>MobileApp: Pick list
MobileApp->>Picker: Show items
Picker->>MobileApp: Scan item
MobileApp->>API: Confirm pick
API->>Database: Update status
Database-->>API: Success
API-->>MobileApp: Complete
MobileApp-->>Picker: Show summary`
    },
    {
      id: 'transfer',
      title: 'Stock Transfer Between Locations',
      requirement: 'REQ-WMS-004: Transfer Stock',
      requirementDetail: 'System shall allow users to transfer stock between locations with validation, reservation, audit logging, and automatic inventory updates.',
      mermaid: `sequenceDiagram
    participant U as User
    participant W as Web App
    participant API as WMS API
    participant DB as Database
    participant Audit as Audit Log
    
    U->>W: Create transfer request
    W->>API: POST /api/transfer
    API->>DB: Check source stock
    alt Stock available
        API->>DB: Reserve stock
        API->>DB: Create transfer
        API->>Audit: Log transfer
        API-->>W: 201 Created
        W-->>U: Transfer created
    else Insufficient stock
        API-->>W: 400 Error
        W-->>U: Show error
    end
    
    U->>W: Confirm transfer
    W->>API: PUT /api/transfer/{id}/confirm
    API->>DB: Update source location
    API->>DB: Update dest location
    API->>Audit: Log completion
    API-->>W: 200 OK
    W-->>U: Transfer complete`
    },
    {
      id: 'inventory',
      title: 'Inventory Count Process',
      requirement: 'REQ-WMS-005: Inventory Count',
      requirementDetail: 'System shall support cycle counting with task assignment, mobile scanning, variance calculation, and supervisor approval for inventory adjustments.',
      mermaid: `sequenceDiagram
    participant S as Supervisor
    participant W as Web App
    participant M as Mobile App
    participant API as WMS API
    participant DB as Database
    
    S->>W: Create count task
    W->>API: POST /api/count-task
    API->>DB: Create task
    API->>DB: Assign to staff
    API-->>W: Task created
    
    M->>API: GET /api/my-tasks
    API-->>M: Count tasks
    
    loop For each location
        M->>M: Scan location
        M->>M: Scan items
        M->>M: Enter count
        M->>API: POST /api/count-record
        API->>DB: Save count
    end
    
    S->>W: Review counts
    W->>API: GET /api/count-variance
    API->>DB: Calculate variance
    API-->>W: Variance report
    S->>W: Approve adjustment
    W->>API: POST /api/adjust-inventory
    API->>DB: Update inventory
    API-->>W: Adjustment complete`
    }
  ])

  const handleRegenerate = async (id: string, requirement: string) => {
    setRegenerating(id)
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const newCode = `sequenceDiagram
User->>System: Request
System->>Database: Query
Database-->>System: Data
System-->>User: Response`
    
    setDiagrams(diagrams.map(d => 
      d.id === id ? { ...d, mermaid: newCode } : d
    ))
    setRegenerating(null)
    toast.success('Diagram regenerated by AI')
    
    setTimeout(() => {
      mermaid.contentLoaded()
    }, 100)
  }

  const handleEdit = (id: string, code: string) => {
    setEditingId(id)
    setEditCode(code)
  }

  const handleSave = (id: string) => {
    setDiagrams(diagrams.map(d => 
      d.id === id ? { ...d, mermaid: editCode } : d
    ))
    setEditingId(null)
    toast.success('Diagram updated')
    
    setTimeout(() => {
      mermaid.contentLoaded()
    }, 100)
  }

  const handleCancel = () => {
    setEditingId(null)
    setEditCode('')
  }

  const copyMermaid = (id: string, code: string) => {
    navigator.clipboard.writeText(code)
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <ProjectLayout projectId={projectId}>
      <div className="p-6">
        <div className="bg-white border-b mb-6 -m-6 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-purple-100 p-2 rounded-lg">
                <Network className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Sequence Diagrams</h1>
                <p className="text-sm text-gray-600">WMS Requirements Flow Diagrams</p>
              </div>
            </div>
            <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
              {diagrams.length} Diagrams
            </Badge>
          </div>
        </div>

        <div className="space-y-6">
          {diagrams.map((diagram) => (
            <Card key={diagram.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg">{diagram.title}</CardTitle>
                    <details className="mt-2">
                      <summary className="text-sm text-purple-600 cursor-pointer hover:text-purple-700">
                        {diagram.requirement}
                      </summary>
                      <div className="mt-2 p-3 bg-purple-50 border border-purple-100 rounded text-sm text-gray-700">
                        {diagram.requirementDetail}
                      </div>
                    </details>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleRegenerate(diagram.id, diagram.requirement)}
                      disabled={regenerating === diagram.id || editingId === diagram.id}
                    >
                      <Sparkles className="h-4 w-4 mr-1" />
                      {regenerating === diagram.id ? 'Generating...' : 'AI Regenerate'}
                    </Button>
                    {editingId === diagram.id ? (
                      <>
                        <Button
                          variant="default"
                          size="sm"
                          onClick={() => handleSave(diagram.id)}
                        >
                          <Save className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleCancel}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(diagram.id, diagram.mermaid)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyMermaid(diagram.id, diagram.mermaid)}
                    >
                      {copied === diagram.id ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Maximize2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {editingId === diagram.id ? (
                  <div className="space-y-4">
                    <Textarea
                      value={editCode}
                      onChange={(e) => setEditCode(e.target.value)}
                      className="font-mono text-sm min-h-[400px]"
                      placeholder="Edit Mermaid code..."
                    />
                  </div>
                ) : (
                  <>
                    <div className="bg-white border border-gray-200 rounded-lg p-6 mb-4">
                      <div className="mermaid" key={diagram.id}>
                        {diagram.mermaid}
                      </div>
                    </div>
                    <details>
                      <summary className="cursor-pointer text-sm text-gray-600 hover:text-gray-900 mb-2">View Mermaid Code</summary>
                      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mt-2">
                        <pre className="text-xs overflow-x-auto">
                          <code>{diagram.mermaid}</code>
                        </pre>
                      </div>
                    </details>
                  </>
                )}
                <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
                  <Network className="h-4 w-4" />
                  <span>Mermaid Diagram - Copy code to visualize in Mermaid Live Editor</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-6 border-blue-200 bg-blue-50">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <Network className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <h3 className="font-semibold text-blue-900 mb-1">How to View Diagrams</h3>
                <p className="text-sm text-blue-800 mb-2">
                  Copy the Mermaid code and paste it into one of these tools:
                </p>
                <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
                  <li><a href="https://mermaid.live" target="_blank" rel="noopener noreferrer" className="underline">Mermaid Live Editor</a></li>
                  <li>VS Code with Mermaid extension</li>
                  <li>GitHub/GitLab markdown (supports Mermaid natively)</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </ProjectLayout>
  )
}
