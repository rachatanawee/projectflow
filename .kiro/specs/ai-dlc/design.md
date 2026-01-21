# Design Document: ProjectFlow Project Management Application

## Overview

ProjectFlow is a Next.js 16 web application that serves as an intelligent project management layer on top of self-hosted GitLab CE instances. The system leverages AI capabilities to automate task generation, diagram creation, test scenario generation, and documentation while providing enhanced project management features including requirement tracking, virtual epics, Gantt charts, cost tracking, and risk management.

The application follows a modern web architecture using:
- **Frontend**: Next.js 16 with React Server Components and App Router
- **Styling**: Tailwind CSS with Shadcn UI components
- **Backend**: Supabase for database, authentication, and real-time features
- **Runtime**: Bun for fast JavaScript/TypeScript execution
- **External Integrations**: GitLab CE API, configurable AI providers (OpenAI, Anthropic, custom)

### Key Design Principles

1. **Multi-tenancy**: Each user can create multiple projects with isolated configurations
2. **Flexible Integration**: Per-project GitLab and AI provider configuration
3. **AI-First**: Leverage AI for automation while maintaining user control
4. **Real-time Collaboration**: Use Supabase real-time for notifications and updates
5. **Security**: Encrypt sensitive credentials, implement row-level security
6. **Performance**: Cache GitLab data, optimize API calls, use server components

## Architecture

### System Architecture

```mermaid
graph TB
    subgraph "Client Layer"
        Browser[Web Browser]
    end
    
    subgraph "Next.js Application"
        AppRouter[App Router]
        ServerComponents[Server Components]
        ClientComponents[Client Components]
        APIRoutes[API Routes]
    end
    
    subgraph "Backend Services"
        Supabase[(Supabase)]
        SupabaseAuth[Supabase Auth]
        SupabaseDB[PostgreSQL]
        SupabaseRealtime[Realtime]
    end
    
    subgraph "External Services"
        GitLabCE[GitLab CE API]
        AIProvider[AI Provider API]
    end
    
    Browser --> AppRouter
    AppRouter --> ServerComponents
    AppRouter --> ClientComponents
    ClientComponents --> APIRoutes
    ServerComponents --> APIRoutes
    
    APIRoutes --> SupabaseAuth
    APIRoutes --> SupabaseDB
    APIRoutes --> SupabaseRealtime
    APIRoutes --> GitLabCE
    APIRoutes --> AIProvider
    
    SupabaseAuth --> SupabaseDB
    SupabaseRealtime --> SupabaseDB
```

### Application Layers

1. **Presentation Layer** (Next.js App Router)
   - Server Components for initial page loads and SEO
   - Client Components for interactive features
   - Shadcn UI components for consistent design
   - Tailwind CSS for styling

2. **API Layer** (Next.js API Routes)
   - RESTful endpoints for client-server communication
   - Server actions for form submissions
   - Middleware for authentication and authorization
   - Rate limiting and error handling

3. **Business Logic Layer**
   - Service classes for domain logic
   - GitLab API client wrapper
   - AI provider abstraction layer
   - Data transformation and validation

4. **Data Layer** (Supabase)
   - PostgreSQL database with row-level security
   - Real-time subscriptions for live updates
   - Encrypted storage for sensitive credentials
   - Caching layer for GitLab data

5. **Integration Layer**
   - GitLab CE API client
   - AI provider clients (OpenAI, Anthropic, custom)
   - Webhook handlers for GitLab events

## Components and Interfaces

### Core Components

#### 1. Authentication Service

**Responsibilities:**
- User registration and login via Supabase Auth
- Session management
- Token refresh and validation

**Interface:**
```typescript
interface AuthService {
  signUp(email: string, password: string): Promise<User>
  signIn(email: string, password: string): Promise<Session>
  signOut(): Promise<void>
  getCurrentUser(): Promise<User | null>
  refreshSession(): Promise<Session>
}
```

#### 2. Project Service

**Responsibilities:**
- CRUD operations for projects
- Project member management
- Project configuration (GitLab, AI provider)
- Access control validation

**Interface:**
```typescript
interface ProjectService {
  createProject(data: CreateProjectInput): Promise<Project>
  getProject(projectId: string): Promise<Project>
  updateProject(projectId: string, data: UpdateProjectInput): Promise<Project>
  deleteProject(projectId: string): Promise<void>
  listUserProjects(userId: string): Promise<Project[]>
  
  addMember(projectId: string, userId: string, role: Role): Promise<ProjectMember>
  removeMember(projectId: string, userId: string): Promise<void>
  updateMemberRole(projectId: string, userId: string, role: Role): Promise<ProjectMember>
  
  updateConfiguration(projectId: string, config: ProjectConfiguration): Promise<void>
  validateGitLabConnection(config: GitLabConfig): Promise<boolean>
}
```

#### 3. GitLab Integration Service

**Responsibilities:**
- Wrapper around GitLab CE API
- Authentication with project-specific tokens
- Rate limiting and retry logic
- Response caching
- Error handling and transformation

**Interface:**
```typescript
interface GitLabService {
  // Projects
  getGitLabProject(projectId: string, gitlabProjectId: string): Promise<GitLabProject>
  
  // Issues
  listIssues(projectId: string, filters: IssueFilters): Promise<Issue[]>
  getIssue(projectId: string, issueId: string): Promise<Issue>
  createIssue(projectId: string, data: CreateIssueInput): Promise<Issue>
  updateIssue(projectId: string, issueId: string, data: UpdateIssueInput): Promise<Issue>
  
  // Labels
  createLabel(projectId: string, data: CreateLabelInput): Promise<Label>
  listLabels(projectId: string): Promise<Label[]>
  
  // Milestones
  createMilestone(projectId: string, data: CreateMilestoneInput): Promise<Milestone>
  listMilestones(projectId: string): Promise<Milestone[]>
  getMilestone(projectId: string, milestoneId: string): Promise<Milestone>
  
  // Members
  listProjectMembers(projectId: string): Promise<GitLabMember[]>
  
  // Time Tracking
  getTimeStats(projectId: string, issueId: string): Promise<TimeStats>
}
```

#### 4. AI Provider Service

**Responsibilities:**
- Abstract interface for multiple AI providers
- Provider selection based on project configuration
- Prompt engineering for different use cases
- Response parsing and validation
- Error handling and fallbacks

**Interface:**
```typescript
interface AIProviderService {
  generateTasks(projectId: string, description: string): Promise<GeneratedTasks>
  generateDiagram(projectId: string, requirement: string, diagramType: DiagramType): Promise<MermaidCode>
  generateTestScenarios(projectId: string, requirement: string): Promise<TestScenario[]>
  generatePlaywrightScaffolding(projectId: string, scenarios: TestScenario[]): Promise<string>
  extractActionItems(projectId: string, meetingNotes: string): Promise<ActionItem[]>
  generateDocumentation(projectId: string, milestoneData: MilestoneData): Promise<string>
}

interface AIProvider {
  name: string
  generateCompletion(prompt: string, options: CompletionOptions): Promise<string>
  validateCredentials(credentials: AICredentials): Promise<boolean>
}
```

#### 5. Requirement Service

**Responsibilities:**
- CRUD operations for requirements
- Linking requirements to GitLab issues
- Status tracking and history
- Category/epic organization

**Interface:**
```typescript
interface RequirementService {
  createRequirement(projectId: string, data: CreateRequirementInput): Promise<Requirement>
  getRequirement(requirementId: string): Promise<Requirement>
  updateRequirement(requirementId: string, data: UpdateRequirementInput): Promise<Requirement>
  deleteRequirement(requirementId: string): Promise<void>
  listRequirements(projectId: string, filters: RequirementFilters): Promise<Requirement[]>
  
  linkIssue(requirementId: string, issueId: string): Promise<void>
  unlinkIssue(requirementId: string, issueId: string): Promise<void>
  getLinkedIssues(requirementId: string): Promise<Issue[]>
  
  updateStatus(requirementId: string, status: RequirementStatus): Promise<Requirement>
  getStatusHistory(requirementId: string): Promise<StatusChange[]>
}
```

#### 6. Epic Service

**Responsibilities:**
- Virtual epic management (stored in Supabase)
- Issue linking via GitLab labels
- Progress calculation
- Hierarchical organization

**Interface:**
```typescript
interface EpicService {
  createEpic(projectId: string, data: CreateEpicInput): Promise<Epic>
  getEpic(epicId: string): Promise<Epic>
  updateEpic(epicId: string, data: UpdateEpicInput): Promise<Epic>
  deleteEpic(epicId: string): Promise<void>
  listEpics(projectId: string): Promise<Epic[]>
  
  linkIssue(epicId: string, issueId: string): Promise<void>
  unlinkIssue(epicId: string, issueId: string): Promise<void>
  getLinkedIssues(epicId: string): Promise<Issue[]>
  
  calculateProgress(epicId: string): Promise<EpicProgress>
}
```

#### 7. Gantt Chart Service

**Responsibilities:**
- Fetch and transform issue data for Gantt visualization
- Calculate task dependencies
- Handle date calculations and positioning
- Group by milestones

**Interface:**
```typescript
interface GanttService {
  getGanttData(projectId: string, filters: GanttFilters): Promise<GanttData>
  calculateTaskPosition(issue: Issue): TaskPosition
  identifyDependencies(issues: Issue[]): Dependency[]
  groupByMilestone(issues: Issue[]): MilestoneGroup[]
}
```

#### 8. Dashboard Service

**Responsibilities:**
- Aggregate metrics from multiple sources
- Calculate KPIs and statistics
- Cache computed metrics
- Real-time updates

**Interface:**
```typescript
interface DashboardService {
  getProjectMetrics(projectId: string): Promise<ProjectMetrics>
  getIssueStatistics(projectId: string): Promise<IssueStatistics>
  getMilestoneProgress(projectId: string): Promise<MilestoneProgress[]>
  getTeamWorkload(projectId: string): Promise<TeamWorkload>
  getCostMetrics(projectId: string): Promise<CostMetrics>
  getRiskSummary(projectId: string): Promise<RiskSummary>
}
```

#### 9. Cost Tracking Service

**Responsibilities:**
- Calculate costs based on time tracking and rates
- Budget management
- Profitability analysis
- Cost breakdown by various dimensions

**Interface:**
```typescript
interface CostTrackingService {
  setRoleRate(projectId: string, role: Role, hourlyRate: number): Promise<void>
  getRoleRates(projectId: string): Promise<RoleRate[]>
  
  calculateIssueCost(projectId: string, issueId: string): Promise<number>
  calculateEpicCost(projectId: string, epicId: string): Promise<number>
  calculateProjectCost(projectId: string): Promise<CostBreakdown>
  
  setBudget(projectId: string, budget: number): Promise<void>
  getBudgetUtilization(projectId: string): Promise<BudgetUtilization>
  
  analyzeProfitability(projectId: string): Promise<ProfitabilityAnalysis>
}
```

#### 10. Risk Management Service

**Responsibilities:**
- CRUD operations for risks
- Risk scoring and prioritization
- Status tracking
- Linking to issues/epics

**Interface:**
```typescript
interface RiskService {
  createRisk(projectId: string, data: CreateRiskInput): Promise<Risk>
  getRisk(riskId: string): Promise<Risk>
  updateRisk(riskId: string, data: UpdateRiskInput): Promise<Risk>
  deleteRisk(riskId: string): Promise<void>
  listRisks(projectId: string, filters: RiskFilters): Promise<Risk[]>
  
  calculateRiskScore(impact: number, probability: number): number
  updateStatus(riskId: string, status: RiskStatus): Promise<Risk>
  linkToIssue(riskId: string, issueId: string): Promise<void>
}
```

#### 11. Notification Service

**Responsibilities:**
- Create and manage notifications
- Real-time delivery via Supabase
- Notification preferences
- Activity feed generation

**Interface:**
```typescript
interface NotificationService {
  createNotification(userId: string, data: CreateNotificationInput): Promise<Notification>
  listNotifications(userId: string, filters: NotificationFilters): Promise<Notification[]>
  markAsRead(notificationId: string): Promise<void>
  markAllAsRead(userId: string): Promise<void>
  
  updatePreferences(userId: string, projectId: string, preferences: NotificationPreferences): Promise<void>
  getPreferences(userId: string, projectId: string): Promise<NotificationPreferences>
  
  getActivityFeed(projectId: string, limit: number): Promise<Activity[]>
}
```

#### 12. SRS Export Service

**Responsibilities:**
- Generate Software Requirements Specification documents
- Format requirements in professional document structure
- Export to MS Word (.docx) format
- Support customizable templates and sections
- Include project metadata and revision history

**Interface:**
```typescript
interface SRSExportService {
  exportToWord(projectId: string, options: SRSExportOptions): Promise<Blob>
  generateSRSContent(projectId: string, requirementIds?: string[]): Promise<SRSDocument>
  applyTemplate(content: SRSDocument, template: SRSTemplate): Promise<FormattedDocument>
  createCoverPage(project: Project, metadata: DocumentMetadata): CoverPage
  createTableOfContents(sections: Section[]): TableOfContents
  formatRequirements(requirements: Requirement[], groupBy: 'category' | 'priority' | 'status'): FormattedSection[]
  generateRevisionHistory(projectId: string): RevisionHistory[]
  createGlossary(terms: GlossaryTerm[]): GlossarySection
}

interface SRSExportOptions {
  requirementIds?: string[]  // Export specific requirements only
  includeAcceptanceCriteria: boolean
  includeLinkedTasks: boolean
  includeProgressTracking: boolean
  groupBy: 'category' | 'priority' | 'status'
  template?: SRSTemplate
  metadata: DocumentMetadata
}

interface SRSDocument {
  coverPage: CoverPage
  tableOfContents: TableOfContents
  introduction: IntroductionSection
  glossary: GlossarySection
  requirements: RequirementSection[]
  revisionHistory: RevisionHistory[]
}

interface DocumentMetadata {
  projectName: string
  version: string
  date: Date
  author: string
  company?: string
  status: 'Draft' | 'Review' | 'Approved' | 'Final'
}

interface SRSTemplate {
  id: string
  name: string
  styles: DocumentStyles
  sections: TemplateSection[]
  headerFooter: HeaderFooterConfig
}
```

**Implementation Notes:**
- Use `docx` library (npm package) for generating MS Word documents
- Support IEEE 830-1998 SRS standard structure
- Apply professional formatting with consistent styles
- Include hyperlinked table of contents
- Generate documents server-side for better performance
- Cache generated documents for quick re-download

## Data Models

### Supabase Database Schema

#### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### Projects Table
```sql
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  owner_id UUID REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### Project Configurations Table
```sql
CREATE TABLE project_configurations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE UNIQUE,
  
  -- GitLab Configuration
  gitlab_url TEXT,
  gitlab_token TEXT, -- Encrypted
  gitlab_project_id TEXT,
  
  -- AI Provider Configuration
  ai_provider TEXT, -- 'openai', 'anthropic', 'custom'
  ai_api_key TEXT, -- Encrypted
  ai_api_url TEXT, -- For custom providers
  ai_model TEXT,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### Project Members Table
```sql
CREATE TABLE project_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('developer', 'business_analyst', 'project_manager')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(project_id, user_id)
);
```

#### Requirements Table
```sql
CREATE TABLE requirements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  priority TEXT CHECK (priority IN ('low', 'medium', 'high', 'critical')),
  status TEXT CHECK (status IN ('draft', 'approved', 'in_progress', 'completed', 'rejected')),
  category TEXT,
  owner_id UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### Requirement Issue Links Table
```sql
CREATE TABLE requirement_issue_links (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  requirement_id UUID REFERENCES requirements(id) ON DELETE CASCADE,
  gitlab_issue_id TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(requirement_id, gitlab_issue_id)
);
```

#### Requirement Diagrams Table
```sql
CREATE TABLE requirement_diagrams (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  requirement_id UUID REFERENCES requirements(id) ON DELETE CASCADE,
  diagram_type TEXT CHECK (diagram_type IN ('sequence', 'er', 'flowchart', 'class')),
  mermaid_code TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### Test Scenarios Table
```sql
CREATE TABLE test_scenarios (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  requirement_id UUID REFERENCES requirements(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  given_text TEXT,
  when_text TEXT,
  then_text TEXT,
  scenario_type TEXT CHECK (scenario_type IN ('happy_path', 'sad_path', 'edge_case')),
  playwright_code TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### Epics Table
```sql
CREATE TABLE epics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT CHECK (status IN ('planning', 'in_progress', 'completed', 'cancelled')),
  gitlab_label_name TEXT NOT NULL, -- Label used to identify issues in GitLab
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### Epic Issue Links Table
```sql
CREATE TABLE epic_issue_links (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  epic_id UUID REFERENCES epics(id) ON DELETE CASCADE,
  gitlab_issue_id TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(epic_id, gitlab_issue_id)
);
```

#### Role Rates Table
```sql
CREATE TABLE role_rates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('developer', 'business_analyst', 'project_manager')),
  hourly_rate DECIMAL(10, 2) NOT NULL,
  currency TEXT DEFAULT 'USD',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(project_id, role)
);
```

#### Project Budgets Table
```sql
CREATE TABLE project_budgets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE UNIQUE,
  budget_amount DECIMAL(12, 2) NOT NULL,
  currency TEXT DEFAULT 'USD',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### Risks Table
```sql
CREATE TABLE risks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  impact INTEGER CHECK (impact BETWEEN 1 AND 5),
  probability INTEGER CHECK (probability BETWEEN 1 AND 5),
  mitigation_plan TEXT,
  status TEXT CHECK (status IN ('identified', 'mitigating', 'resolved', 'occurred')),
  owner_id UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### Risk Issue Links Table
```sql
CREATE TABLE risk_issue_links (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  risk_id UUID REFERENCES risks(id) ON DELETE CASCADE,
  gitlab_issue_id TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(risk_id, gitlab_issue_id)
);
```

#### Meeting Notes Table
```sql
CREATE TABLE meeting_notes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  transcript TEXT NOT NULL,
  meeting_date TIMESTAMPTZ,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### Generated Documentation Table
```sql
CREATE TABLE generated_documentation (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  milestone_id TEXT, -- GitLab milestone ID
  content TEXT NOT NULL,
  format TEXT CHECK (format IN ('markdown', 'pdf')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### Notifications Table
```sql
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  message TEXT,
  link TEXT,
  read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### Notification Preferences Table
```sql
CREATE TABLE notification_preferences (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  issue_assigned BOOLEAN DEFAULT TRUE,
  issue_mentioned BOOLEAN DEFAULT TRUE,
  requirement_updated BOOLEAN DEFAULT TRUE,
  risk_created BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, project_id)
);
```

#### GitLab Cache Table
```sql
CREATE TABLE gitlab_cache (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  cache_key TEXT NOT NULL,
  cache_data JSONB NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(project_id, cache_key)
);
```

### TypeScript Type Definitions

```typescript
// Core Types
type Role = 'developer' | 'business_analyst' | 'project_manager'
type RequirementStatus = 'draft' | 'approved' | 'in_progress' | 'completed' | 'rejected'
type RequirementPriority = 'low' | 'medium' | 'high' | 'critical'
type EpicStatus = 'planning' | 'in_progress' | 'completed' | 'cancelled'
type RiskStatus = 'identified' | 'mitigating' | 'resolved' | 'occurred'
type DiagramType = 'sequence' | 'er' | 'flowchart' | 'class'
type ScenarioType = 'happy_path' | 'sad_path' | 'edge_case'
type AIProviderType = 'openai' | 'anthropic' | 'custom'

// Domain Models
interface User {
  id: string
  email: string
  createdAt: Date
  updatedAt: Date
}

interface Project {
  id: string
  name: string
  description?: string
  ownerId: string
  createdAt: Date
  updatedAt: Date
}

interface ProjectConfiguration {
  id: string
  projectId: string
  gitlabUrl?: string
  gitlabToken?: string // Encrypted
  gitlabProjectId?: string
  aiProvider?: AIProviderType
  aiApiKey?: string // Encrypted
  aiApiUrl?: string
  aiModel?: string
  createdAt: Date
  updatedAt: Date
}

interface ProjectMember {
  id: string
  projectId: string
  userId: string
  role: Role
  createdAt: Date
}

interface Requirement {
  id: string
  projectId: string
  title: string
  description?: string
  priority?: RequirementPriority
  status: RequirementStatus
  category?: string
  ownerId?: string
  createdAt: Date
  updatedAt: Date
}

interface Epic {
  id: string
  projectId: string
  title: string
  description?: string
  status: EpicStatus
  gitlabLabelName: string
  createdAt: Date
  updatedAt: Date
}

interface Risk {
  id: string
  projectId: string
  title: string
  description?: string
  impact: number // 1-5
  probability: number // 1-5
  mitigationPlan?: string
  status: RiskStatus
  ownerId?: string
  createdAt: Date
  updatedAt: Date
}

interface TestScenario {
  id: string
  requirementId: string
  title: string
  givenText?: string
  whenText?: string
  thenText?: string
  scenarioType: ScenarioType
  playwrightCode?: string
  createdAt: Date
  updatedAt: Date
}

interface Notification {
  id: string
  userId: string
  projectId: string
  type: string
  title: string
  message?: string
  link?: string
  read: boolean
  createdAt: Date
}

// GitLab API Types
interface GitLabProject {
  id: string
  name: string
  description?: string
  webUrl: string
}

interface Issue {
  id: string
  iid: number
  title: string
  description?: string
  state: 'opened' | 'closed'
  labels: string[]
  assignees: GitLabUser[]
  milestone?: Milestone
  dueDate?: Date
  timeStats: TimeStats
  webUrl: string
}

interface Label {
  id: string
  name: string
  color: string
  description?: string
}

interface Milestone {
  id: string
  iid: number
  title: string
  description?: string
  dueDate?: Date
  startDate?: Date
  state: 'active' | 'closed'
}

interface GitLabUser {
  id: string
  username: string
  name: string
  email?: string
  avatarUrl?: string
}

interface TimeStats {
  timeEstimate: number // seconds
  totalTimeSpent: number // seconds
  humanTimeEstimate?: string
  humanTotalTimeSpent?: string
}

// AI Generated Types
interface GeneratedTasks {
  tasks: GeneratedTask[]
  labels: GeneratedLabel[]
  milestones: GeneratedMilestone[]
}

interface GeneratedTask {
  title: string
  description: string
  labels: string[]
  milestone?: string
  assignee?: string
  dueDate?: Date
  timeEstimate?: number
}

interface GeneratedLabel {
  name: string
  color: string
  description?: string
}

interface GeneratedMilestone {
  title: string
  description?: string
  dueDate?: Date
}

interface ActionItem {
  title: string
  description: string
  assignee?: string
  dueDate?: Date
  priority?: RequirementPriority
}

// Dashboard Types
interface ProjectMetrics {
  totalIssues: number
  openIssues: number
  closedIssues: number
  inProgressIssues: number
  totalRequirements: number
  completedRequirements: number
  totalEpics: number
  completedEpics: number
  totalCost: number
  budgetUtilization: number
  highRisks: number
}

interface CostBreakdown {
  totalCost: number
  byMember: MemberCost[]
  byRole: RoleCost[]
  byEpic: EpicCost[]
  byMilestone: MilestoneCost[]
}

interface MemberCost {
  userId: string
  userName: string
  role: Role
  timeSpent: number
  cost: number
}

interface BudgetUtilization {
  budget: number
  spent: number
  remaining: number
  utilizationPercentage: number
  isOverBudget: boolean
}
```



## UI/UX Design

### Application Layout

```
┌─────────────────────────────────────────────────────────┐
│  Header: Logo | Project Selector | User Menu            │
├──────────┬──────────────────────────────────────────────┤
│          │                                              │
│ Sidebar  │           Main Content Area                 │
│          │                                              │
│ - Dashboard                                             │
│ - Tasks    │  Dynamic content based on selected route  │
│ - Gantt    │                                            │
│ - Requirements                                          │
│ - Epics    │                                            │
│ - Team     │                                            │
│ - Risks    │                                            │
│ - Settings │                                            │
│          │                                              │
└──────────┴──────────────────────────────────────────────┘
```

### Split-Panel Layout Pattern

The Tasks and Requirements pages use a split-panel layout with collapsible functionality:

```
┌─────────────────────────────────────────────────────────┐
│  Header: Logo | Project Selector | User Menu            │
├──────────┬──────────────────────────────────────────────┤
│          │                                              │
│ Sidebar  │  ┌──────────────┬──────────────┐            │
│          │  │              │              │            │
│          │  │  Left Panel  │ Right Panel  │            │
│          │  │  (AI Tool)   │ (Content)    │            │
│          │  │              │              │            │
│          │  │  [<]         │         [>]  │            │
│          │  │              │              │            │
│          │  └──────────────┴──────────────┘            │
│          │                                              │
└──────────┴──────────────────────────────────────────────┘

Collapsed Left Panel:
┌─────────────────────────────────────────────────────────┐
│  Header: Logo | Project Selector | User Menu            │
├──────────┬──────────────────────────────────────────────┤
│          │                                              │
│ Sidebar  │  ┌─┬────────────────────────────┐           │
│          │  │[│    Right Panel (Expanded)  │           │
│          │  │>│                            │           │
│          │  │]│                            │           │
│          │  └─┴────────────────────────────┘           │
│          │                                              │
└──────────┴──────────────────────────────────────────────┘
```

**Implementation Details:**
- Left panel contains AI tools (Task Generator, Requirements Analyzer)
- Right panel contains content lists (Tasks, Requirements)
- Collapse buttons with ChevronLeft/ChevronRight icons
- Smooth CSS transitions (transition-all class)
- Collapsed panel shows only expand button (w-16 width)
- Expanded panels use flex-1 for equal distribution
- State managed in component with useState hooks
- Session persistence via localStorage or user preferences

### Key UI Components

#### 1. Project Selector
- Dropdown in header showing current project
- Search and filter projects
- Quick project switching
- "Create New Project" action

#### 2. Dashboard Cards
- Metric cards (issues, requirements, costs)
- Charts (workload distribution, burndown, cost trends)
- Recent activity feed
- At-risk items alerts

#### 3. Split-Panel Collapsible Layout
- **Left Panel**: AI generator/analyzer with collapsible functionality
- **Right Panel**: Content list (tasks, requirements) with collapsible functionality
- **Collapse Buttons**: ChevronLeft/ChevronRight icons for panel control
- **Responsive Width**: Panels expand to fill available space when opposite panel collapses
- **Smooth Transitions**: CSS transitions for collapse/expand animations
- **Session Persistence**: Panel state saved in user session
- **Usage**: Tasks page (AI generator + task list), Requirements page (AI analyzer + requirements list)

#### 4. Chat-Based AI Interface
- **Message History**: Scrollable conversation display with user and assistant messages
- **Message Alignment**: User messages right-aligned (purple background), assistant messages left-aligned (gray background)
- **Timestamps**: Display time for each message
- **AI Icon**: Sparkles icon for assistant messages
- **Empty State**: Helpful placeholder when chat is empty
- **Keyboard Shortcuts**: Cmd/Ctrl + Enter to submit
- **Action Buttons**: 
  - "Generate/Refine" - Submit current prompt
  - "Add More" - Submit and continue refinement
  - "Reset" - Clear chat history
- **Auto-scroll**: Automatically scroll to latest message

#### 5. Review & Submit Dialog
- **Modal Dialog**: Full-screen overlay for reviewing generated content
- **Editable Cards**: Each generated item displayed in an editable card
- **Inline Editing**: Edit title, description, priority, due date, estimate directly
- **Delete Action**: Remove individual items from the batch
- **Bulk Actions**: Submit all items to GitLab at once
- **Preview Mode**: Review before committing to GitLab
- **Validation**: Disable submit if no items remain

#### 6. Task/Issue List
- Card-based layout with status icons
- Search and filter controls (status, priority)
- Badge display for status, priority, assignee, due date
- Sync button for GitLab integration
- Generated tasks preview section (purple background)
- Inline task details with truncation

#### 7. Gantt Chart
- Interactive timeline with zoom/pan controls
- Drag-and-drop task scheduling
- Milestone markers with diamond shapes
- Tasks grouped by milestone with collapse/expand
- Unscheduled tasks section
- AI Task Generation Dialog integrated
- Review Dialog with timeline preview
- Sticky headers and columns

#### 8. Requirements Management
- **Inline Editing**: Edit title, description directly in the list
- **Dropdown Controls**: Epic assignment, priority (MoSCoW), category selection
- **Progress Tracking**: Visual progress bar showing completed/total tasks
- **Acceptance Criteria Display**: Checkmark list of criteria per requirement
- **Generate Tasks Button**: Per-requirement action to create tasks
- **AI Analyzer Panel**: Extract requirements from meeting transcripts
- **MoSCoW Prioritization**: Must Have, Should Have, Could Have, Won't Have

#### 9. Forms
- React Hook Form with Zod validation
- Inline error messages
- Auto-save drafts
- Loading states with skeleton screens

### Navigation Patterns

1. **Breadcrumb Navigation**: Project > Section > Item
2. **Sidebar Navigation**: Persistent left sidebar with icons and labels
3. **Context Menus**: Right-click actions on items
4. **Keyboard Shortcuts**: Quick actions (Cmd+K for command palette, Cmd/Ctrl+Enter for AI submission)

### Chat-Based AI Workflow

The AI task generation and requirements extraction features use a conversational interface:

**Workflow Steps:**
1. **Initial Prompt**: User enters description of what they want to build
2. **AI Generation**: System generates initial set of tasks/requirements
3. **Review**: User reviews generated content in chat context
4. **Refinement**: User clicks "Add More" to provide additional details
5. **Iteration**: Steps 2-4 repeat until user is satisfied
6. **Review Dialog**: User clicks "Review & Submit" to see all generated items
7. **Bulk Edit**: User edits items inline (title, description, priority, dates)
8. **Submission**: User submits batch to GitLab

**Chat Interface Components:**
```typescript
// Chat message display
<div className="space-y-3 max-h-[400px] overflow-y-auto">
  {chatHistory.map((message, index) => (
    <div className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[85%] rounded-lg p-3 ${
        message.role === 'user'
          ? 'bg-purple-600 text-white'
          : 'bg-gray-100 text-gray-900'
      }`}>
        {message.role === 'assistant' && <Sparkles className="h-3 w-3" />}
        <p className="text-sm">{message.content}</p>
        <p className="text-xs">{message.timestamp.toLocaleTimeString()}</p>
      </div>
    </div>
  ))}
</div>

// Input area with action buttons
<Textarea
  placeholder="Describe what you want to build..."
  value={currentPrompt}
  onChange={(e) => setCurrentPrompt(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleGenerate()
    }
  }}
/>
<div className="flex gap-2">
  <Button onClick={handleReset}>Reset</Button>
  <Button onClick={handleAddMore}>Add More</Button>
  <Button onClick={handleGenerate}>Generate</Button>
</div>
```

**Sprint Configuration:**
- Start date picker
- Duration dropdown (1-4 weeks)
- Displayed above chat interface
- Used to calculate task due dates
- Persisted in conversation context

**Empty State:**
```typescript
<div className="flex flex-col items-center justify-center h-64">
  <Sparkles className="h-12 w-12 text-gray-300 mb-3" />
  <h3 className="text-base font-semibold">Start Generating Tasks</h3>
  <p className="text-sm text-gray-500">
    Describe what you want to build, and I'll generate tasks.
    You can refine and add more details as we go.
  </p>
</div>
```

### Review and Bulk Edit Pattern

After AI generation, users review and edit content before submitting to GitLab:

**Review Dialog Structure:**
```typescript
<Dialog open={showReviewDialog}>
  <DialogHeader>
    <DialogTitle>Review Generated Tasks</DialogTitle>
    <DialogDescription>
      Review and edit the AI-generated tasks before submitting to GitLab
    </DialogDescription>
  </DialogHeader>
  
  <div className="space-y-3 py-4">
    {generatedTasks.map((task, index) => (
      <Card key={index}>
        <CardContent className="p-4">
          <Input
            value={task.title}
            onChange={(e) => handleEdit(index, 'title', e.target.value)}
          />
          <Textarea
            value={task.description}
            onChange={(e) => handleEdit(index, 'description', e.target.value)}
          />
          <div className="grid grid-cols-3 gap-3">
            <Select value={task.priority} onValueChange={(v) => handleEdit(index, 'priority', v)}>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
            </Select>
            <Input
              type="date"
              value={task.dueDate}
              onChange={(e) => handleEdit(index, 'dueDate', e.target.value)}
            />
            <Input
              type="number"
              value={task.estimate}
              onChange={(e) => handleEdit(index, 'estimate', e.target.value)}
            />
          </div>
          <Button onClick={() => handleDelete(index)}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    ))}
  </div>
  
  <DialogFooter>
    <Button variant="outline" onClick={onCancel}>Cancel</Button>
    <Button onClick={onSubmit}>Submit to GitLab ({count} tasks)</Button>
  </DialogFooter>
</Dialog>
```

**Features:**
- Editable fields for all task properties
- Delete button per task
- Real-time validation
- Submit count in button
- Cancel without saving

### Inline Editing Pattern

Requirements and other entities support inline editing without dialogs:

**Implementation:**
```typescript
// Editable title
<input
  type="text"
  value={requirement.title}
  onChange={(e) => updateRequirement(req.id, { title: e.target.value })}
  className="font-semibold text-lg border-0 focus:outline-none"
/>

// Editable description
<textarea
  value={requirement.description}
  onChange={(e) => updateRequirement(req.id, { description: e.target.value })}
  className="w-full p-2 border rounded"
  rows={3}
/>

// Dropdown selectors
<select
  value={requirement.epic}
  onChange={(e) => updateRequirement(req.id, { epic: e.target.value })}
>
  <option value="">No Epic</option>
  {epics.map(epic => <option key={epic} value={epic}>{epic}</option>)}
</select>

<select
  value={requirement.priority}
  onChange={(e) => updateRequirement(req.id, { priority: e.target.value })}
>
  <option value="must">Must Have</option>
  <option value="should">Should Have</option>
  <option value="could">Could Have</option>
  <option value="wont">Won't Have</option>
</select>
```

**Benefits:**
- Immediate feedback
- No modal dialogs
- Faster editing workflow
- Optimistic UI updates

### Navigation Patterns

1. **Breadcrumb Navigation**: Project > Section > Item
2. **Sidebar Navigation**: Persistent left sidebar with icons and labels
3. **Context Menus**: Right-click actions on items
4. **Keyboard Shortcuts**: Quick actions (Cmd+K for command palette)

### Responsive Design

- **Desktop (>1024px)**: Full layout with sidebar
- **Tablet (768-1024px)**: Collapsible sidebar, optimized tables
- **Mobile (<768px)**: Bottom navigation, card-based layouts, simplified views

## Security Architecture

### Authentication & Authorization

#### Supabase Auth Integration
```typescript
// Authentication flow
1. User submits email/password
2. Supabase Auth validates credentials
3. JWT token issued with user claims
4. Token stored in httpOnly cookie
5. Middleware validates token on each request
```

#### Row-Level Security (RLS)

```sql
-- Projects: Users can only see projects they own or are members of
CREATE POLICY "Users can view their projects"
ON projects FOR SELECT
USING (
  auth.uid() = owner_id 
  OR auth.uid() IN (
    SELECT user_id FROM project_members WHERE project_id = projects.id
  )
);

-- Project Members: Only owners can manage members
CREATE POLICY "Owners can manage members"
ON project_members FOR ALL
USING (
  auth.uid() IN (
    SELECT owner_id FROM projects WHERE id = project_members.project_id
  )
);

-- Requirements: Project members can view, owners can modify
CREATE POLICY "Members can view requirements"
ON requirements FOR SELECT
USING (
  auth.uid() IN (
    SELECT user_id FROM project_members 
    WHERE project_id = requirements.project_id
  )
);
```

### Data Encryption

#### Sensitive Credentials Storage
```typescript
// Encrypt GitLab tokens and AI API keys before storing
import { createCipheriv, createDecipheriv } from 'crypto'

const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY // 32 bytes
const IV_LENGTH = 16

function encrypt(text: string): string {
  const iv = crypto.randomBytes(IV_LENGTH)
  const cipher = createCipheriv('aes-256-cbc', Buffer.from(ENCRYPTION_KEY), iv)
  let encrypted = cipher.update(text)
  encrypted = Buffer.concat([encrypted, cipher.final()])
  return iv.toString('hex') + ':' + encrypted.toString('hex')
}

function decrypt(text: string): string {
  const parts = text.split(':')
  const iv = Buffer.from(parts.shift()!, 'hex')
  const encrypted = Buffer.from(parts.join(':'), 'hex')
  const decipher = createDecipheriv('aes-256-cbc', Buffer.from(ENCRYPTION_KEY), iv)
  let decrypted = decipher.update(encrypted)
  decrypted = Buffer.concat([decrypted, decipher.final()])
  return decrypted.toString()
}
```

### API Security

1. **Rate Limiting**: 100 requests per minute per user
2. **CORS**: Whitelist allowed origins
3. **Input Validation**: Zod schemas for all inputs
4. **SQL Injection Prevention**: Parameterized queries via Supabase client
5. **XSS Prevention**: Sanitize user inputs, use React's built-in escaping

### Environment Variables

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx...
SUPABASE_SERVICE_ROLE_KEY=eyJxxx...

# Encryption
ENCRYPTION_KEY=32-byte-hex-string

# AI Providers (optional defaults)
OPENAI_API_KEY=sk-xxx
ANTHROPIC_API_KEY=sk-ant-xxx

# GitLab (optional default instance)
DEFAULT_GITLAB_URL=https://gitlab.example.com

# Application
NEXT_PUBLIC_APP_URL=https://projectflow.example.com
NODE_ENV=production
```

## Supabase MCP Integration

### Overview

ProjectFlow can leverage the [Supabase MCP Server](https://supabase.com/docs/guides/getting-started/mcp) to enable AI-assisted database management during development.

### Setup

```json
// .kiro/settings/mcp.json
{
  "mcpServers": {
    "supabase": {
      "command": "npx",
      "args": ["-y", "@supabase/mcp-server"],
      "env": {
        "SUPABASE_ACCESS_TOKEN": "${SUPABASE_ACCESS_TOKEN}",
        "SUPABASE_PROJECT_REF": "${SUPABASE_PROJECT_REF}"
      },
      "disabled": false,
      "autoApprove": [
        "list_tables",
        "describe_table",
        "query_database"
      ]
    }
  }
}
```

### Use Cases

1. **Schema Exploration**: "Show me all tables in the database"
2. **Query Generation**: "Write a query to get all projects with their member counts"
3. **Data Analysis**: "What's the average number of issues per project?"
4. **Migration Assistance**: "Generate a migration to add a 'priority' column to requirements"

### Security Considerations

- **Development Only**: Never use MCP with production databases
- **Limited Scopes**: Grant minimal required permissions
- **Access Token**: Use personal access tokens with expiration
- **Review Changes**: Always review AI-generated queries before execution

## Deployment Strategy

### Docker Containerization

```dockerfile
# Dockerfile
FROM oven/bun:1 AS base

# Install dependencies
FROM base AS deps
WORKDIR /app
COPY package.json bun.lockb ./
RUN bun install --frozen-lockfile

# Build application
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN bun run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["bun", "server.js"]
```

### Docker Compose

```yaml
# docker-compose.yml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_SUPABASE_URL=${NEXT_PUBLIC_SUPABASE_URL}
      - NEXT_PUBLIC_SUPABASE_ANON_KEY=${NEXT_PUBLIC_SUPABASE_ANON_KEY}
      - SUPABASE_SERVICE_ROLE_KEY=${SUPABASE_SERVICE_ROLE_KEY}
      - ENCRYPTION_KEY=${ENCRYPTION_KEY}
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/api/health"]
      interval: 30s
      timeout: 10s
      retries: 3
```

### Environment-Specific Configurations

#### Development
```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=http://localhost:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx...
```

#### Staging
```bash
# .env.staging
NEXT_PUBLIC_SUPABASE_URL=https://staging-xxx.supabase.co
NEXT_PUBLIC_APP_URL=https://staging.projectflow.example.com
```

#### Production
```bash
# .env.production
NEXT_PUBLIC_SUPABASE_URL=https://prod-xxx.supabase.co
NEXT_PUBLIC_APP_URL=https://projectflow.example.com
```

### CI/CD Pipeline

```yaml
# .gitlab-ci.yml
stages:
  - test
  - build
  - deploy

test:
  stage: test
  image: oven/bun:1
  script:
    - bun install
    - bun run lint
    - bun run test
    - bun run test:e2e

build:
  stage: build
  image: docker:latest
  services:
    - docker:dind
  script:
    - docker build -t projectflow:$CI_COMMIT_SHA .
    - docker tag projectflow:$CI_COMMIT_SHA projectflow:latest
    - docker push projectflow:$CI_COMMIT_SHA
    - docker push projectflow:latest
  only:
    - main

deploy:
  stage: deploy
  script:
    - docker-compose pull
    - docker-compose up -d
  only:
    - main
  environment:
    name: production
    url: https://projectflow.example.com
```

## Testing Strategy

### Unit Tests (Jest)

```typescript
// lib/services/__tests__/project-service.test.ts
import { ProjectService } from '../project-service'
import { createMockSupabaseClient } from '@/tests/helpers/supabase-mock'

describe('ProjectService', () => {
  let service: ProjectService
  let mockSupabase: ReturnType<typeof createMockSupabaseClient>

  beforeEach(() => {
    mockSupabase = createMockSupabaseClient()
    service = new ProjectService(mockSupabase)
  })

  describe('createProject', () => {
    it('should create a project with valid data', async () => {
      const projectData = {
        name: 'Test Project',
        description: 'Test Description',
        ownerId: 'user-123'
      }

      mockSupabase.from.mockReturnValue({
        insert: jest.fn().mockReturnValue({
          select: jest.fn().mockReturnValue({
            single: jest.fn().mockResolvedValue({
              data: { id: 'proj-123', ...projectData },
              error: null
            })
          })
        })
      })

      const result = await service.createProject(projectData)

      expect(result).toEqual({ id: 'proj-123', ...projectData })
    })

    it('should throw error when name is missing', async () => {
      await expect(
        service.createProject({ name: '', ownerId: 'user-123' })
      ).rejects.toThrow('Project name is required')
    })
  })
})
```

### Integration Tests

```typescript
// tests/integration/gitlab-integration.test.ts
import { GitLabService } from '@/lib/services/gitlab-service'

describe('GitLab Integration', () => {
  let gitlabService: GitLabService

  beforeAll(() => {
    gitlabService = new GitLabService({
      url: process.env.TEST_GITLAB_URL!,
      token: process.env.TEST_GITLAB_TOKEN!
    })
  })

  it('should fetch project details', async () => {
    const project = await gitlabService.getGitLabProject('test-project-id', '123')
    
    expect(project).toHaveProperty('id')
    expect(project).toHaveProperty('name')
    expect(project).toHaveProperty('webUrl')
  })

  it('should create an issue', async () => {
    const issue = await gitlabService.createIssue('test-project-id', {
      title: 'Test Issue',
      description: 'Test Description'
    })

    expect(issue).toHaveProperty('iid')
    expect(issue.title).toBe('Test Issue')
  })
})
```

### E2E Tests (Playwright)

```typescript
// tests/e2e/project-creation.spec.ts
import { test, expect } from '@playwright/test'

test.describe('Project Creation Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.fill('[name="email"]', 'test@example.com')
    await page.fill('[name="password"]', 'password123')
    await page.click('button[type="submit"]')
    await page.waitForURL('/dashboard')
  })

  test('should create a new project', async ({ page }) => {
    await page.click('text=Create Project')
    await page.fill('[name="name"]', 'E2E Test Project')
    await page.fill('[name="description"]', 'Created by E2E test')
    await page.click('button:has-text("Create")')

    await expect(page.locator('text=E2E Test Project')).toBeVisible()
  })

  test('should configure GitLab connection', async ({ page }) => {
    await page.click('text=E2E Test Project')
    await page.click('text=Settings')
    await page.fill('[name="gitlabUrl"]', 'https://gitlab.example.com')
    await page.fill('[name="gitlabToken"]', 'glpat-xxx')
    await page.click('button:has-text("Test Connection")')

    await expect(page.locator('text=Connection successful')).toBeVisible()
  })
})
```

### Test Coverage Goals

- **Unit Tests**: >80% code coverage
- **Integration Tests**: All external API integrations
- **E2E Tests**: Critical user flows (auth, project creation, task generation)

## Performance Optimization

### Caching Strategy

#### 1. GitLab Data Caching
```typescript
// Cache GitLab responses in Supabase
const CACHE_TTL = 5 * 60 * 1000 // 5 minutes

async function getCachedGitLabData<T>(
  projectId: string,
  cacheKey: string,
  fetcher: () => Promise<T>
): Promise<T> {
  // Check cache
  const cached = await supabase
    .from('gitlab_cache')
    .select('cache_data, expires_at')
    .eq('project_id', projectId)
    .eq('cache_key', cacheKey)
    .single()

  if (cached.data && new Date(cached.data.expires_at) > new Date()) {
    return cached.data.cache_data as T
  }

  // Fetch fresh data
  const data = await fetcher()

  // Update cache
  await supabase.from('gitlab_cache').upsert({
    project_id: projectId,
    cache_key: cacheKey,
    cache_data: data,
    expires_at: new Date(Date.now() + CACHE_TTL).toISOString()
  })

  return data
}
```

#### 2. React Query for Client-Side Caching
```typescript
// app/providers.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
      refetchOnWindowFocus: false
    }
  }
})

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  )
}
```

### Code Splitting & Lazy Loading

```typescript
// Lazy load heavy components
import dynamic from 'next/dynamic'

const GanttChart = dynamic(() => import('@/components/gantt-chart'), {
  loading: () => <GanttChartSkeleton />,
  ssr: false
})

const DiagramRenderer = dynamic(() => import('@/components/diagram-renderer'), {
  loading: () => <div>Loading diagram...</div>
})
```

### Database Query Optimization

```sql
-- Add indexes for frequently queried columns
CREATE INDEX idx_projects_owner_id ON projects(owner_id);
CREATE INDEX idx_project_members_user_id ON project_members(user_id);
CREATE INDEX idx_project_members_project_id ON project_members(project_id);
CREATE INDEX idx_requirements_project_id ON requirements(project_id);
CREATE INDEX idx_requirements_status ON requirements(status);
CREATE INDEX idx_epics_project_id ON epics(project_id);
CREATE INDEX idx_gitlab_cache_project_key ON gitlab_cache(project_id, cache_key);
CREATE INDEX idx_gitlab_cache_expires ON gitlab_cache(expires_at);
```

### Image Optimization

```typescript
// Use Next.js Image component
import Image from 'next/image'

<Image
  src="/logo.png"
  alt="ProjectFlow"
  width={200}
  height={50}
  priority
/>
```

## Monitoring & Observability

### Error Tracking

```typescript
// lib/error-tracking.ts
import * as Sentry from '@sentry/nextjs'

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 0.1
})

export function captureError(error: Error, context?: Record<string, any>) {
  Sentry.captureException(error, { extra: context })
}
```

### Logging

```typescript
// lib/logger.ts
import pino from 'pino'

export const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  transport: {
    target: 'pino-pretty',
    options: {
      colorize: true
    }
  }
})

// Usage
logger.info({ projectId, userId }, 'Project created')
logger.error({ error, projectId }, 'Failed to fetch GitLab data')
```

### Health Checks

```typescript
// app/api/health/route.ts
import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET() {
  try {
    // Check Supabase connection
    const supabase = createClient()
    const { error } = await supabase.from('projects').select('count').limit(1)
    
    if (error) throw error

    return NextResponse.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      services: {
        database: 'up',
        api: 'up'
      }
    })
  } catch (error) {
    return NextResponse.json(
      {
        status: 'unhealthy',
        error: error.message
      },
      { status: 503 }
    )
  }
}
```

## Internationalization (i18n)

### Setup with next-intl

```typescript
// i18n.ts
import { getRequestConfig } from 'next-intl/server'

export default getRequestConfig(async ({ locale }) => ({
  messages: (await import(`./messages/${locale}.json`)).default
}))
```

### Message Files

```json
// messages/en.json
{
  "common": {
    "save": "Save",
    "cancel": "Cancel",
    "delete": "Delete"
  },
  "projects": {
    "create": "Create Project",
    "name": "Project Name",
    "description": "Description"
  }
}

// messages/th.json
{
  "common": {
    "save": "บันทึก",
    "cancel": "ยกเลิก",
    "delete": "ลบ"
  },
  "projects": {
    "create": "สร้างโปรเจกต์",
    "name": "ชื่อโปรเจกต์",
    "description": "คำอธิบาย"
  }
}
```

### Usage

```typescript
import { useTranslations } from 'next-intl'

export function CreateProjectButton() {
  const t = useTranslations('projects')
  
  return <button>{t('create')}</button>
}
```

## Accessibility

### WCAG 2.1 AA Compliance

1. **Keyboard Navigation**: All interactive elements accessible via keyboard
2. **Screen Reader Support**: Proper ARIA labels and roles
3. **Color Contrast**: Minimum 4.5:1 ratio for text
4. **Focus Indicators**: Visible focus states for all interactive elements
5. **Alt Text**: Descriptive alt text for all images

### Implementation

```typescript
// Accessible button component
export function Button({ children, ...props }: ButtonProps) {
  return (
    <button
      className="focus:ring-2 focus:ring-blue-500 focus:outline-none"
      aria-label={props['aria-label']}
      {...props}
    >
      {children}
    </button>
  )
}

// Accessible form
<form aria-labelledby="project-form-title">
  <h2 id="project-form-title">Create New Project</h2>
  <label htmlFor="project-name">Project Name</label>
  <input
    id="project-name"
    name="name"
    aria-required="true"
    aria-invalid={errors.name ? 'true' : 'false'}
    aria-describedby={errors.name ? 'name-error' : undefined}
  />
  {errors.name && (
    <span id="name-error" role="alert">
      {errors.name.message}
    </span>
  )}
</form>
```

## Future Enhancements

### Phase 2 Features

1. **Kanban Board**: Drag-and-drop task management
2. **Time Tracking Widget**: Integrated timer for logging work
3. **Mobile Apps**: Native iOS/Android apps
4. **Webhooks**: Custom webhooks for external integrations
5. **API Documentation**: Public API for third-party integrations
6. **Advanced Analytics**: Predictive analytics for project outcomes
7. **Team Chat**: Built-in communication tool
8. **File Storage**: Document management and version control

### Scalability Considerations

1. **Database Sharding**: Partition data by organization
2. **CDN Integration**: Serve static assets via CDN
3. **Load Balancing**: Multiple app instances behind load balancer
4. **Background Jobs**: Queue system for long-running tasks (Bull/BullMQ)
5. **Microservices**: Split AI processing into separate service

## Conclusion

ProjectFlow is designed as a modern, scalable, and secure project management application that leverages AI to enhance productivity while maintaining flexibility through per-project configurations. The architecture prioritizes developer experience with Bun runtime, type safety with TypeScript, and rapid UI development with Shadcn UI components.

The system is built to handle multiple projects with different GitLab instances and AI providers, making it suitable for organizations with diverse infrastructure requirements. Security is paramount with encrypted credential storage, row-level security policies, and comprehensive authentication mechanisms.

With comprehensive testing strategies, performance optimizations, and clear deployment procedures, ProjectFlow is production-ready and maintainable for long-term success.


#### 21. Chat-Based AI Service

**Responsibilities:**
- Manage chat conversation history
- Handle iterative AI interactions
- Support "Add More" refinement workflow
- Maintain context across multiple prompts

**Interface:**
```typescript
interface ChatAIService {
  // Chat Management
  createConversation(projectId: string, feature: 'task_generation' | 'requirement_extraction'): Promise<Conversation>
  getConversation(conversationId: string): Promise<Conversation>
  addMessage(conversationId: string, message: ChatMessage): Promise<ChatMessage>
  clearConversation(conversationId: string): Promise<void>
  
  // AI Interaction
  generateWithContext(conversationId: string, prompt: string, config: GenerationConfig): Promise<GenerationResult>
  refineGeneration(conversationId: string, additionalPrompt: string): Promise<GenerationResult>
  
  // Sprint Configuration
  configureSprintContext(conversationId: string, config: SprintConfig): Promise<void>
}

interface Conversation {
  id: string
  projectId: string
  feature: 'task_generation' | 'requirement_extraction'
  messages: ChatMessage[]
  sprintConfig?: SprintConfig
  generatedContent: GeneratedContent[]
  createdAt: Date
  updatedAt: Date
}

interface ChatMessage {
  id: string
  conversationId: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface SprintConfig {
  startDate: Date
  durationWeeks: number
  teamCapacity?: number
}

interface GenerationConfig {
  sprintConfig?: SprintConfig
  existingContent?: GeneratedContent[]
  refinementMode: boolean
}

interface GenerationResult {
  content: GeneratedContent[]
  message: string
  conversationId: string
}

interface GeneratedContent {
  id: string
  type: 'task' | 'requirement' | 'label' | 'milestone'
  data: any
  createdAt: Date
}
```

#### 22. Review and Bulk Edit Service

**Responsibilities:**
- Manage review sessions for generated content
- Handle bulk editing operations
- Validate content before submission
- Submit batches to GitLab

**Interface:**
```typescript
interface ReviewService {
  // Review Session Management
  createReviewSession(projectId: string, content: GeneratedContent[]): Promise<ReviewSession>
  getReviewSession(sessionId: string): Promise<ReviewSession>
  updateReviewSession(sessionId: string, updates: Partial<ReviewSession>): Promise<ReviewSession>
  closeReviewSession(sessionId: string): Promise<void>
  
  // Content Editing
  updateContentItem(sessionId: string, itemId: string, updates: any): Promise<GeneratedContent>
  deleteContentItem(sessionId: string, itemId: string): Promise<void>
  
  // Validation and Submission
  validateContent(sessionId: string): Promise<ValidationResult>
  submitToGitLab(sessionId: string): Promise<SubmissionResult>
  
  // Bulk Operations
  bulkUpdatePriority(sessionId: string, itemIds: string[], priority: string): Promise<void>
  bulkUpdateDueDate(sessionId: string, itemIds: string[], dueDate: Date): Promise<void>
}

interface ReviewSession {
  id: string
  projectId: string
  conversationId?: string
  content: GeneratedContent[]
  status: 'draft' | 'validated' | 'submitted'
  createdAt: Date
  updatedAt: Date
}

interface ValidationResult {
  isValid: boolean
  errors: ValidationError[]
  warnings: ValidationWarning[]
}

interface ValidationError {
  itemId: string
  field: string
  message: string
}

interface ValidationWarning {
  itemId: string
  message: string
}

interface SubmissionResult {
  success: boolean
  createdIssues: string[]
  createdLabels: string[]
  createdMilestones: string[]
  errors: SubmissionError[]
}

interface SubmissionError {
  itemId: string
  message: string
  gitlabError?: any
}
```

#### 23. Panel State Management Service

**Responsibilities:**
- Manage split-panel collapse/expand state
- Persist panel preferences
- Handle responsive layout adjustments

**Interface:**
```typescript
interface PanelStateService {
  // State Management
  getPanelState(userId: string, page: string): Promise<PanelState>
  updatePanelState(userId: string, page: string, state: PanelState): Promise<void>
  resetPanelState(userId: string, page: string): Promise<void>
  
  // Panel Operations
  collapsePanel(userId: string, page: string, panel: 'left' | 'right'): Promise<void>
  expandPanel(userId: string, page: string, panel: 'left' | 'right'): Promise<void>
  togglePanel(userId: string, page: string, panel: 'left' | 'right'): Promise<void>
}

interface PanelState {
  leftCollapsed: boolean
  rightCollapsed: boolean
  leftWidth?: number
  rightWidth?: number
  lastUpdated: Date
}
```

## Extended Database Schema for New Features

### Conversations Table
```sql
CREATE TABLE conversations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  feature TEXT CHECK (feature IN ('task_generation', 'requirement_extraction')),
  sprint_config JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_conversations_project ON conversations(project_id);
CREATE INDEX idx_conversations_feature ON conversations(feature);
```

### Chat Messages Table
```sql
CREATE TABLE chat_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
  role TEXT CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  timestamp TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_chat_messages_conversation ON chat_messages(conversation_id);
CREATE INDEX idx_chat_messages_timestamp ON chat_messages(timestamp DESC);
```

### Review Sessions Table
```sql
CREATE TABLE review_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  conversation_id UUID REFERENCES conversations(id),
  content JSONB NOT NULL,
  status TEXT CHECK (status IN ('draft', 'validated', 'submitted')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_review_sessions_project ON review_sessions(project_id);
CREATE INDEX idx_review_sessions_status ON review_sessions(status);
```

### Panel States Table
```sql
CREATE TABLE panel_states (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  page TEXT NOT NULL,
  left_collapsed BOOLEAN DEFAULT FALSE,
  right_collapsed BOOLEAN DEFAULT FALSE,
  left_width INTEGER,
  right_width INTEGER,
  last_updated TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, page)
);

CREATE INDEX idx_panel_states_user ON panel_states(user_id);
```

## Updated TypeScript Types

```typescript
// Chat Types
interface Conversation {
  id: string
  projectId: string
  feature: 'task_generation' | 'requirement_extraction'
  messages: ChatMessage[]
  sprintConfig?: SprintConfig
  generatedContent: GeneratedContent[]
  createdAt: Date
  updatedAt: Date
}

interface ChatMessage {
  id: string
  conversationId: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface SprintConfig {
  startDate: Date
  durationWeeks: number
  teamCapacity?: number
}

// Review Types
interface ReviewSession {
  id: string
  projectId: string
  conversationId?: string
  content: GeneratedContent[]
  status: 'draft' | 'validated' | 'submitted'
  createdAt: Date
  updatedAt: Date
}

interface GeneratedContent {
  id: string
  type: 'task' | 'requirement' | 'label' | 'milestone'
  data: any
  createdAt: Date
}

// Panel State Types
interface PanelState {
  leftCollapsed: boolean
  rightCollapsed: boolean
  leftWidth?: number
  rightWidth?: number
  lastUpdated: Date
}

// MoSCoW Priority Type
type MoSCoWPriority = 'must' | 'should' | 'could' | 'wont'

// Extended Requirement Type
interface Requirement {
  id: string
  projectId: string
  title: string
  description?: string
  priority: MoSCoWPriority
  status: RequirementStatus
  category?: 'functional' | 'non-functional' | 'technical' | 'business'
  epicId?: string
  ownerId?: string
  acceptanceCriteria: string[]
  linkedTasks: string[]
  taskProgress?: {
    completed: number
    total: number
  }
  createdAt: Date
  updatedAt: Date
}
```

## UI Component Specifications

### Split-Panel Layout Component
```typescript
interface SplitPanelLayoutProps {
  leftPanel: React.ReactNode
  rightPanel: React.ReactNode
  page: string
  defaultLeftCollapsed?: boolean
  defaultRightCollapsed?: boolean
  onPanelStateChange?: (state: PanelState) => void
}

// Usage
<SplitPanelLayout
  page="tasks"
  leftPanel={<AITaskGenerator />}
  rightPanel={<TaskList />}
/>
```

### Chat Interface Component
```typescript
interface ChatInterfaceProps {
  conversationId: string
  onGenerate: (prompt: string) => Promise<void>
  onRefine: (prompt: string) => Promise<void>
  onReset: () => void
  isGenerating: boolean
  sprintConfig?: SprintConfig
  onSprintConfigChange?: (config: SprintConfig) => void
}
```

### Review Dialog Component
```typescript
interface ReviewDialogProps {
  sessionId: string
  content: GeneratedContent[]
  onUpdate: (itemId: string, updates: any) => void
  onDelete: (itemId: string) => void
  onSubmit: () => Promise<void>
  onCancel: () => void
}
```

### Inline Editable Field Component
```typescript
interface InlineEditableProps {
  value: string
  onSave: (newValue: string) => Promise<void>
  type: 'text' | 'textarea' | 'select'
  options?: Array<{ label: string; value: string }>
  placeholder?: string
  className?: string
}
```

## Additional Components and Services

### 12. Webhook Handler Service

**Responsibilities:**
- Receive and validate GitLab webhook events
- Process webhook payloads and update local cache
- Trigger real-time notifications
- Handle webhook retry logic and idempotency

**Interface:**
```typescript
interface WebhookService {
  handleWebhook(payload: WebhookPayload, signature: string): Promise<void>
  verifySignature(payload: string, signature: string, secret: string): boolean
  processIssueEvent(event: IssueWebhookEvent): Promise<void>
  processMergeRequestEvent(event: MRWebhookEvent): Promise<void>
  processCommentEvent(event: CommentWebhookEvent): Promise<void>
}

interface WebhookPayload {
  object_kind: 'issue' | 'merge_request' | 'note' | 'push'
  project: WebhookProject
  object_attributes: any
  user: WebhookUser
}
```

### 13. API Proxy Service

**Responsibilities:**
- Proxy GitLab API requests from client to server
- Handle CORS for private GitLab instances
- Transform requests and responses
- Implement rate limiting

**Interface:**
```typescript
interface ProxyService {
  proxyRequest(projectId: string, endpoint: string, options: RequestOptions): Promise<Response>
  transformRequest(request: Request): Request
  transformResponse(response: Response): Response
  checkRateLimit(userId: string): Promise<boolean>
}
```

### 14. Prompt Template Service

**Responsibilities:**
- CRUD operations for prompt templates
- Version management
- Variable substitution
- Template caching

**Interface:**
```typescript
interface PromptTemplateService {
  createTemplate(data: CreateTemplateInput): Promise<PromptTemplate>
  getTemplate(templateId: string): Promise<PromptTemplate>
  updateTemplate(templateId: string, data: UpdateTemplateInput): Promise<PromptTemplate>
  listTemplates(category?: PromptCategory): Promise<PromptTemplate[]>
  
  renderTemplate(templateId: string, variables: Record<string, any>): Promise<string>
  getTemplateHistory(templateId: string): Promise<TemplateVersion[]>
  rollbackTemplate(templateId: string, versionId: string): Promise<PromptTemplate>
}

interface PromptTemplate {
  id: string
  name: string
  category: PromptCategory
  template: string
  variables: string[]
  version: number
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

type PromptCategory = 'task_generation' | 'diagram_generation' | 'test_scenarios' | 'documentation' | 'meeting_notes'
```

### 15. File Upload Service

**Responsibilities:**
- Handle file uploads to Supabase Storage
- Validate file types and sizes
- Generate thumbnails
- Integrate with AI for image analysis

**Interface:**
```typescript
interface FileUploadService {
  uploadFile(file: File, projectId: string): Promise<UploadedFile>
  validateFile(file: File): Promise<boolean>
  generateThumbnail(fileId: string): Promise<string>
  deleteFile(fileId: string): Promise<void>
  
  analyzeImage(fileId: string, analysisType: ImageAnalysisType): Promise<AnalysisResult>
  extractTextFromImage(fileId: string): Promise<string>
}

interface UploadedFile {
  id: string
  projectId: string
  filename: string
  mimeType: string
  size: number
  url: string
  thumbnailUrl?: string
  uploadedBy: string
  createdAt: Date
}

type ImageAnalysisType = 'ocr' | 'error_analysis' | 'diagram_interpretation'
```

### 16. Command Palette Service

**Responsibilities:**
- Register and manage commands
- Handle command execution
- Provide search and filtering

**Interface:**
```typescript
interface CommandPaletteService {
  registerCommand(command: Command): void
  unregisterCommand(commandId: string): void
  searchCommands(query: string): Command[]
  executeCommand(commandId: string, args?: any): Promise<void>
}

interface Command {
  id: string
  label: string
  description?: string
  keywords: string[]
  category: CommandCategory
  shortcut?: string
  icon?: string
  execute: (args?: any) => Promise<void>
}

type CommandCategory = 'navigation' | 'creation' | 'search' | 'ai' | 'settings'
```

### 17. Semantic Search Service

**Responsibilities:**
- Generate vector embeddings
- Perform similarity search
- Manage pgvector integration

**Interface:**
```typescript
interface SemanticSearchService {
  generateEmbedding(text: string): Promise<number[]>
  indexContent(contentId: string, contentType: ContentType, text: string): Promise<void>
  search(query: string, contentTypes: ContentType[], limit: number): Promise<SearchResult[]>
  updateEmbedding(contentId: string, text: string): Promise<void>
  deleteEmbedding(contentId: string): Promise<void>
}

interface SearchResult {
  id: string
  contentType: ContentType
  title: string
  snippet: string
  similarity: number
  metadata: Record<string, any>
}

type ContentType = 'issue' | 'requirement' | 'epic' | 'meeting_note'
```

### 18. Sync Job Service

**Responsibilities:**
- Schedule and execute sync jobs
- Reconcile data between GitLab and local database
- Handle conflicts
- Report sync status

**Interface:**
```typescript
interface SyncJobService {
  scheduleDailySync(projectId: string, time: string): Promise<void>
  runManualSync(projectId: string): Promise<SyncResult>
  getSyncStatus(projectId: string): Promise<SyncStatus>
  resolveSyncConflict(conflictId: string, resolution: ConflictResolution): Promise<void>
}

interface SyncResult {
  projectId: string
  startTime: Date
  endTime: Date
  itemsChecked: number
  itemsUpdated: number
  conflicts: SyncConflict[]
  errors: SyncError[]
}

interface SyncConflict {
  id: string
  itemType: string
  itemId: string
  localData: any
  remoteData: any
  detectedAt: Date
}
```

## Extended Database Schema

### Prompt Templates Table
```sql
CREATE TABLE prompt_templates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('task_generation', 'diagram_generation', 'test_scenarios', 'documentation', 'meeting_notes')),
  template TEXT NOT NULL,
  variables TEXT[] DEFAULT '{}',
  version INTEGER DEFAULT 1,
  is_active BOOLEAN DEFAULT TRUE,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE prompt_template_versions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  template_id UUID REFERENCES prompt_templates(id) ON DELETE CASCADE,
  version INTEGER NOT NULL,
  template TEXT NOT NULL,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_prompt_templates_category ON prompt_templates(category);
CREATE INDEX idx_prompt_templates_active ON prompt_templates(is_active);
```

### File Uploads Table
```sql
CREATE TABLE file_uploads (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  filename TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  size INTEGER NOT NULL,
  storage_path TEXT NOT NULL,
  thumbnail_path TEXT,
  uploaded_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_file_uploads_project ON file_uploads(project_id);
CREATE INDEX idx_file_uploads_user ON file_uploads(uploaded_by);
```

### Webhook Events Table
```sql
CREATE TABLE webhook_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL,
  payload JSONB NOT NULL,
  processed BOOLEAN DEFAULT FALSE,
  processed_at TIMESTAMPTZ,
  error TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_webhook_events_project ON webhook_events(project_id);
CREATE INDEX idx_webhook_events_processed ON webhook_events(processed);
CREATE INDEX idx_webhook_events_created ON webhook_events(created_at);
```

### Vector Embeddings Table
```sql
-- Enable pgvector extension
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE content_embeddings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  content_id TEXT NOT NULL,
  content_type TEXT NOT NULL CHECK (content_type IN ('issue', 'requirement', 'epic', 'meeting_note')),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  embedding vector(1536), -- OpenAI ada-002 dimension
  content_text TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(content_id, content_type)
);

CREATE INDEX idx_content_embeddings_project ON content_embeddings(project_id);
CREATE INDEX idx_content_embeddings_type ON content_embeddings(content_type);
CREATE INDEX idx_content_embeddings_vector ON content_embeddings USING ivfflat (embedding vector_cosine_ops);
```

### Sync Jobs Table
```sql
CREATE TABLE sync_jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  status TEXT CHECK (status IN ('pending', 'running', 'completed', 'failed')),
  started_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  items_checked INTEGER DEFAULT 0,
  items_updated INTEGER DEFAULT 0,
  conflicts_found INTEGER DEFAULT 0,
  error TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE sync_conflicts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  sync_job_id UUID REFERENCES sync_jobs(id) ON DELETE CASCADE,
  item_type TEXT NOT NULL,
  item_id TEXT NOT NULL,
  local_data JSONB NOT NULL,
  remote_data JSONB NOT NULL,
  resolved BOOLEAN DEFAULT FALSE,
  resolution TEXT,
  resolved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_sync_jobs_project ON sync_jobs(project_id);
CREATE INDEX idx_sync_jobs_status ON sync_jobs(status);
CREATE INDEX idx_sync_conflicts_resolved ON sync_conflicts(resolved);
```

## Updated TypeScript Types

```typescript
// Webhook Types
interface WebhookEvent {
  id: string
  projectId: string
  eventType: string
  payload: any
  processed: boolean
  processedAt?: Date
  error?: string
  createdAt: Date
}

// File Upload Types
interface FileUpload {
  id: string
  projectId: string
  filename: string
  mimeType: string
  size: number
  storagePath: string
  thumbnailPath?: string
  uploadedBy: string
  createdAt: Date
}

// Embedding Types
interface ContentEmbedding {
  id: string
  contentId: string
  contentType: ContentType
  projectId: string
  embedding: number[]
  contentText: string
  createdAt: Date
  updatedAt: Date
}

// Sync Types
interface SyncJob {
  id: string
  projectId: string
  status: 'pending' | 'running' | 'completed' | 'failed'
  startedAt?: Date
  completedAt?: Date
  itemsChecked: number
  itemsUpdated: number
  conflictsFound: number
  error?: string
  createdAt: Date
}

interface SyncConflict {
  id: string
  syncJobId: string
  itemType: string
  itemId: string
  localData: any
  remoteData: any
  resolved: boolean
  resolution?: string
  resolvedAt?: Date
  createdAt: Date
}
```

## Performance Considerations for New Features

### Webhook Processing
- Use message queue (Supabase Realtime or external queue) for async processing
- Implement exponential backoff for failed webhook processing
- Deduplicate webhook events using idempotency keys

### Vector Search Optimization
- Use IVFFlat index for fast approximate nearest neighbor search
- Batch embedding generation to reduce API calls
- Cache frequently searched embeddings
- Consider using smaller embedding dimensions for faster search

### File Upload Optimization
- Implement chunked uploads for large files
- Use CDN for serving uploaded files
- Compress images before storage
- Implement lazy loading for file previews

### Sync Job Optimization
- Run sync jobs during off-peak hours
- Implement incremental sync (only check modified items)
- Use database transactions for atomic updates
- Implement circuit breaker pattern for failing syncs


## Plan Management & Re-planning Components

### 19. Planning Service

**Responsibilities:**
- Manage plan versions and baselines
- AI-assisted re-planning
- What-if scenario simulation
- Change impact analysis
- Bulk task operations

**Interface:**
```typescript
interface PlanningService {
  // Versioning
  createPlanVersion(projectId: string, description: string): Promise<PlanVersion>
  getPlanVersions(projectId: string): Promise<PlanVersion[]>
  getPlanVersion(versionId: string): Promise<PlanVersion>
  comparePlanVersions(versionId1: string, versionId2: string): Promise<VersionComparison>
  rollbackToVersion(projectId: string, versionId: string): Promise<void>
  
  // Re-planning
  analyzeCurrentState(projectId: string): Promise<PlanAnalysis>
  suggestReplanning(projectId: string, changes: PlanChanges): Promise<ReplanSuggestion>
  applyReplan(projectId: string, replanId: string): Promise<void>
  
  // Scenarios
  createScenario(projectId: string, data: CreateScenarioInput): Promise<Scenario>
  getScenario(scenarioId: string): Promise<Scenario>
  updateScenario(scenarioId: string, data: UpdateScenarioInput): Promise<Scenario>
  deleteScenario(scenarioId: string): Promise<void>
  listScenarios(projectId: string): Promise<Scenario[]>
  simulateScenario(scenarioId: string): Promise<ScenarioProjection>
  compareScenarios(scenarioIds: string[]): Promise<ScenarioComparison>
  applyScenario(scenarioId: string): Promise<void>
  
  // Baseline
  setBaseline(projectId: string, versionId: string, reason: string): Promise<void>
  getBaseline(projectId: string): Promise<PlanVersion>
  getBaselineComparison(projectId: string): Promise<BaselineComparison>
  getVarianceMetrics(projectId: string): Promise<VarianceMetrics>
  
  // Impact Analysis
  analyzeChangeImpact(projectId: string, changes: ProposedChanges): Promise<ImpactAnalysis>
  calculateCriticalPath(projectId: string): Promise<CriticalPath>
  
  // Bulk Operations
  bulkUpdateTasks(taskIds: string[], updates: TaskUpdates): Promise<BulkUpdateResult>
  previewBulkUpdate(taskIds: string[], updates: TaskUpdates): Promise<BulkUpdatePreview>
  
  // Scope Management
  trackScopeChange(projectId: string, change: ScopeChange): Promise<void>
  getScopeChanges(projectId: string): Promise<ScopeChange[]>
  analyzeScopeImpact(projectId: string, newRequirements: string[]): Promise<ScopeImpact>
}

interface PlanVersion {
  id: string
  projectId: string
  version: string
  description?: string
  isBaseline: boolean
  snapshot: PlanSnapshot
  createdBy: string
  createdAt: Date
}

interface PlanSnapshot {
  tasks: any[]
  milestones: any[]
  requirements: any[]
  epics: any[]
  budget: number
  timeline: {
    startDate: Date
    endDate: Date
  }
  resources: any[]
}

interface VersionComparison {
  version1: PlanVersion
  version2: PlanVersion
  differences: {
    tasksAdded: number
    tasksRemoved: number
    tasksModified: number
    timelineChange: number // days
    budgetChange: number
    resourceChanges: string[]
  }
  detailedChanges: Change[]
}

interface PlanAnalysis {
  currentProgress: number // percentage
  remainingWork: number // hours
  onTrackTasks: number
  delayedTasks: number
  atRiskTasks: number
  budgetUtilization: number
  resourceUtilization: Record<string, number>
  recommendations: string[]
}

interface ReplanSuggestion {
  id: string
  projectId: string
  reason: string
  suggestedChanges: {
    timelineAdjustment?: number // days
    taskReassignments?: TaskReassignment[]
    newTasks?: GeneratedTask[]
    removedTasks?: string[]
    budgetAdjustment?: number
  }
  projectedOutcome: {
    newEndDate: Date
    newBudget: number
    successProbability: number
  }
  risks: Risk[]
  createdAt: Date
}

interface Scenario {
  id: string
  projectId: string
  name: string
  description?: string
  baseVersionId: string
  changes: ScenarioChanges
  projectedTimeline?: {
    startDate: Date
    endDate: Date
  }
  projectedCost?: number
  status: 'draft' | 'approved' | 'applied' | 'rejected'
  createdBy: string
  createdAt: Date
}

interface ScenarioChanges {
  scopeChanges?: {
    addedRequirements: string[]
    removedRequirements: string[]
  }
  resourceChanges?: {
    addedMembers: string[]
    removedMembers: string[]
  }
  timelineChanges?: {
    extendedBy: number // days
  }
  budgetChanges?: {
    newBudget: number
  }
}

interface ScenarioProjection {
  scenarioId: string
  projectedEndDate: Date
  projectedCost: number
  projectedResourceUtilization: Record<string, number>
  risks: Risk[]
  successProbability: number
  comparison: {
    timelineDiff: number // days vs current
    costDiff: number // vs current
    resourceDiff: string[]
  }
}

interface ScenarioComparison {
  scenarios: Scenario[]
  metrics: {
    timeline: number[] // days for each scenario
    cost: number[] // cost for each scenario
    resources: number[] // resource count for each
    risks: number[] // risk count for each
  }
  recommendation: string
}

interface BaselineComparison {
  baseline: PlanVersion
  current: PlanSnapshot
  variance: {
    scheduleVariance: number // days
    costVariance: number // amount
    scopeVariance: number // percentage
  }
  status: 'on-track' | 'at-risk' | 'delayed'
  details: {
    completedTasks: number
    delayedTasks: number
    addedTasks: number
    removedTasks: number
  }
}

interface VarianceMetrics {
  scheduleVariance: number // SV = EV - PV
  costVariance: number // CV = EV - AC
  schedulePerformanceIndex: number // SPI = EV / PV
  costPerformanceIndex: number // CPI = EV / AC
  estimateAtCompletion: number // EAC
  estimateToComplete: number // ETC
  varianceAtCompletion: number // VAC
}

interface ImpactAnalysis {
  proposedChanges: ProposedChanges
  impacts: {
    timeline: {
      currentEndDate: Date
      newEndDate: Date
      difference: number // days
    }
    budget: {
      currentBudget: number
      newBudget: number
      difference: number
    }
    resources: {
      affectedMembers: string[]
      workloadChanges: Record<string, number>
    }
    dependencies: {
      affectedTasks: string[]
      brokenDependencies: string[]
    }
  }
  criticalPath: {
    current: string[]
    new: string[]
    changed: boolean
  }
  risks: Risk[]
  recommendation: 'approve' | 'review' | 'reject'
  reason: string
}

interface ProposedChanges {
  type: 'scope' | 'timeline' | 'resource' | 'budget'
  changes: any
  reason: string
}

interface CriticalPath {
  tasks: string[]
  totalDuration: number // days
  slack: Record<string, number> // task ID -> slack days
}

interface BulkUpdateResult {
  successCount: number
  failureCount: number
  updatedTasks: string[]
  failedTasks: Array<{
    taskId: string
    error: string
  }>
  affectedDependencies: string[]
}

interface BulkUpdatePreview {
  tasksToUpdate: number
  affectedDependencies: number
  timelineImpact: number // days
  costImpact: number
  warnings: string[]
}

interface ScopeChange {
  id: string
  projectId: string
  changeType: 'added' | 'removed' | 'modified'
  entityType: 'requirement' | 'task' | 'epic'
  entityId: string
  oldData?: any
  newData?: any
  reason?: string
  createdBy: string
  createdAt: Date
}

interface ScopeImpact {
  newRequirements: number
  estimatedTasks: number
  estimatedDuration: number // days
  estimatedCost: number
  requiredResources: string[]
  risks: Risk[]
  feasibility: 'feasible' | 'challenging' | 'not-feasible'
  recommendation: string
}

interface TaskReassignment {
  taskId: string
  currentAssignee?: string
  newAssignee: string
  reason: string
}
```

## Extended Database Schema for Plan Management

### Plan Versions Table
```sql
CREATE TABLE plan_versions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  version TEXT NOT NULL,
  description TEXT,
  is_baseline BOOLEAN DEFAULT FALSE,
  snapshot JSONB NOT NULL,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_plan_versions_project ON plan_versions(project_id);
CREATE INDEX idx_plan_versions_baseline ON plan_versions(is_baseline);
CREATE INDEX idx_plan_versions_created ON plan_versions(created_at DESC);
```

### Scenarios Table
```sql
CREATE TABLE scenarios (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  base_version_id UUID REFERENCES plan_versions(id),
  changes JSONB NOT NULL,
  projected_timeline JSONB,
  projected_cost DECIMAL(12, 2),
  status TEXT CHECK (status IN ('draft', 'approved', 'applied', 'rejected')),
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_scenarios_project ON scenarios(project_id);
CREATE INDEX idx_scenarios_status ON scenarios(status);
```

### Change Requests Table
```sql
CREATE TABLE change_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  change_type TEXT CHECK (change_type IN ('scope', 'timeline', 'resource', 'budget')),
  proposed_changes JSONB NOT NULL,
  impact_analysis JSONB,
  status TEXT CHECK (status IN ('pending', 'approved', 'rejected', 'applied')),
  requested_by UUID REFERENCES users(id),
  approved_by UUID REFERENCES users(id),
  rejection_reason TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  approved_at TIMESTAMPTZ,
  applied_at TIMESTAMPTZ
);

CREATE INDEX idx_change_requests_project ON change_requests(project_id);
CREATE INDEX idx_change_requests_status ON change_requests(status);
```

### Scope Changes Log Table
```sql
CREATE TABLE scope_changes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  change_type TEXT CHECK (change_type IN ('added', 'removed', 'modified')),
  entity_type TEXT CHECK (entity_type IN ('requirement', 'task', 'epic')),
  entity_id TEXT NOT NULL,
  old_data JSONB,
  new_data JSONB,
  reason TEXT,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_scope_changes_project ON scope_changes(project_id);
CREATE INDEX idx_scope_changes_entity ON scope_changes(entity_type, entity_id);
CREATE INDEX idx_scope_changes_created ON scope_changes(created_at DESC);
```

### Replan Suggestions Table
```sql
CREATE TABLE replan_suggestions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  reason TEXT NOT NULL,
  suggested_changes JSONB NOT NULL,
  projected_outcome JSONB NOT NULL,
  risks JSONB,
  status TEXT CHECK (status IN ('pending', 'accepted', 'rejected', 'applied')),
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  applied_at TIMESTAMPTZ
);

CREATE INDEX idx_replan_suggestions_project ON replan_suggestions(project_id);
CREATE INDEX idx_replan_suggestions_status ON replan_suggestions(status);
```

## Additional TypeScript Types

```typescript
// Plan Management Types
interface Change {
  type: 'added' | 'removed' | 'modified'
  entity: string
  field?: string
  oldValue?: any
  newValue?: any
}

interface PlanChanges {
  scopeChanges?: string[]
  resourceChanges?: string[]
  timelineExtension?: number
  budgetAdjustment?: number
}

interface TaskUpdates {
  dueDate?: Date
  assignee?: string
  priority?: string
  status?: string
  estimatedHours?: number
}

interface Risk {
  id: string
  title: string
  description: string
  impact: number
  probability: number
  mitigation?: string
}
```

## UI Components for Plan Management

### Plan Version Timeline
```typescript
interface PlanVersionTimelineProps {
  projectId: string
  versions: PlanVersion[]
  onVersionSelect: (versionId: string) => void
  onCompare: (v1: string, v2: string) => void
  onRollback: (versionId: string) => void
}
```

### Scenario Simulator
```typescript
interface ScenarioSimulatorProps {
  projectId: string
  baseVersion: PlanVersion
  onSimulate: (changes: ScenarioChanges) => void
  onApply: (scenarioId: string) => void
}
```

### Impact Analysis Dashboard
```typescript
interface ImpactAnalysisDashboardProps {
  analysis: ImpactAnalysis
  onApprove: () => void
  onReject: (reason: string) => void
}
```

### Bulk Task Editor
```typescript
interface BulkTaskEditorProps {
  selectedTasks: string[]
  onPreview: (updates: TaskUpdates) => void
  onApply: (updates: TaskUpdates) => void
  onCancel: () => void
}
```

## Performance Considerations

### Plan Versioning
- Store only diffs instead of full snapshots for large plans
- Compress snapshot data using JSONB compression
- Implement lazy loading for version history
- Cache current version in memory

### Scenario Simulation
- Run simulations asynchronously
- Cache simulation results
- Limit number of active scenarios per project
- Implement timeout for long-running simulations

### Impact Analysis
- Pre-calculate critical path periodically
- Cache dependency graphs
- Use database indexes for fast lookups
- Implement progressive analysis (quick estimate first, detailed later)

### Bulk Operations
- Process bulk updates in batches
- Use database transactions for atomicity
- Implement rollback mechanism
- Show progress indicators for large operations


## Acceptance Criteria Management Components

### 20. Acceptance Criteria Service

**Responsibilities:**
- Track acceptance criteria status
- Link criteria to test cases
- Manage acceptance testing workflow
- Generate traceability matrix
- Handle acceptance sign-off

**Interface:**
```typescript
interface AcceptanceCriteriaService {
  // Criteria Management
  extractCriteria(requirementId: string): Promise<AcceptanceCriterion[]>
  getCriterion(criterionId: string): Promise<AcceptanceCriterion>
  updateCriterionStatus(criterionId: string, status: CriterionStatus, evidence?: Evidence): Promise<AcceptanceCriterion>
  getCriteriaByRequirement(requirementId: string): Promise<AcceptanceCriterion[]>
  getStatusHistory(criterionId: string): Promise<StatusChange[]>
  
  // Test Case Linking
  linkTestCase(criterionId: string, testCaseId: string): Promise<void>
  unlinkTestCase(criterionId: string, testCaseId: string): Promise<void>
  getLinkedTestCases(criterionId: string): Promise<TestCase[]>
  updateCriteriaFromTestResults(testCaseId: string, result: TestResult): Promise<void>
  calculateTestCoverage(requirementId: string): Promise<CoverageMetrics>
  
  // Testing Workflow
  createAcceptanceChecklist(requirementId: string): Promise<AcceptanceChecklist>
  addTestEvidence(criterionId: string, evidence: Evidence): Promise<void>
  requestApproval(criterionId: string, approverId: string): Promise<void>
  approveCriterion(criterionId: string, approverId: string, comments?: string): Promise<void>
  createIssueFromFailure(criterionId: string, failureDetails: FailureDetails): Promise<string>
  
  // Traceability
  getTraceabilityMatrix(projectId: string): Promise<TraceabilityMatrix>
  getCoverageGaps(projectId: string): Promise<CoverageGap[]>
  getTestingProgress(projectId: string): Promise<TestingProgress>
  exportTraceabilityMatrix(projectId: string, format: 'excel' | 'pdf'): Promise<Buffer>
  
  // AI Test Generation
  generateTestCases(criterionId: string): Promise<GeneratedTestCase[]>
  generateAutomatedTests(criterionId: string, framework: 'playwright' | 'jest'): Promise<string>
  suggestTestUpdates(criterionId: string): Promise<TestUpdateSuggestion[]>
  
  // Sign-off
  triggerSignOff(requirementId: string): Promise<SignOffWorkflow>
  requestStakeholderApproval(requirementId: string, stakeholderIds: string[]): Promise<void>
  approveRequirement(requirementId: string, approverId: string, comments?: string): Promise<void>
  lockRequirement(requirementId: string): Promise<void>
  reopenRequirement(requirementId: string, justification: string): Promise<void>
  getAcceptanceHistory(requirementId: string): Promise<AcceptanceHistory[]>
}

interface AcceptanceCriterion {
  id: string
  requirementId: string
  criterionText: string
  order: number
  status: CriterionStatus
  assignedTo?: string
  approvedBy?: string
  approvedAt?: Date
  createdAt: Date
  updatedAt: Date
}

type CriterionStatus = 'not_started' | 'in_progress' | 'passed' | 'failed' | 'blocked'

interface Evidence {
  type: 'screenshot' | 'log' | 'video' | 'document'
  url: string
  description?: string
  uploadedBy: string
  uploadedAt: Date
}

interface TestCase {
  id: string
  title: string
  description: string
  type: 'manual' | 'automated'
  steps?: string[]
  expectedResult: string
  actualResult?: string
  status: 'not_run' | 'passed' | 'failed' | 'blocked'
  automatedScript?: string
  createdBy: string
  createdAt: Date
  updatedAt: Date
}

interface TestResult {
  testCaseId: string
  status: 'passed' | 'failed' | 'blocked'
  executedBy: string
  executedAt: Date
  duration?: number
  evidence?: Evidence[]
  failureReason?: string
}

interface CoverageMetrics {
  requirementId: string
  totalCriteria: number
  criteriaWithTests: number
  coveragePercentage: number
  passedCriteria: number
  failedCriteria: number
  blockedCriteria: number
  notStartedCriteria: number
}

interface AcceptanceChecklist {
  id: string
  requirementId: string
  criteria: AcceptanceCriterion[]
  overallStatus: 'not_started' | 'in_progress' | 'completed' | 'failed'
  completionPercentage: number
  createdAt: Date
}

interface TraceabilityMatrix {
  projectId: string
  entries: TraceabilityEntry[]
  summary: {
    totalRequirements: number
    totalCriteria: number
    totalTestCases: number
    totalIssues: number
    coveragePercentage: number
  }
}

interface TraceabilityEntry {
  requirement: {
    id: string
    title: string
    status: string
  }
  criteria: Array<{
    id: string
    text: string
    status: CriterionStatus
    testCases: Array<{
      id: string
      title: string
      status: string
    }>
    issues: Array<{
      id: string
      title: string
      status: string
    }>
  }>
}

interface CoverageGap {
  requirementId: string
  requirementTitle: string
  criterionId: string
  criterionText: string
  reason: 'no_test_cases' | 'no_automated_tests' | 'failed_tests'
  severity: 'high' | 'medium' | 'low'
}

interface TestingProgress {
  projectId: string
  totalRequirements: number
  requirementsByStatus: Record<string, number>
  totalCriteria: number
  criteriaByStatus: Record<CriterionStatus, number>
  testCoverage: number
  automationCoverage: number
  passRate: number
}

interface GeneratedTestCase {
  title: string
  description: string
  type: 'manual' | 'automated'
  steps: string[]
  expectedResult: string
  criterionId: string
  priority: 'high' | 'medium' | 'low'
}

interface TestUpdateSuggestion {
  testCaseId: string
  currentVersion: string
  suggestedChanges: string
  reason: string
}

interface SignOffWorkflow {
  id: string
  requirementId: string
  status: 'pending' | 'approved' | 'rejected'
  requestedBy: string
  requestedAt: Date
  approvals: Array<{
    stakeholderId: string
    status: 'pending' | 'approved' | 'rejected'
    comments?: string
    timestamp?: Date
  }>
}

interface AcceptanceHistory {
  id: string
  requirementId: string
  action: 'accepted' | 'reopened' | 'locked' | 'unlocked'
  performedBy: string
  justification?: string
  timestamp: Date
}

interface FailureDetails {
  reason: string
  evidence?: Evidence[]
  severity: 'critical' | 'major' | 'minor'
  suggestedFix?: string
}
```

## Extended Database Schema for Acceptance Criteria

### Acceptance Criteria Table
```sql
CREATE TABLE acceptance_criteria (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  requirement_id UUID REFERENCES requirements(id) ON DELETE CASCADE,
  criterion_text TEXT NOT NULL,
  order_index INTEGER NOT NULL,
  status TEXT CHECK (status IN ('not_started', 'in_progress', 'passed', 'failed', 'blocked')),
  assigned_to UUID REFERENCES users(id),
  approved_by UUID REFERENCES users(id),
  approved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_acceptance_criteria_requirement ON acceptance_criteria(requirement_id);
CREATE INDEX idx_acceptance_criteria_status ON acceptance_criteria(status);
CREATE INDEX idx_acceptance_criteria_assigned ON acceptance_criteria(assigned_to);
```

### Test Cases Table
```sql
CREATE TABLE test_cases (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  type TEXT CHECK (type IN ('manual', 'automated')),
  steps JSONB,
  expected_result TEXT NOT NULL,
  actual_result TEXT,
  status TEXT CHECK (status IN ('not_run', 'passed', 'failed', 'blocked')),
  automated_script TEXT,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_test_cases_project ON test_cases(project_id);
CREATE INDEX idx_test_cases_status ON test_cases(status);
CREATE INDEX idx_test_cases_type ON test_cases(type);
```

### Criterion Test Case Links Table
```sql
CREATE TABLE criterion_test_links (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  criterion_id UUID REFERENCES acceptance_criteria(id) ON DELETE CASCADE,
  test_case_id UUID REFERENCES test_cases(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(criterion_id, test_case_id)
);

CREATE INDEX idx_criterion_test_links_criterion ON criterion_test_links(criterion_id);
CREATE INDEX idx_criterion_test_links_test ON criterion_test_links(test_case_id);
```

### Test Evidence Table
```sql
CREATE TABLE test_evidence (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  criterion_id UUID REFERENCES acceptance_criteria(id) ON DELETE CASCADE,
  test_case_id UUID REFERENCES test_cases(id) ON DELETE CASCADE,
  evidence_type TEXT CHECK (evidence_type IN ('screenshot', 'log', 'video', 'document')),
  file_url TEXT NOT NULL,
  description TEXT,
  uploaded_by UUID REFERENCES users(id),
  uploaded_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_test_evidence_criterion ON test_evidence(criterion_id);
CREATE INDEX idx_test_evidence_test_case ON test_evidence(test_case_id);
```

### Criterion Status History Table
```sql
CREATE TABLE criterion_status_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  criterion_id UUID REFERENCES acceptance_criteria(id) ON DELETE CASCADE,
  old_status TEXT,
  new_status TEXT NOT NULL,
  changed_by UUID REFERENCES users(id),
  comments TEXT,
  changed_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_criterion_status_history_criterion ON criterion_status_history(criterion_id);
CREATE INDEX idx_criterion_status_history_changed ON criterion_status_history(changed_at DESC);
```

### Test Results Table
```sql
CREATE TABLE test_results (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  test_case_id UUID REFERENCES test_cases(id) ON DELETE CASCADE,
  status TEXT CHECK (status IN ('passed', 'failed', 'blocked')),
  executed_by UUID REFERENCES users(id),
  executed_at TIMESTAMPTZ DEFAULT NOW(),
  duration INTEGER, -- milliseconds
  failure_reason TEXT,
  evidence JSONB
);

CREATE INDEX idx_test_results_test_case ON test_results(test_case_id);
CREATE INDEX idx_test_results_executed ON test_results(executed_at DESC);
```

### Acceptance Sign-off Table
```sql
CREATE TABLE acceptance_signoffs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  requirement_id UUID REFERENCES requirements(id) ON DELETE CASCADE,
  status TEXT CHECK (status IN ('pending', 'approved', 'rejected')),
  requested_by UUID REFERENCES users(id),
  requested_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

CREATE TABLE signoff_approvals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  signoff_id UUID REFERENCES acceptance_signoffs(id) ON DELETE CASCADE,
  stakeholder_id UUID REFERENCES users(id),
  status TEXT CHECK (status IN ('pending', 'approved', 'rejected')),
  comments TEXT,
  timestamp TIMESTAMPTZ
);

CREATE INDEX idx_acceptance_signoffs_requirement ON acceptance_signoffs(requirement_id);
CREATE INDEX idx_signoff_approvals_signoff ON signoff_approvals(signoff_id);
```

### Acceptance History Table
```sql
CREATE TABLE acceptance_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  requirement_id UUID REFERENCES requirements(id) ON DELETE CASCADE,
  action TEXT CHECK (action IN ('accepted', 'reopened', 'locked', 'unlocked')),
  performed_by UUID REFERENCES users(id),
  justification TEXT,
  timestamp TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_acceptance_history_requirement ON acceptance_history(requirement_id);
CREATE INDEX idx_acceptance_history_timestamp ON acceptance_history(timestamp DESC);
```

## UI Components for Acceptance Criteria

### Acceptance Criteria Tracker
```typescript
interface AcceptanceCriteriaTrackerProps {
  requirementId: string
  criteria: AcceptanceCriterion[]
  onStatusUpdate: (criterionId: string, status: CriterionStatus) => void
  onAddEvidence: (criterionId: string, evidence: Evidence) => void
  onRequestApproval: (criterionId: string) => void
}
```

### Test Case Manager
```typescript
interface TestCaseManagerProps {
  projectId: string
  testCases: TestCase[]
  onCreateTestCase: (data: CreateTestCaseInput) => void
  onLinkToCriterion: (testCaseId: string, criterionId: string) => void
  onExecuteTest: (testCaseId: string) => void
  onRecordResult: (testCaseId: string, result: TestResult) => void
}
```

### Traceability Matrix View
```typescript
interface TraceabilityMatrixProps {
  projectId: string
  matrix: TraceabilityMatrix
  onExport: (format: 'excel' | 'pdf') => void
  onFilterByStatus: (status: string) => void
}
```

### Acceptance Sign-off Dashboard
```typescript
interface AcceptanceSignOffProps {
  requirementId: string
  signoff: SignOffWorkflow
  onApprove: (comments?: string) => void
  onReject: (reason: string) => void
}
```

## Performance Considerations

### Criteria Tracking
- Cache criterion status in memory
- Use database triggers to auto-update requirement status
- Implement optimistic UI updates
- Batch status updates for multiple criteria

### Test Case Execution
- Store test results in time-series format
- Implement test result caching
- Use background jobs for automated test execution
- Compress evidence files before storage

### Traceability Matrix
- Pre-calculate matrix data periodically
- Cache matrix results
- Implement pagination for large matrices
- Use database views for complex queries

### Sign-off Workflow
- Use database transactions for approval process
- Implement notification queuing
- Cache approval status
- Log all approval actions for audit
