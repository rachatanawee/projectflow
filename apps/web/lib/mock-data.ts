/**
 * Mock Data Service for ProjectFlow Prototype
 * 
 * This file contains all mock data and simulated API functions
 * for the prototype. NO REAL DATA OR API CALLS.
 */

// ============================================================================
// TYPES
// ============================================================================

export type Role = 'developer' | 'business_analyst' | 'project_manager'
export type RequirementStatus = 'draft' | 'approved' | 'in_progress' | 'completed' | 'rejected'
export type RequirementPriority = 'low' | 'medium' | 'high' | 'critical'
export type EpicStatus = 'planning' | 'in_progress' | 'completed' | 'cancelled'
export type RiskStatus = 'identified' | 'mitigating' | 'resolved' | 'occurred'
export type TaskStatus = 'todo' | 'in_progress' | 'done' | 'blocked'
export type CriterionStatus = 'not_started' | 'in_progress' | 'passed' | 'failed' | 'blocked'

export interface MockUser {
  id: string
  email: string
  name: string
  avatar?: string
}

export interface MockProject {
  id: string
  name: string
  description: string
  owner: string
  members: number
  budget: number
  spent: number
  createdAt: string
  lastActivity: string
  gitlabUrl?: string
  aiProvider?: string
}

export interface MockTask {
  id: string
  projectId: string
  title: string
  description: string
  status: TaskStatus
  priority: RequirementPriority
  assignee?: string
  assigneeName?: string
  labels: string[]
  milestone?: string
  dueDate?: string
  startDate?: string
  timeEstimate?: number
  timeSpent?: number
  epicId?: string
  requirementId?: string
}

export interface MockRequirement {
  id: string
  projectId: string
  title: string
  description: string
  priority: RequirementPriority
  status: RequirementStatus
  owner?: string
  category?: string
  linkedIssues: string[]
  acceptanceCriteria: MockAcceptanceCriterion[]
}

export interface MockAcceptanceCriterion {
  id: string
  requirementId: string
  text: string
  status: CriterionStatus
  testCases: string[]
}

export interface MockEpic {
  id: string
  projectId: string
  title: string
  description: string
  status: EpicStatus
  progress: number
  issueCount: number
  completedIssues: number
}

export interface MockRisk {
  id: string
  projectId: string
  title: string
  description: string
  impact: number // 1-5
  probability: number // 1-5
  score: number
  status: RiskStatus
  mitigation?: string
  owner?: string
}

export interface MockMilestone {
  id: string
  projectId: string
  title: string
  description: string
  dueDate: string
  startDate?: string
  progress: number
  issueCount: number
  completedIssues: number
}

export interface MockTestCase {
  id: string
  requirementId: string
  title: string
  type: 'manual' | 'automated'
  status: 'not_run' | 'passed' | 'failed' | 'blocked'
  givenText?: string
  whenText?: string
  thenText?: string
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Simulate API delay
 */
export const delay = (ms: number = 500) => 
  new Promise(resolve => setTimeout(resolve, ms))

/**
 * Generate random ID
 */
const generateId = () => Math.random().toString(36).substring(2, 11)

/**
 * Get random item from array
 */
const randomItem = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)]

// ============================================================================
// MOCK DATA
// ============================================================================

export const mockUsers: MockUser[] = [
  { id: '1', email: 'john@example.com', name: 'John Doe', avatar: '👨‍💻' },
  { id: '2', email: 'jane@example.com', name: 'Jane Smith', avatar: '👩‍💼' },
  { id: '3', email: 'bob@example.com', name: 'Bob Wilson', avatar: '👨‍🔧' },
  { id: '4', email: 'alice@example.com', name: 'Alice Johnson', avatar: '👩‍🎨' },
  { id: '5', email: 'charlie@example.com', name: 'Charlie Brown', avatar: '👨‍🚀' },
]

export const mockProjects: MockProject[] = [
  {
    id: '1',
    name: 'E-Commerce Platform',
    description: 'Modern e-commerce platform with AI recommendations',
    owner: 'John Doe',
    members: 8,
    budget: 2500000,
    spent: 1200000,
    createdAt: '2024-01-15',
    lastActivity: '2024-02-10',
    gitlabUrl: 'https://gitlab.example.com/ecommerce',
    aiProvider: 'OpenAI GPT-4'
  },
  {
    id: '2',
    name: 'Mobile App Redesign',
    description: 'Complete redesign of mobile application',
    owner: 'Jane Smith',
    members: 5,
    budget: 1500000,
    spent: 800000,
    createdAt: '2024-02-01',
    lastActivity: '2024-02-12',
    gitlabUrl: 'https://gitlab.example.com/mobile-app',
    aiProvider: 'Anthropic Claude'
  },
  {
    id: '3',
    name: 'API Gateway',
    description: 'Microservices API gateway implementation',
    owner: 'Bob Wilson',
    members: 6,
    budget: 1800000,
    spent: 600000,
    createdAt: '2024-01-20',
    lastActivity: '2024-02-11',
    gitlabUrl: 'https://gitlab.example.com/api-gateway',
    aiProvider: 'OpenAI GPT-4'
  },
]

export const mockTasks: MockTask[] = [
  {
    id: '1',
    projectId: '1',
    title: 'Setup Authentication System',
    description: 'Implement JWT-based authentication with refresh tokens',
    status: 'done',
    priority: 'high',
    assignee: '1',
    assigneeName: 'John Doe',
    labels: ['backend', 'security'],
    milestone: 'Phase 1',
    dueDate: '2024-02-15',
    startDate: '2024-02-01',
    timeEstimate: 16,
    timeSpent: 14,
    epicId: '1',
    requirementId: '1'
  },
  {
    id: '2',
    projectId: '1',
    title: 'Design Dashboard UI',
    description: 'Create responsive dashboard with charts and metrics',
    status: 'in_progress',
    priority: 'high',
    assignee: '2',
    assigneeName: 'Jane Smith',
    labels: ['frontend', 'ui'],
    milestone: 'Phase 1',
    dueDate: '2024-02-20',
    startDate: '2024-02-10',
    timeEstimate: 24,
    timeSpent: 12,
    epicId: '1'
  },
  {
    id: '3',
    projectId: '1',
    title: 'Implement Payment Gateway',
    description: 'Integrate Stripe payment processing',
    status: 'todo',
    priority: 'critical',
    assignee: '3',
    assigneeName: 'Bob Wilson',
    labels: ['backend', 'payment'],
    milestone: 'Phase 2',
    dueDate: '2024-03-01',
    timeEstimate: 32,
    epicId: '2'
  },
  {
    id: '4',
    projectId: '1',
    title: 'Setup CI/CD Pipeline',
    description: 'Configure GitLab CI/CD with automated testing',
    status: 'in_progress',
    priority: 'medium',
    assignee: '4',
    assigneeName: 'Alice Johnson',
    labels: ['devops', 'ci-cd'],
    milestone: 'Phase 1',
    dueDate: '2024-02-18',
    startDate: '2024-02-08',
    timeEstimate: 16,
    timeSpent: 8
  },
  {
    id: '5',
    projectId: '1',
    title: 'Write API Documentation',
    description: 'Create comprehensive API documentation with examples',
    status: 'todo',
    priority: 'low',
    assignee: '5',
    assigneeName: 'Charlie Brown',
    labels: ['documentation'],
    milestone: 'Phase 2',
    dueDate: '2024-03-10',
    timeEstimate: 12
  },
]

export const mockRequirements: MockRequirement[] = [
  {
    id: '1',
    projectId: '1',
    title: 'User Authentication',
    description: 'Users must be able to register, login, and manage their accounts securely',
    priority: 'critical',
    status: 'in_progress',
    owner: 'John Doe',
    category: 'Security',
    linkedIssues: ['1'],
    acceptanceCriteria: [
      {
        id: 'ac1',
        requirementId: '1',
        text: 'Users can register with email and password',
        status: 'passed',
        testCases: ['tc1', 'tc2']
      },
      {
        id: 'ac2',
        requirementId: '1',
        text: 'Users can login with valid credentials',
        status: 'passed',
        testCases: ['tc3']
      },
      {
        id: 'ac3',
        requirementId: '1',
        text: 'Users can reset forgotten passwords',
        status: 'in_progress',
        testCases: ['tc4']
      }
    ]
  },
  {
    id: '2',
    projectId: '1',
    title: 'Product Catalog',
    description: 'Display products with search, filter, and sort capabilities',
    priority: 'high',
    status: 'approved',
    owner: 'Jane Smith',
    category: 'Features',
    linkedIssues: ['2'],
    acceptanceCriteria: [
      {
        id: 'ac4',
        requirementId: '2',
        text: 'Products display with images, prices, and descriptions',
        status: 'not_started',
        testCases: []
      },
      {
        id: 'ac5',
        requirementId: '2',
        text: 'Users can search products by name or category',
        status: 'not_started',
        testCases: []
      }
    ]
  },
]

export const mockEpics: MockEpic[] = [
  {
    id: '1',
    projectId: '1',
    title: 'User Management',
    description: 'Complete user management system including auth, profiles, and permissions',
    status: 'in_progress',
    progress: 65,
    issueCount: 8,
    completedIssues: 5
  },
  {
    id: '2',
    projectId: '1',
    title: 'Payment Processing',
    description: 'Integrate payment gateway and handle transactions',
    status: 'planning',
    progress: 10,
    issueCount: 12,
    completedIssues: 1
  },
  {
    id: '3',
    projectId: '1',
    title: 'Product Catalog',
    description: 'Product listing, search, and filtering',
    status: 'in_progress',
    progress: 40,
    issueCount: 15,
    completedIssues: 6
  },
]

export const mockRisks: MockRisk[] = [
  {
    id: '1',
    projectId: '1',
    title: 'API Rate Limiting',
    description: 'Third-party API may have rate limits that affect performance',
    impact: 4,
    probability: 3,
    score: 12,
    status: 'identified',
    mitigation: 'Implement caching and request queuing',
    owner: 'John Doe'
  },
  {
    id: '2',
    projectId: '1',
    title: 'Team Member Leaving',
    description: 'Key developer may leave during critical phase',
    impact: 5,
    probability: 2,
    score: 10,
    status: 'mitigating',
    mitigation: 'Cross-training team members and documentation',
    owner: 'Jane Smith'
  },
  {
    id: '3',
    projectId: '1',
    title: 'Security Vulnerability',
    description: 'Potential security issues in authentication system',
    impact: 5,
    probability: 2,
    score: 10,
    status: 'resolved',
    mitigation: 'Security audit completed and fixes implemented',
    owner: 'Bob Wilson'
  },
]

export const mockMilestones: MockMilestone[] = [
  {
    id: '1',
    projectId: '1',
    title: 'Phase 1: Foundation',
    description: 'Core infrastructure and authentication',
    dueDate: '2024-02-28',
    startDate: '2024-02-01',
    progress: 75,
    issueCount: 12,
    completedIssues: 9
  },
  {
    id: '2',
    projectId: '1',
    title: 'Phase 2: Features',
    description: 'Main features implementation',
    dueDate: '2024-03-31',
    startDate: '2024-03-01',
    progress: 20,
    issueCount: 25,
    completedIssues: 5
  },
  {
    id: '3',
    projectId: '1',
    title: 'Phase 3: Polish',
    description: 'Testing, optimization, and deployment',
    dueDate: '2024-04-30',
    startDate: '2024-04-01',
    progress: 0,
    issueCount: 15,
    completedIssues: 0
  },
]

export const mockTestCases: MockTestCase[] = [
  {
    id: 'tc1',
    requirementId: '1',
    title: 'User Registration - Happy Path',
    type: 'automated',
    status: 'passed',
    givenText: 'User is on registration page',
    whenText: 'User fills valid email and password',
    thenText: 'User account is created successfully'
  },
  {
    id: 'tc2',
    requirementId: '1',
    title: 'User Registration - Invalid Email',
    type: 'automated',
    status: 'passed',
    givenText: 'User is on registration page',
    whenText: 'User enters invalid email format',
    thenText: 'Error message is displayed'
  },
  {
    id: 'tc3',
    requirementId: '1',
    title: 'User Login - Valid Credentials',
    type: 'automated',
    status: 'passed',
    givenText: 'User has registered account',
    whenText: 'User enters correct email and password',
    thenText: 'User is logged in successfully'
  },
  {
    id: 'tc4',
    requirementId: '1',
    title: 'Password Reset Flow',
    type: 'manual',
    status: 'not_run',
    givenText: 'User forgot password',
    whenText: 'User requests password reset',
    thenText: 'Reset email is sent'
  },
]

// ============================================================================
// MOCK API FUNCTIONS
// ============================================================================

/**
 * Mock Authentication
 */
export const mockAuth = {
  login: async (email: string, password: string) => {
    await delay(800)
    // Accept any credentials for prototype
    return {
      user: mockUsers[0],
      token: 'mock-token-' + generateId()
    }
  },
  
  register: async (email: string, password: string, name: string) => {
    await delay(1000)
    return {
      user: { id: generateId(), email, name },
      token: 'mock-token-' + generateId()
    }
  },
  
  logout: async () => {
    await delay(300)
    return { success: true }
  }
}

/**
 * Mock Projects API
 */
export const mockProjectsAPI = {
  list: async () => {
    await delay(600)
    return mockProjects
  },
  
  get: async (id: string) => {
    await delay(400)
    return mockProjects.find(p => p.id === id) || null
  },
  
  create: async (data: Partial<MockProject>) => {
    await delay(800)
    return {
      id: generateId(),
      ...data,
      members: 1,
      budget: 0,
      spent: 0,
      createdAt: new Date().toISOString(),
      lastActivity: new Date().toISOString()
    } as MockProject
  },
  
  update: async (id: string, data: Partial<MockProject>) => {
    await delay(600)
    const project = mockProjects.find(p => p.id === id)
    return { ...project, ...data } as MockProject
  },
  
  delete: async (id: string) => {
    await delay(500)
    return { success: true }
  }
}

/**
 * Mock Tasks API
 */
export const mockTasksAPI = {
  list: async (projectId: string) => {
    await delay(500)
    return mockTasks.filter(t => t.projectId === projectId)
  },
  
  get: async (id: string) => {
    await delay(300)
    return mockTasks.find(t => t.id === id) || null
  },
  
  create: async (data: Partial<MockTask>) => {
    await delay(700)
    return {
      id: generateId(),
      ...data,
      status: 'todo',
      labels: [],
      timeSpent: 0
    } as MockTask
  }
}

/**
 * Mock AI API
 */
export const mockAIAPI = {
  generateTasks: async (description: string) => {
    await delay(2000) // Simulate AI processing
    return {
      tasks: [
        { title: 'Setup project structure', description: 'Initialize project with Next.js', priority: 'high' as RequirementPriority },
        { title: 'Configure database', description: 'Setup Supabase database', priority: 'high' as RequirementPriority },
        { title: 'Implement authentication', description: 'Add user login/register', priority: 'critical' as RequirementPriority },
        { title: 'Create dashboard', description: 'Build main dashboard UI', priority: 'medium' as RequirementPriority },
        { title: 'Write tests', description: 'Add unit and integration tests', priority: 'medium' as RequirementPriority },
      ],
      labels: ['backend', 'frontend', 'testing', 'security'],
      milestones: ['Phase 1: Setup', 'Phase 2: Development', 'Phase 3: Testing']
    }
  },
  
  generateDiagram: async (requirement: string, type: string) => {
    await delay(1500)
    return `graph TD
    A[User] -->|Login| B[Auth Service]
    B -->|Validate| C[Database]
    C -->|Success| D[Dashboard]
    C -->|Failure| E[Error Page]`
  },
  
  generateTestScenarios: async (requirement: string) => {
    await delay(1800)
    return [
      {
        title: 'Happy Path - Successful Login',
        given: 'User has valid credentials',
        when: 'User submits login form',
        then: 'User is redirected to dashboard'
      },
      {
        title: 'Sad Path - Invalid Credentials',
        given: 'User has invalid credentials',
        when: 'User submits login form',
        then: 'Error message is displayed'
      },
      {
        title: 'Edge Case - Empty Fields',
        given: 'User leaves fields empty',
        when: 'User submits login form',
        then: 'Validation errors are shown'
      }
    ]
  }
}

/**
 * Mock Chart Data Generators
 */
export const mockChartData = {
  workloadDistribution: () => [
    { name: 'John Doe', tasks: 12, hours: 96 },
    { name: 'Jane Smith', tasks: 8, hours: 64 },
    { name: 'Bob Wilson', tasks: 10, hours: 80 },
    { name: 'Alice Johnson', tasks: 6, hours: 48 },
    { name: 'Charlie Brown', tasks: 4, hours: 32 },
  ],
  
  burndownChart: () => {
    const data = []
    for (let i = 0; i <= 14; i++) {
      data.push({
        day: i,
        ideal: 100 - (i * 7.14),
        actual: 100 - (i * 6.5) + (Math.random() * 10 - 5)
      })
    }
    return data
  },
  
  costTrends: () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
    return months.map((month, i) => ({
      month,
      estimated: 200000 + (i * 50000),
      actual: 180000 + (i * 55000) + (Math.random() * 20000)
    }))
  }
}

// Export all mock data
export const mockData = {
  users: mockUsers,
  projects: mockProjects,
  tasks: mockTasks,
  requirements: mockRequirements,
  epics: mockEpics,
  risks: mockRisks,
  milestones: mockMilestones,
  testCases: mockTestCases
}
