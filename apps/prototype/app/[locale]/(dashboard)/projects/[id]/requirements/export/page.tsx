'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ProjectLayout } from '@/components/project-layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft, ArrowRight, FileText, Download, 
  CheckCircle2, Settings, Eye, Loader2 
} from 'lucide-react'
import { toast } from 'sonner'

interface Requirement {
  id: string
  title: string
  description: string
  priority: 'must' | 'should' | 'could' | 'wont'
  category: 'functional' | 'non-functional' | 'technical' | 'business'
  epic?: string
  acceptanceCriteria?: string[]
}

export default function ExportSRSPage() {
  const params = useParams()
  const router = useRouter()
  const projectId = params.id as string
  const locale = params.locale as string

  const [currentStep, setCurrentStep] = useState(1)
  const [isExporting, setIsExporting] = useState(false)
  const [exportComplete, setExportComplete] = useState(false)

  // Document Information (Step 1)
  const [documentInfo, setDocumentInfo] = useState({
    documentTitle: 'Software Requirements Specification',
    projectName: projectId === '2' ? 'WMS System' : 'Project Requirements',
    version: '1.0',
    author: 'Project Team',
    date: new Date().toISOString().split('T')[0]
  })

  // Export Options (Step 2)
  const [exportOptions, setExportOptions] = useState({
    includeAcceptanceCriteria: true,
    includePriority: true,
    includeCategory: true,
    includeEpic: true,
    groupByEpic: true,
    includeTableOfContents: true,
    includeRevisionHistory: false
  })

  // Load requirements from localStorage or use mock data
  const [requirements, setRequirements] = useState<Requirement[]>([])

  const loadMockRequirements = () => {
    if (projectId === '2') {
      setRequirements([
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
        }
      ])
    } else {
      setRequirements([
        {
          id: 'req-1',
          title: 'User Authentication System',
          description: 'Users must be able to register, login, and logout securely',
          priority: 'must',
          category: 'functional',
          acceptanceCriteria: [
            'User can register with email and password',
            'User can login with valid credentials'
          ]
        }
      ])
    }
  }

  useEffect(() => {
    // Try to load requirements from localStorage
    const stored = localStorage.getItem(`requirements_${projectId}`)
    if (stored) {
      try {
        setRequirements(JSON.parse(stored))
      } catch {
        // Use mock data if parsing fails
        loadMockRequirements()
      }
    } else {
      loadMockRequirements()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId])

  const steps = [
    { num: 1, title: 'Document Info', icon: FileText },
    { num: 2, title: 'Export Options', icon: Settings },
    { num: 3, title: 'Preview', icon: Eye },
    { num: 4, title: 'Export', icon: Download }
  ]

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleExport = () => {
    setIsExporting(true)
    // Simulate export process
    setTimeout(() => {
      setIsExporting(false)
      setExportComplete(true)
      toast.success('SRS Document exported successfully!')
    }, 2500)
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

  const getCategoryColor = (category: string) => {
    const colors = {
      functional: 'bg-blue-100 text-blue-700',
      'non-functional': 'bg-purple-100 text-purple-700',
      technical: 'bg-green-100 text-green-700',
      business: 'bg-pink-100 text-pink-700'
    }
    return colors[category as keyof typeof colors]
  }

  return (
    <ProjectLayout projectId={projectId}>
      <div className="p-6 max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push(`/${locale}/projects/${projectId}/requirements`)}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Requirements
          </Button>
          <h1 className="text-2xl font-bold">Export SRS Document</h1>
          <p className="text-gray-600 mt-1">
            Create a Software Requirements Specification document from your requirements
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const Icon = step.icon
              const isActive = currentStep === step.num
              const isCompleted = currentStep > step.num
              
              return (
                <div key={step.num} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all ${
                        isCompleted
                          ? 'bg-green-500 border-green-500 text-white'
                          : isActive
                          ? 'bg-blue-500 border-blue-500 text-white'
                          : 'bg-white border-gray-300 text-gray-400'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="h-6 w-6" />
                      ) : (
                        <Icon className="h-6 w-6" />
                      )}
                    </div>
                    <span
                      className={`text-sm mt-2 font-medium ${
                        isActive ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-gray-500'
                      }`}
                    >
                      {step.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`h-0.5 flex-1 mx-2 transition-all ${
                        currentStep > step.num ? 'bg-green-500' : 'bg-gray-300'
                      }`}
                    />
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Step Content */}
        <Card className="border-2">
          <CardContent className="p-6">
            {/* Step 1: Document Information */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold mb-4">Document Information</h2>
                  <p className="text-sm text-gray-600 mb-6">
                    Enter the basic information for your SRS document
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="documentTitle">Document Title</Label>
                    <Input
                      id="documentTitle"
                      value={documentInfo.documentTitle}
                      onChange={(e) =>
                        setDocumentInfo({ ...documentInfo, documentTitle: e.target.value })
                      }
                      placeholder="Software Requirements Specification"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="projectName">Project Name</Label>
                    <Input
                      id="projectName"
                      value={documentInfo.projectName}
                      onChange={(e) =>
                        setDocumentInfo({ ...documentInfo, projectName: e.target.value })
                      }
                      placeholder="My Project"
                      className="mt-1"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="version">Version</Label>
                      <Input
                        id="version"
                        value={documentInfo.version}
                        onChange={(e) =>
                          setDocumentInfo({ ...documentInfo, version: e.target.value })
                        }
                        placeholder="1.0"
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="date">Date</Label>
                      <Input
                        id="date"
                        type="date"
                        value={documentInfo.date}
                        onChange={(e) =>
                          setDocumentInfo({ ...documentInfo, date: e.target.value })
                        }
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="author">Author / Team</Label>
                    <Input
                      id="author"
                      value={documentInfo.author}
                      onChange={(e) =>
                        setDocumentInfo({ ...documentInfo, author: e.target.value })
                      }
                      placeholder="Project Team"
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Export Options */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold mb-4">Export Options</h2>
                  <p className="text-sm text-gray-600 mb-6">
                    Choose what to include in your SRS document
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                    <Checkbox
                      id="includeAcceptanceCriteria"
                      checked={exportOptions.includeAcceptanceCriteria}
                      onCheckedChange={(checked) =>
                        setExportOptions({
                          ...exportOptions,
                          includeAcceptanceCriteria: checked as boolean
                        })
                      }
                    />
                    <div className="flex-1">
                      <Label htmlFor="includeAcceptanceCriteria" className="cursor-pointer">
                        Include Acceptance Criteria
                      </Label>
                      <p className="text-xs text-gray-500 mt-1">
                        Show acceptance criteria for each requirement
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                    <Checkbox
                      id="includePriority"
                      checked={exportOptions.includePriority}
                      onCheckedChange={(checked) =>
                        setExportOptions({ ...exportOptions, includePriority: checked as boolean })
                      }
                    />
                    <div className="flex-1">
                      <Label htmlFor="includePriority" className="cursor-pointer">
                        Include Priority
                      </Label>
                      <p className="text-xs text-gray-500 mt-1">
                        Show priority level (Must/Should/Could/Won't)
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                    <Checkbox
                      id="includeCategory"
                      checked={exportOptions.includeCategory}
                      onCheckedChange={(checked) =>
                        setExportOptions({ ...exportOptions, includeCategory: checked as boolean })
                      }
                    />
                    <div className="flex-1">
                      <Label htmlFor="includeCategory" className="cursor-pointer">
                        Include Category
                      </Label>
                      <p className="text-xs text-gray-500 mt-1">
                        Show requirement category (Functional/Non-functional/Technical/Business)
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                    <Checkbox
                      id="includeEpic"
                      checked={exportOptions.includeEpic}
                      onCheckedChange={(checked) =>
                        setExportOptions({ ...exportOptions, includeEpic: checked as boolean })
                      }
                    />
                    <div className="flex-1">
                      <Label htmlFor="includeEpic" className="cursor-pointer">
                        Include Epic
                      </Label>
                      <p className="text-xs text-gray-500 mt-1">
                        Show which epic each requirement belongs to
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                    <Checkbox
                      id="groupByEpic"
                      checked={exportOptions.groupByEpic}
                      onCheckedChange={(checked) =>
                        setExportOptions({ ...exportOptions, groupByEpic: checked as boolean })
                      }
                    />
                    <div className="flex-1">
                      <Label htmlFor="groupByEpic" className="cursor-pointer">
                        Group by Epic
                      </Label>
                      <p className="text-xs text-gray-500 mt-1">
                        Organize requirements by their epic
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                    <Checkbox
                      id="includeTableOfContents"
                      checked={exportOptions.includeTableOfContents}
                      onCheckedChange={(checked) =>
                        setExportOptions({
                          ...exportOptions,
                          includeTableOfContents: checked as boolean
                        })
                      }
                    />
                    <div className="flex-1">
                      <Label htmlFor="includeTableOfContents" className="cursor-pointer">
                        Include Table of Contents
                      </Label>
                      <p className="text-xs text-gray-500 mt-1">
                        Add a table of contents at the beginning
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                    <Checkbox
                      id="includeRevisionHistory"
                      checked={exportOptions.includeRevisionHistory}
                      onCheckedChange={(checked) =>
                        setExportOptions({
                          ...exportOptions,
                          includeRevisionHistory: checked as boolean
                        })
                      }
                    />
                    <div className="flex-1">
                      <Label htmlFor="includeRevisionHistory" className="cursor-pointer">
                        Include Revision History
                      </Label>
                      <p className="text-xs text-gray-500 mt-1">
                        Add a revision history section
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Preview */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold mb-4">Preview</h2>
                  <p className="text-sm text-gray-600 mb-6">
                    Review what will be included in your SRS document
                  </p>
                </div>

                <div className="space-y-6">
                  {/* Document Info Summary */}
                  <div className="bg-gray-50 p-4 rounded-lg border">
                    <h3 className="font-semibold mb-3">Document Information</h3>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-gray-600">Title:</span>
                        <span className="ml-2 font-medium">{documentInfo.documentTitle}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Project:</span>
                        <span className="ml-2 font-medium">{documentInfo.projectName}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Version:</span>
                        <span className="ml-2 font-medium">{documentInfo.version}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Author:</span>
                        <span className="ml-2 font-medium">{documentInfo.author}</span>
                      </div>
                    </div>
                  </div>

                  {/* Export Options Summary */}
                  <div className="bg-gray-50 p-4 rounded-lg border">
                    <h3 className="font-semibold mb-3">Export Options</h3>
                    <div className="flex flex-wrap gap-2">
                      {exportOptions.includeAcceptanceCriteria && (
                        <Badge className="bg-blue-100 text-blue-700">Acceptance Criteria</Badge>
                      )}
                      {exportOptions.includePriority && (
                        <Badge className="bg-blue-100 text-blue-700">Priority</Badge>
                      )}
                      {exportOptions.includeCategory && (
                        <Badge className="bg-blue-100 text-blue-700">Category</Badge>
                      )}
                      {exportOptions.includeEpic && (
                        <Badge className="bg-blue-100 text-blue-700">Epic</Badge>
                      )}
                      {exportOptions.groupByEpic && (
                        <Badge className="bg-blue-100 text-blue-700">Group by Epic</Badge>
                      )}
                      {exportOptions.includeTableOfContents && (
                        <Badge className="bg-blue-100 text-blue-700">Table of Contents</Badge>
                      )}
                      {exportOptions.includeRevisionHistory && (
                        <Badge className="bg-blue-100 text-blue-700">Revision History</Badge>
                      )}
                    </div>
                  </div>

                  {/* Requirements Preview */}
                  <div className="bg-gray-50 p-4 rounded-lg border">
                    <h3 className="font-semibold mb-3">
                      Requirements ({requirements.length})
                    </h3>
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                      {requirements.slice(0, 3).map((req) => (
                        <div key={req.id} className="bg-white p-3 rounded border">
                          <h4 className="font-medium text-sm mb-1">{req.title}</h4>
                          <p className="text-xs text-gray-600 line-clamp-2">{req.description}</p>
                          <div className="flex gap-2 mt-2">
                            {exportOptions.includePriority && (
                              <Badge className={`text-xs ${getPriorityColor(req.priority)}`}>
                                {req.priority.toUpperCase()}
                              </Badge>
                            )}
                            {exportOptions.includeCategory && (
                              <Badge className={`text-xs ${getCategoryColor(req.category)}`}>
                                {req.category}
                              </Badge>
                            )}
                            {exportOptions.includeEpic && req.epic && (
                              <Badge className="text-xs bg-indigo-100 text-indigo-700">
                                {req.epic}
                              </Badge>
                            )}
                          </div>
                        </div>
                      ))}
                      {requirements.length > 3 && (
                        <p className="text-xs text-gray-500 text-center py-2">
                          ... and {requirements.length - 3} more requirements
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Export */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="text-center">
                  {!exportComplete ? (
                    <>
                      <h2 className="text-xl font-semibold mb-4">Ready to Export</h2>
                      <p className="text-sm text-gray-600 mb-8">
                        Click the button below to generate your SRS document
                      </p>

                      {isExporting ? (
                        <div className="flex flex-col items-center justify-center py-12">
                          <Loader2 className="h-16 w-16 text-blue-500 animate-spin mb-4" />
                          <p className="text-lg font-medium text-gray-700">
                            Generating SRS Document...
                          </p>
                          <p className="text-sm text-gray-500 mt-2">
                            This may take a few moments
                          </p>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center py-12">
                          <div className="bg-blue-50 p-6 rounded-full mb-6">
                            <FileText className="h-16 w-16 text-blue-600" />
                          </div>
                          <div className="bg-gray-50 p-6 rounded-lg border max-w-md">
                            <h3 className="font-semibold mb-2">Document Summary</h3>
                            <div className="text-sm text-gray-600 space-y-1">
                              <p>• {requirements.length} requirements</p>
                              <p>• Format: Microsoft Word (.docx)</p>
                              <p>• Size: ~{Math.ceil(requirements.length * 0.5)} KB (estimated)</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-12">
                      <div className="bg-green-50 p-6 rounded-full mb-6">
                        <CheckCircle2 className="h-16 w-16 text-green-600" />
                      </div>
                      <h2 className="text-2xl font-semibold text-green-600 mb-2">
                        Export Complete!
                      </h2>
                      <p className="text-gray-600 mb-8">
                        Your SRS document has been generated successfully
                      </p>
                      <div className="flex gap-3">
                        <Button
                          onClick={() => {
                            toast.success('Download started (mock)')
                          }}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Download Document
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => router.push(`/${locale}/projects/${projectId}/requirements`)}
                        >
                          Back to Requirements
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation Buttons */}
        {currentStep < 4 && (
          <div className="flex justify-between mt-6">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 1}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <Button onClick={handleNext} className="bg-blue-600 hover:bg-blue-700">
              {currentStep === 3 ? 'Continue to Export' : 'Next'}
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        )}

        {currentStep === 4 && !exportComplete && !isExporting && (
          <div className="flex justify-between mt-6">
            <Button variant="outline" onClick={handleBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <Button
              onClick={handleExport}
              className="bg-green-600 hover:bg-green-700"
            >
              <Download className="h-4 w-4 mr-2" />
              Export Document
            </Button>
          </div>
        )}
      </div>
    </ProjectLayout>
  )
}
