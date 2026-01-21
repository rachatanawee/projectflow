'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { ProjectLayout } from '@/components/project-layout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Sparkles, FileText, Trash2, Save, ListTodo, CheckSquare, ChevronLeft, ChevronRight, PlusCircle, Search, GitBranch, Download } from 'lucide-react'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { Input } from '@/components/ui/input'

interface Requirement {
  id: string
  title: string
  description: string
  priority: 'must' | 'should' | 'could' | 'wont'
  category: 'functional' | 'non-functional' | 'technical' | 'business'
  taskCount?: number
  completedTasks?: number
  epic?: string
  acceptanceCriteria?: string[]
}

export default function RequirementsPage() {
  const params = useParams()
  const router = useRouter()
  const projectId = params.id as string
  const locale = params.locale as string
  
  const [transcript, setTranscript] = useState(() => {
    // Load demo transcript by default
    return projectId === '2' 
      ? `[Meeting: WMS System Requirements Discussion]
Date: Jan 15, 2026
Attendees: PM, SA, Warehouse Manager, IT Manager

PM: เรามาคุยกันเรื่อง requirements สำหรับระบบ WMS ใหม่กันครับ

Warehouse Manager: ผมอยากให้มีระบบรับสินค้าเข้าคลังที่ทันสมัย ต้องสแกน barcode ได้ และระบบต้องช่วยบอกว่าควรเก็บสินค้าไว้ตำแหน่งไหน เพราะตอนนี้พนักงานต้องเดาเอาว่าจะเก็บที่ไหนดี

SA: เข้าใจครับ คือต้องมี Goods Receipt Management ที่มี barcode scanning และ automatic location assignment ใช่ไหมครับ

Warehouse Manager: ใช่ครับ แล้วก็ต้องมีระบบ track inventory แบบ real-time ด้วย เพราะตอนนี้เราไม่รู้ว่ามีของอยู่เท่าไหร่จริงๆ บางทีของหมดแล้วแต่ระบบยังไม่รู้

IT Manager: แล้วเรื่อง mobile app ล่ะครับ พนักงานในคลังต้องใช้มือถือในการทำงาน ต้องทำงานได้แม้ไม่มี internet ด้วย

SA: โอเค ต้องมี Mobile App with offline capability สำหรับ warehouse staff

PM: แล้วเรื่อง picking ล่ะครับ ตอนนี้มีปัญหาอะไรไหม

Warehouse Manager: มีครับ พนักงานเดินไปมาเยอะมาก ไม่มีระบบบอกเส้นทางที่ดีที่สุด อยากให้มี pick path optimization ด้วย

SA: เข้าใจครับ ต้องมี Order Picking with pick path optimization

IT Manager: แล้วเรื่อง integration กับ ERP เราด้วยนะครับ ต้อง sync ข้อมูล order และ inventory กับระบบ SAP ของเรา

PM: ดีครับ เรามี requirements หลักๆ แล้ว ผมจะให้ SA สรุปเป็น document ครับ`
      : `[Meeting: E-commerce Platform Requirements]
Date: Jan 15, 2026
Attendees: PM, SA, Product Owner, Marketing Manager

PM: วันนี้เรามาคุยกัน requirements สำหรับ platform ใหม่กันครับ

Product Owner: ผมอยากให้มีระบบ authentication ที่ดี ต้อง support ทั้ง email/password และ social login ด้วย เช่น Google, Facebook

SA: เข้าใจครับ คือต้องมี User Authentication System ที่ support multiple login methods

Marketing Manager: แล้วเรื่อง dashboard ล่ะคะ ผมต้องการดู analytics แบบ real-time เพื่อดู user behavior และ sales data

SA: โอเค ต้องมี Dashboard with Real-time Analytics

Product Owner: อีกอย่างคือ mobile responsive ต้องทำให้ดีมากๆ เพราะ user ส่วนใหญ่เข้าผ่าน mobile

PM: เข้าใจครับ Mobile Responsive Design เป็น must have

Marketing Manager: แล้วเรื่อง export data ล่ะคะ ผมต้องการ export report เป็น Excel หรือ PDF ได้

SA: ได้ครับ Data Export Feature

Product Owner: อีกเรื่องคือ multi-language support ต้อง support ทั้งไทยและอังกฤษ

PM: ดีครับ เรามี requirements พื้นฐานแล้ว ผมจะให้ SA สรุปเป็น document ครับ`
  })
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [leftCollapsed, setLeftCollapsed] = useState(false)
  const [rightCollapsed, setRightCollapsed] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [isSyncing, setIsSyncing] = useState(false)
  const [requirements, setRequirements] = useState<Requirement[]>(() => {
    // Load WMS requirements if this is WMS project (id: 2)
    if (projectId === '2') {
      return [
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
          title: 'Put-away Process',
          description: 'Optimize storage location assignment and guide warehouse staff to proper locations',
          priority: 'must',
          category: 'functional',
          epic: 'Inbound Operations',
          acceptanceCriteria: [
            'Calculate optimal storage location',
            'Display put-away instructions on mobile device'
          ]
        },
        {
          id: 'wms-req-3',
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
        },
        {
          id: 'wms-req-4',
          title: 'Cycle Counting',
          description: 'Automated cycle counting schedule and variance reporting',
          priority: 'should',
          category: 'functional',
          epic: 'Inventory Management',
          acceptanceCriteria: [
            'Generate cycle count tasks automatically',
            'Report inventory variances'
          ]
        },
        {
          id: 'wms-req-5',
          title: 'Order Picking',
          description: 'Multi-strategy picking (wave, batch, zone) with pick path optimization',
          priority: 'must',
          category: 'functional',
          epic: 'Outbound Operations',
          acceptanceCriteria: [
            'Support wave picking strategy',
            'Optimize pick path to minimize travel',
            'Batch multiple orders for efficiency'
          ]
        },
        {
          id: 'wms-req-6',
          title: 'Packing Station',
          description: 'Packing verification, label printing, and shipping documentation',
          priority: 'should',
          category: 'functional',
          epic: 'Outbound Operations',
          acceptanceCriteria: [
            'Verify picked items before packing',
            'Print shipping labels automatically'
          ]
        },
        {
          id: 'wms-req-7',
          title: 'Shipping Management',
          description: 'Carrier integration, shipment tracking, and proof of delivery',
          priority: 'should',
          category: 'functional',
          epic: 'Outbound Operations',
          acceptanceCriteria: [
            'Integrate with carrier APIs',
            'Track shipment status'
          ]
        },
        {
          id: 'wms-req-8',
          title: 'Returns Processing',
          description: 'Handle product returns with inspection, restocking, or disposal workflow',
          priority: 'could',
          category: 'functional',
          epic: 'Outbound Operations',
          acceptanceCriteria: [
            'Inspect returned items',
            'Restock or dispose based on condition'
          ]
        },
        {
          id: 'wms-req-9',
          title: 'Warehouse Layout Management',
          description: 'Define zones, aisles, racks, bins with capacity and characteristics',
          priority: 'should',
          category: 'functional',
          epic: 'Inbound Operations',
          acceptanceCriteria: [
            'Create hierarchical location structure',
            'Define location capacity and rules'
          ]
        },
        {
          id: 'wms-req-10',
          title: 'Barcode & RFID Support',
          description: 'Support multiple barcode formats and RFID tag reading',
          priority: 'must',
          category: 'technical',
          epic: 'Mobile Application',
          acceptanceCriteria: [
            'Scan 1D and 2D barcodes',
            'Read RFID tags'
          ]
        },
        {
          id: 'wms-req-11',
          title: 'Mobile App for Warehouse Staff',
          description: 'Android/iOS app for all warehouse operations with offline capability',
          priority: 'must',
          category: 'technical',
          epic: 'Mobile Application',
          acceptanceCriteria: [
            'Work offline and sync when online',
            'Support all warehouse operations'
          ]
        },
        {
          id: 'wms-req-12',
          title: 'Dashboard & Analytics',
          description: 'Real-time KPI dashboard with warehouse performance metrics',
          priority: 'should',
          category: 'functional',
          epic: 'Reporting & Analytics',
          acceptanceCriteria: [
            'Display real-time KPIs',
            'Show warehouse utilization'
          ]
        },
        {
          id: 'wms-req-13',
          title: 'Inventory Reports',
          description: 'Stock level, aging, movement, and valuation reports',
          priority: 'could',
          category: 'functional',
          epic: 'Reporting & Analytics',
          acceptanceCriteria: [
            'Generate stock aging report',
            'Export reports to Excel/PDF'
          ]
        },
        {
          id: 'wms-req-14',
          title: 'User & Role Management',
          description: 'Multi-level user access control with role-based permissions',
          priority: 'should',
          category: 'functional',
          epic: 'Mobile Application',
          acceptanceCriteria: [
            'Define custom roles and permissions',
            'Audit user activities'
          ]
        },
        {
          id: 'wms-req-15',
          title: 'ERP Integration',
          description: 'Bi-directional integration with ERP systems (SAP, Oracle, etc.)',
          priority: 'must',
          category: 'technical',
          epic: 'Integration & API',
          acceptanceCriteria: [
            'Sync orders from ERP',
            'Send inventory updates to ERP'
          ]
        },
        {
          id: 'wms-req-16',
          title: 'E-commerce Integration',
          description: 'Connect with Shopify, WooCommerce, Magento for order fulfillment',
          priority: 'should',
          category: 'technical',
          epic: 'Integration & API',
          acceptanceCriteria: [
            'Import orders from e-commerce platforms',
            'Update order status back to platform'
          ]
        },
        {
          id: 'wms-req-17',
          title: 'Slotting Optimization',
          description: 'AI-based product placement optimization for picking efficiency',
          priority: 'could',
          category: 'functional',
          epic: 'Inventory Management',
          acceptanceCriteria: [
            'Analyze pick frequency and suggest optimal locations',
            'Generate slotting recommendations'
          ]
        },
        {
          id: 'wms-req-18',
          title: 'Labor Management',
          description: 'Track worker productivity, task assignment, and performance metrics',
          priority: 'could',
          category: 'functional',
          epic: 'Reporting & Analytics',
          acceptanceCriteria: [
            'Assign tasks to workers',
            'Track productivity metrics'
          ]
        },
        {
          id: 'wms-req-19',
          title: 'Cross-docking',
          description: 'Direct transfer from receiving to shipping without storage',
          priority: 'could',
          category: 'functional',
          epic: 'Inbound Operations',
          acceptanceCriteria: [
            'Identify cross-dock eligible items',
            'Route items directly to shipping'
          ]
        },
        {
          id: 'wms-req-20',
          title: 'Kitting & Assembly',
          description: 'Create product kits and perform light assembly operations',
          priority: 'wont',
          category: 'functional',
          epic: 'Outbound Operations',
          acceptanceCriteria: [
            'Define kit components',
            'Track kit assembly process'
          ]
        },
        {
          id: 'wms-req-21',
          title: 'Yard Management',
          description: 'Track trailers, dock scheduling, and yard inventory',
          priority: 'wont',
          category: 'functional',
          epic: 'Inbound Operations',
          acceptanceCriteria: [
            'Schedule dock appointments',
            'Track trailer locations in yard'
          ]
        },
        {
          id: 'wms-req-22',
          title: 'Multi-warehouse Support',
          description: 'Manage multiple warehouse locations with inventory transfer',
          priority: 'should',
          category: 'functional',
          epic: 'Inventory Management',
          acceptanceCriteria: [
            'Configure multiple warehouses',
            'Transfer inventory between warehouses'
          ]
        },
        {
          id: 'wms-req-23',
          title: 'Alerts & Notifications',
          description: 'Real-time alerts for low stock, expiring products, and exceptions',
          priority: 'could',
          category: 'functional',
          epic: 'Inventory Management',
          acceptanceCriteria: [
            'Send low stock alerts',
            'Notify on expiring products'
          ]
        },
        {
          id: 'wms-req-24',
          title: 'API for Third-party Integration',
          description: 'RESTful API for external system integration',
          priority: 'should',
          category: 'technical',
          epic: 'Integration & API',
          acceptanceCriteria: [
            'Provide comprehensive REST API',
            'API documentation with examples'
          ]
        },
        {
          id: 'wms-req-25',
          title: 'Audit Trail & Compliance',
          description: 'Complete audit trail for regulatory compliance (FDA, GMP)',
          priority: 'should',
          category: 'non-functional',
          epic: 'Integration & API',
          acceptanceCriteria: [
            'Log all inventory transactions',
            'Generate compliance reports'
          ]
        }
      ]
    }
    
    // Default requirements for other projects
    return [
    {
      id: 'req-ui-1',
      title: 'User Authentication System',
      description: 'Users must be able to register, login, and logout securely using email/password or social authentication (Google, Facebook, GitHub)',
      priority: 'must',
      category: 'functional',
      acceptanceCriteria: [
        'User can register with email and password',
        'User can login with valid credentials',
        'User can logout successfully',
        'Social login works for Google, Facebook, GitHub'
      ]
    },
    {
      id: 'req-ui-2',
      title: 'Password Reset Functionality',
      description: 'Users should be able to reset their password via email verification link with token expiration',
      priority: 'should',
      category: 'functional',
      acceptanceCriteria: [
        'User receives reset email within 5 minutes',
        'Reset link expires after 1 hour',
        'User can set new password successfully'
      ]
    },
    {
      id: 'req-ui-3',
      title: 'Dashboard with Analytics',
      description: 'Display key metrics and charts showing user activity, sales data, and performance indicators with real-time updates',
      priority: 'must',
      category: 'functional',
      acceptanceCriteria: [
        'Dashboard loads within 2 seconds',
        'Charts update in real-time',
        'All metrics are accurate',
        'Responsive on mobile devices'
      ]
    },
    {
      id: 'req-ui-4',
      title: 'Mobile Responsive Design',
      description: 'Application must work seamlessly on mobile devices (iOS and Android) with touch-optimized interface',
      priority: 'must',
      category: 'non-functional'
    },
    {
      id: 'req-ui-5',
      title: 'API Rate Limiting',
      description: 'Implement rate limiting to prevent abuse (100 requests per minute per user) with proper error messages',
      priority: 'should',
      category: 'technical'
    },
    {
      id: 'req-ui-6',
      title: 'Data Export Feature',
      description: 'Users could export their data in CSV, Excel, or PDF format with customizable columns',
      priority: 'could',
      category: 'functional'
    },
    {
      id: 'req-ui-7',
      title: 'Multi-language Support',
      description: 'Support English and Thai languages with easy switching mechanism',
      priority: 'should',
      category: 'functional'
    },
    {
      id: 'req-ui-8',
      title: 'Role-Based Access Control',
      description: 'Implement RBAC with roles: Admin, Manager, User with granular permissions',
      priority: 'must',
      category: 'functional'
    },
    {
      id: 'req-ui-9',
      title: 'Email Notifications',
      description: 'Send email notifications for important events (new user, password reset, system alerts)',
      priority: 'should',
      category: 'functional'
    },
    {
      id: 'req-ui-10',
      title: 'Search Functionality',
      description: 'Global search with filters, sorting, and pagination across all data entities',
      priority: 'must',
      category: 'functional'
    },
    {
      id: 'req-ui-11',
      title: 'Audit Logging',
      description: 'Log all user actions for security and compliance purposes with retention policy',
      priority: 'should',
      category: 'technical'
    },
    {
      id: 'req-ui-12',
      title: 'Performance Optimization',
      description: 'Page load time must be under 2 seconds with lazy loading and caching strategies',
      priority: 'must',
      category: 'non-functional'
    },
    {
      id: 'req-ui-13',
      title: 'Data Backup System',
      description: 'Automated daily backups with 30-day retention and easy restore functionality',
      priority: 'must',
      category: 'technical'
    },
    {
      id: 'req-ui-14',
      title: 'Dark Mode Support',
      description: 'Users could switch between light and dark themes with preference persistence',
      priority: 'could',
      category: 'functional'
    },
    {
      id: 'req-ui-15',
      title: 'API Documentation',
      description: 'Comprehensive API documentation with examples using Swagger/OpenAPI',
      priority: 'should',
      category: 'technical'
    },
    {
      id: 'req-ui-16',
      title: 'File Upload System',
      description: 'Support file uploads (images, documents) with size limits and virus scanning',
      priority: 'must',
      category: 'functional'
    },
    {
      id: 'req-ui-17',
      title: 'Real-time Notifications',
      description: 'In-app notifications using WebSocket for instant updates',
      priority: 'should',
      category: 'functional'
    },
    {
      id: 'req-ui-18',
      title: 'Security Compliance',
      description: 'Meet OWASP Top 10 security standards and GDPR compliance requirements',
      priority: 'must',
      category: 'non-functional'
    },
    {
      id: 'req-ui-19',
      title: 'Integration with Third-party Services',
      description: 'Integrate with payment gateways, CRM systems, and analytics tools',
      priority: 'should',
      category: 'technical'
    },
    {
      id: 'req-ui-20',
      title: 'Automated Testing',
      description: 'Unit tests, integration tests, and E2E tests with 80% code coverage',
      priority: 'should',
      category: 'technical'
    }
  ]
  })
  
  const epics = projectId === '2' 
    ? ['Inbound Operations', 'Inventory Management', 'Outbound Operations', 'Mobile Application', 'Integration & API', 'Reporting & Analytics']
    : ['User Management', 'Analytics & Reporting', 'System Infrastructure', 'Integration', 'Security & Compliance']

  const handleAnalyze = () => {
    if (!transcript.trim()) {
      toast.error('Please enter a transcript')
      return
    }

    setIsAnalyzing(true)
    
    setTimeout(() => {
      const mockRequirements: Requirement[] = [
        {
          id: `gen-${Date.now()}-1`,
          title: 'User Authentication System',
          description: 'Users must be able to register, login, and logout securely using email/password or social authentication (Google, Facebook, GitHub)',
          priority: 'must',
          category: 'functional'
        },
        {
          id: 'req-ui-2',
          title: 'Password Reset Functionality',
          description: 'Users should be able to reset their password via email verification link with token expiration',
          priority: 'should',
          category: 'functional'
        },
        {
          id: 'req-ui-3',
          title: 'Dashboard with Analytics',
          description: 'Display key metrics and charts showing user activity, sales data, and performance indicators with real-time updates',
          priority: 'must',
          category: 'functional'
        },
        {
          id: 'req-ui-4',
          title: 'Mobile Responsive Design',
          description: 'Application must work seamlessly on mobile devices (iOS and Android) with touch-optimized interface',
          priority: 'must',
          category: 'non-functional'
        },
        {
          id: 'req-ui-5',
          title: 'API Rate Limiting',
          description: 'Implement rate limiting to prevent abuse (100 requests per minute per user) with proper error messages',
          priority: 'should',
          category: 'technical'
        },
        {
          id: 'req-ui-6',
          title: 'Data Export Feature',
          description: 'Users could export their data in CSV, Excel, or PDF format with customizable columns',
          priority: 'could',
          category: 'functional'
        },
        {
          id: 'req-ui-7',
          title: 'Multi-language Support',
          description: 'Support English and Thai languages with easy switching mechanism',
          priority: 'should',
          category: 'functional'
        },
        {
          id: 'req-ui-8',
          title: 'Role-Based Access Control',
          description: 'Implement RBAC with roles: Admin, Manager, User with granular permissions',
          priority: 'must',
          category: 'functional'
        },
        {
          id: 'req-ui-9',
          title: 'Email Notifications',
          description: 'Send email notifications for important events (new user, password reset, system alerts)',
          priority: 'should',
          category: 'functional'
        },
        {
          id: 'req-ui-10',
          title: 'Search Functionality',
          description: 'Global search with filters, sorting, and pagination across all data entities',
          priority: 'must',
          category: 'functional'
        },
        {
          id: 'req-ui-11',
          title: 'Audit Logging',
          description: 'Log all user actions for security and compliance purposes with retention policy',
          priority: 'should',
          category: 'technical'
        },
        {
          id: 'req-ui-12',
          title: 'Performance Optimization',
          description: 'Page load time must be under 2 seconds with lazy loading and caching strategies',
          priority: 'must',
          category: 'non-functional'
        },
        {
          id: 'req-ui-13',
          title: 'Data Backup System',
          description: 'Automated daily backups with 30-day retention and easy restore functionality',
          priority: 'must',
          category: 'technical'
        },
        {
          id: 'req-ui-14',
          title: 'Dark Mode Support',
          description: 'Users could switch between light and dark themes with preference persistence',
          priority: 'could',
          category: 'functional'
        },
        {
          id: 'req-ui-15',
          title: 'API Documentation',
          description: 'Comprehensive API documentation with examples using Swagger/OpenAPI',
          priority: 'should',
          category: 'technical'
        },
        {
          id: 'req-ui-16',
          title: 'File Upload System',
          description: 'Support file uploads (images, documents) with size limits and virus scanning',
          priority: 'must',
          category: 'functional'
        },
        {
          id: 'req-ui-17',
          title: 'Real-time Notifications',
          description: 'In-app notifications using WebSocket for instant updates',
          priority: 'should',
          category: 'functional'
        },
        {
          id: 'req-ui-18',
          title: 'Security Compliance',
          description: 'Meet OWASP Top 10 security standards and GDPR compliance requirements',
          priority: 'must',
          category: 'non-functional'
        },
        {
          id: 'req-ui-19',
          title: 'Integration with Third-party Services',
          description: 'Integrate with payment gateways, CRM systems, and analytics tools',
          priority: 'should',
          category: 'technical'
        },
        {
          id: 'req-ui-20',
          title: 'Automated Testing',
          description: 'Unit tests, integration tests, and E2E tests with 80% code coverage',
          priority: 'should',
          category: 'technical'
        }
      ]
      
      setRequirements(prev => [...prev, ...mockRequirements])
      setIsAnalyzing(false)
      toast.success(`Added ${mockRequirements.length} requirements`)
    }, 2000)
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

  const handleGenerateTasks = (requirement: Requirement) => {
    localStorage.setItem('selectedRequirement', JSON.stringify(requirement))
    router.push(`/${locale}/projects/${projectId}/tasks`)
    toast.success('Redirecting to generate tasks...')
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

  const filteredRequirements = requirements.filter(req =>
    req.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    req.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleSyncGitLab = async () => {
    setIsSyncing(true)
    setTimeout(() => {
      toast.success('Synced 8 requirements from GitLab (label: requirement)')
      setIsSyncing(false)
    }, 1500)
  }

  const handleExportSRS = () => {
    // Save requirements to localStorage before navigating
    localStorage.setItem(`requirements_${projectId}`, JSON.stringify(requirements))
    router.push(`/${locale}/projects/${projectId}/requirements/export`)
  }

  return (
    <ProjectLayout projectId={projectId}>
      <div className="p-6">
        <div className="flex gap-6">
          <div className={`bg-white border rounded-lg transition-all ${leftCollapsed ? 'w-16 p-2' : 'flex-1 p-6'}`}>
            {leftCollapsed ? (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setLeftCollapsed(false)}
                className="w-full"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            ) : (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-purple-600" />
                    AI Requirements Analyzer
                  </h2>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setLeftCollapsed(true)}
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </Button>
                </div>
            
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium">Meeting Transcript</label>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      const demoTranscript = projectId === '2' 
                        ? `[Meeting: WMS System Requirements Discussion]
Date: Jan 15, 2026
Attendees: PM, SA, Warehouse Manager, IT Manager

PM: เรามาคุยกันเรื่อง requirements สำหรับระบบ WMS ใหม่กันครับ

Warehouse Manager: ผมอยากให้มีระบบรับสินค้าเข้าคลังที่ทันสมัย ต้องสแกน barcode ได้ และระบบต้องช่วยบอกว่าควรเก็บสินค้าไว้ตำแหน่งไหน เพราะตอนนี้พนักงานต้องเดาเอาว่าจะเก็บที่ไหนดี

SA: เข้าใจครับ คือต้องมี Goods Receipt Management ที่มี barcode scanning และ automatic location assignment ใช่ไหมครับ

Warehouse Manager: ใช่ครับ แล้วก็ต้องมีระบบ track inventory แบบ real-time ด้วย เพราะตอนนี้เราไม่รู้ว่ามีของอยู่เท่าไหร่จริงๆ บางทีของหมดแล้วแต่ระบบยังไม่รู้

IT Manager: แล้วเรื่อง mobile app ล่ะครับ พนักงานในคลังต้องใช้มือถือในการทำงาน ต้องทำงานได้แม้ไม่มี internet ด้วย

SA: โอเค ต้องมี Mobile App with offline capability สำหรับ warehouse staff

PM: แล้วเรื่อง picking ล่ะครับ ตอนนี้มีปัญหาอะไรไหม

Warehouse Manager: มีครับ พนักงานเดินไปมาเยอะมาก ไม่มีระบบบอกเส้นทางที่ดีที่สุด อยากให้มี pick path optimization ด้วย

SA: เข้าใจครับ ต้องมี Order Picking with pick path optimization

IT Manager: แล้วเรื่อง integration กับ ERP เราด้วยนะครับ ต้อง sync ข้อมูล order และ inventory กับระบบ SAP ของเรา

PM: ดีครับ เรามี requirements หลักๆ แล้ว ผมจะให้ SA สรุปเป็น document ครับ`
                        : `[Meeting: E-commerce Platform Requirements]
Date: Jan 15, 2026
Attendees: PM, SA, Product Owner, Marketing Manager

PM: วันนี้เรามาคุยกัน requirements สำหรับ platform ใหม่กันครับ

Product Owner: ผมอยากให้มีระบบ authentication ที่ดี ต้อง support ทั้ง email/password และ social login ด้วย เช่น Google, Facebook

SA: เข้าใจครับ คือต้องมี User Authentication System ที่ support multiple login methods

Marketing Manager: แล้วเรื่อง dashboard ล่ะคะ ผมต้องการดู analytics แบบ real-time เพื่อดู user behavior และ sales data

SA: โอเค ต้องมี Dashboard with Real-time Analytics

Product Owner: อีกอย่างคือ mobile responsive ต้องทำให้ดีมากๆ เพราะ user ส่วนใหญ่เข้าผ่าน mobile

PM: เข้าใจครับ Mobile Responsive Design เป็น must have

Marketing Manager: แล้วเรื่อง export data ล่ะคะ ผมต้องการ export report เป็น Excel หรือ PDF ได้

SA: ได้ครับ Data Export Feature

Product Owner: อีกเรื่องคือ multi-language support ต้อง support ทั้งไทยและอังกฤษ

PM: ดีครับ เรามี requirements พื้นฐานแล้ว ผมจะให้ SA สรุปเป็น document ครับ`
                      setTranscript(demoTranscript)
                      toast.success('Loaded demo transcript')
                    }}
                    className="text-xs text-purple-600 hover:text-purple-700"
                  >
                    <FileText className="h-3 w-3 mr-1" />
                    Load Demo
                  </Button>
                </div>
                <textarea
                  value={transcript}
                  onChange={(e) => setTranscript(e.target.value)}
                  placeholder="Paste your meeting transcript here... (Click 'Load Demo' to see an example)"
                  className="w-full h-[500px] p-3 border rounded-md font-mono text-sm"
                />
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing || !transcript.trim()}
                  className="flex-1 bg-purple-600 hover:bg-purple-700"
                >
                  {isAnalyzing ? 'Analyzing...' : 'Analyze with AI'}
                </Button>
                <Button
                  onClick={() => {
                    if (!transcript.trim()) {
                      toast.error('Please enter a transcript')
                      return
                    }
                    handleAnalyze()
                    setTimeout(() => {
                      setTranscript('')
                    }, 2100)
                  }}
                  disabled={isAnalyzing || !transcript.trim()}
                  variant="outline"
                  className="border-purple-200 text-purple-700"
                >
                  <PlusCircle className="h-4 w-4 mr-2" />
                  Add More
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setTranscript('')
                    setRequirements([])
                  }}
                >
                  Clear
                </Button>
              </div>
            </div>
              </>
            )}
          </div>

          <div className={`bg-white border rounded-lg transition-all ${rightCollapsed ? 'w-16 p-2' : 'flex-1 p-6'}`}>
            {rightCollapsed ? (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setRightCollapsed(false)}
                className="w-full"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
            ) : (
              <>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    <h2 className="text-xl font-bold">Requirements ({filteredRequirements.length})</h2>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={handleSyncGitLab}
                      disabled={isSyncing}
                      size="sm"
                      variant="outline"
                    >
                      <GitBranch className="h-3 w-3 mr-1" />
                      {isSyncing ? 'Syncing...' : 'Sync'}
                    </Button>
                    {requirements.length > 0 && (
                      <>
                        <Button 
                          onClick={handleExportSRS} 
                          size="sm"
                          variant="outline"
                          className="border-blue-200 text-blue-700 hover:bg-blue-50"
                        >
                          <Download className="h-3 w-3 mr-1" />
                          Export SRS
                        </Button>
                        <Button onClick={() => toast.success('Saved')} size="sm" className="bg-green-600">
                          <Save className="h-4 w-4 mr-2" />
                          Save
                        </Button>
                      </>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setRightCollapsed(true)}
                    >
                      <ChevronRight className="h-5 w-5" />
                    </Button>
                  </div>
                </div>

                <div className="mb-4 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search requirements..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>

            <div className="space-y-4 max-h-[600px] overflow-y-auto">
              {filteredRequirements.map((req) => (
                  <div key={req.id} className="border-2 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <input
                        type="text"
                        value={req.title}
                        onChange={(e) => {
                          setRequirements(prev => prev.map(r => 
                            r.id === req.id ? { ...r, title: e.target.value } : r
                          ))
                        }}
                        className="font-semibold text-lg border-0 focus:outline-none flex-1"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setRequirements(prev => prev.filter(r => r.id !== req.id))}
                        className="text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    <textarea
                      value={req.description}
                      onChange={(e) => {
                        setRequirements(prev => prev.map(r => 
                          r.id === req.id ? { ...r, description: e.target.value } : r
                        ))
                      }}
                      className="w-full p-2 border rounded text-sm mb-3"
                      rows={3}
                    />

                    {req.acceptanceCriteria && req.acceptanceCriteria.length > 0 && (
                      <div className="mb-3">
                        <div className="flex items-center gap-2 mb-2">
                          <CheckSquare className="h-4 w-4 text-green-600" />
                          <span className="text-sm font-medium text-gray-700">Acceptance Criteria</span>
                        </div>
                        <ul className="space-y-1">
                          {req.acceptanceCriteria.map((criteria, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                              <span className="text-green-600 mt-0.5">✓</span>
                              <span>{criteria}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="mb-3">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleGenerateTasks(req)}
                        className="w-full border-purple-200 text-purple-700 hover:bg-purple-50"
                      >
                        <ListTodo className="h-4 w-4 mr-2" />
                        Generate Tasks
                      </Button>
                    </div>

                    {(req.taskCount !== undefined && req.taskCount > 0) && (
                      <div className="mb-3">
                        <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                          <span>Progress</span>
                          <span>{req.completedTasks || 0}/{req.taskCount} tasks</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-green-500 h-2 rounded-full transition-all"
                            style={{ width: `${((req.completedTasks || 0) / req.taskCount) * 100}%` }}
                          />
                        </div>
                      </div>
                    )}

                    <div className="flex gap-2 mb-3">
                      <select
                        value={req.epic || ''}
                        onChange={(e) => {
                          setRequirements(prev => prev.map(r => 
                            r.id === req.id ? { ...r, epic: e.target.value } : r
                          ))
                        }}
                        className="flex-1 p-2 border rounded text-sm"
                      >
                        <option value="">No Epic</option>
                        {epics.map(epic => (
                          <option key={epic} value={epic}>{epic}</option>
                        ))}
                      </select>

                      <select
                        value={req.priority}
                        onChange={(e) => {
                          setRequirements(prev => prev.map(r => 
                            r.id === req.id ? { ...r, priority: e.target.value as 'must' | 'should' | 'could' | 'wont' } : r
                          ))
                        }}
                        className="flex-1 p-2 border rounded text-sm"
                      >
                        <option value="must">Must Have</option>
                        <option value="should">Should Have</option>
                        <option value="could">Could Have</option>
                        <option value="wont">Won't Have</option>
                      </select>
                    </div>

                    <div className="flex gap-2 mb-3">
                      <select
                        value={req.category}
                        onChange={(e) => {
                          setRequirements(prev => prev.map(r => 
                            r.id === req.id ? { ...r, category: e.target.value as 'functional' | 'non-functional' | 'technical' | 'business' } : r
                          ))
                        }}
                        className="flex-1 p-2 border rounded text-sm"
                      >
                        <option value="functional">Functional</option>
                        <option value="non-functional">Non-Functional</option>
                        <option value="technical">Technical</option>
                        <option value="business">Business</option>
                      </select>
                    </div>

                    <div className="flex gap-2">
                      {req.epic && (
                        <Badge className="bg-indigo-100 text-indigo-700">
                          {req.epic}
                        </Badge>
                      )}
                      <Badge className={getPriorityColor(req.priority)}>
                        {req.priority.toUpperCase()}
                      </Badge>
                      <Badge className={getCategoryColor(req.category)}>
                        {req.category}
                      </Badge>
                    </div>
                  </div>
              ))}
            </div>
              </>
            )}
          </div>
        </div>
      </div>
    </ProjectLayout>
  )
}
