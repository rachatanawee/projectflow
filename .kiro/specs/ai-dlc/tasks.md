# Implementation Plan: ProjectFlow

## Overview

This implementation plan breaks down the ProjectFlow application into discrete, actionable tasks. The project uses Next.js 16 with App Router, Bun runtime, Supabase for backend services, and integrates with GitLab CE and AI providers.

**Current Status:** Phase 0 (Prototype) is partially complete with basic project pages and mock data service. The boilerplate exists with Next.js 16, Supabase, Tailwind CSS, and Shadcn UI components.

The implementation is organized into 8 phases:
0. **Prototype** - Full UI prototype with mock data for requirement validation (IN PROGRESS)
1. Foundation & Setup - Core infrastructure and authentication
2. Core Features - Projects, GitLab integration, basic task management
3. AI Features - Task generation, diagrams, test scenarios
4. Advanced Features - Gantt charts, requirements, epics, risks, cost tracking
5. Polish & Deployment - Testing, optimization, deployment configuration
6. Plan Management - Versioning, re-planning, scenarios, impact analysis
7. Acceptance Criteria - Tracking, test cases, traceability, sign-off

## Tasks

### Phase 0: Full UI Prototype

**Goal:** Create a complete UI prototype with all pages using mock data to validate requirements.

**Status:** COMPLETED - All prototype pages implemented with mock data (16/20 tasks complete, 80% done)

- [x] 0.1 Setup prototype environment (DONE)
- [x] 0.2 Create mock data service (DONE)
- [x] 0.3 Build authentication UI (mock) (DONE)
  - [x] Login page with ProjectFlow branding
  - [x] Mock authentication (accepts any credentials)
  - [x] Store mock token in localStorage
- [x] 0.4 Complete project management UI (DONE)
  - [x] Project list page with search and filters
  - [x] Project cards with budget progress
  - [x] Project settings page
  - [x] Team members page
- [x] 0.5 Enhance dashboard with charts (DONE)
  - [x] Task distribution pie chart
  - [x] Team workload bar chart
  - [x] Sprint burndown line chart
  - [x] Cost trends chart
  - [x] Stats cards (tasks, budget, team)
  - [x] Recent activity feed
- [x] 0.6 Build task list and Gantt chart UI (DONE)
  - [x] Task list with search and filters
  - [x] Task cards with status, priority, assignee
  - [x] Gantt chart with timeline view
  - [x] Zoom controls and month navigation
  - [x] Milestone markers
  - [x] Scheduled and unscheduled tasks sections
- [x] 0.7 Build requirements and epics UI (DONE)
  - [x] Requirements list with acceptance criteria
  - [x] Status and priority badges
  - [x] Epics grid with progress bars
  - [x] Issue count tracking
- [x] 0.8 Build cost tracking and risk management UI (DONE)
  - [x] Cost overview cards (budget, spent, remaining)
  - [x] Cost trends line chart
  - [x] Cost by team member bar chart
  - [x] Risk cards with impact/probability scores
  - [x] Risk level indicators
  - [x] Mitigation plans
- [x] 0.9 Build AI features UI (mock) (DONE)
  - [x] AI tools grid (Task Generation, Diagram Generator, Test Scenarios, Meeting to Tasks)
  - [x] Tool cards with icons and descriptions
  - [x] Launch buttons (mock functionality)
- [x] 0.10 Build team and settings UI (DONE)
  - [x] Team members grid with roles
  - [x] Member cards with avatar, email, stats
  - [x] Project settings form (general info, GitLab, AI provider)
  - [x] Save/cancel buttons
- [x] 0.11 Build acceptance criteria UI (DONE)
  - [x] Acceptance criteria list by requirement
  - [x] Test case tracking
  - [x] Status indicators (passed, in progress, failed)
  - [x] Progress stats
- [x] 0.12 Build traceability matrix UI (DONE)
  - [x] Requirements to tasks mapping
  - [x] Visual traceability links
  - [x] Coverage tracking
  - [x] Dependency visualization
- [x] 0.13 Build workload management UI (DONE)
  - [x] Team member workload view
  - [x] Capacity planning charts
  - [x] Task allocation visualization
  - [x] Resource utilization metrics
- [x] 0.14 Build user guide page (DONE)
  - [x] Feature documentation
  - [x] Getting started guide
  - [x] Navigation instructions
  - [x] Best practices
- [x] 0.15 Add navigation improvements (DONE)
  - [x] Sidebar with "Back to All Projects" link
  - [x] Collapsible sidebar
  - [x] User Guide link in sidebar
  - [x] Organized menu sections (Planning, Execution, Monitoring, Team & Tools, Settings)
- [x] 0.16 Polish navigation enhancements (DONE)
  - [x] Breadcrumbs navigation
  - [x] Project switcher dropdown
  - [x] Quick search in sidebar (Cmd+K)
- [ ]* 0.17 Polish responsive design and accessibility (OPTIONAL - SKIPPED)
  - [ ] Mobile responsive layouts
  - [ ] Tablet breakpoints
  - [ ] Keyboard navigation
  - [ ] ARIA labels
  - [ ] Focus indicators
- [ ] 0.18 Create demo materials
  - [ ] Demo video/screenshots
  - [ ] Feature walkthrough slides
  - [ ] User testimonials
- [ ] 0.19 Conduct user testing
  - [ ] Gather feedback from stakeholders
  - [ ] Document issues and improvements
  - [ ] Prioritize changes
- [ ] 0.20 Go/No-Go decision checkpoint
  - [ ] Review feedback
  - [ ] Assess feasibility
  - [ ] Decide on full implementation

**Phase 0 Estimated Remaining: ~3 days**

---

### Phase 1: Foundation & Setup

**Goal:** Establish core infrastructure, authentication, and basic project management with real Supabase integration.

- [ ] 1.1 Set up Supabase database schema and security
  - [ ] 1.1.1 Create users and profiles tables
  - [ ] 1.1.2 Create projects table with metadata
  - [ ] 1.1.3 Create project_members table with roles
  - [ ] 1.1.4 Create tasks/issues table
  - [ ] 1.1.5 Create requirements and epics tables
  - [ ] 1.1.6 Create costs, risks, and milestones tables
  - [ ] 1.1.7 Implement RLS policies for all tables
  - [ ] 1.1.8 Create database indexes for performance
  - [ ] 1.1.9 Set up pgcrypto extension for encryption
  - [ ] 1.1.10 Create encryption/decryption functions
  - _Requirements: 1.1-1.3, 2.1, 3.2, 10.1, 10.7, 10.8_
  - _Estimated: 2 days_

- [ ] 1.2 Implement authentication with Supabase Auth
  - [ ] 1.2.1 Configure Supabase client in lib/supabase/
  - [ ] 1.2.2 Create server-side Supabase client
  - [ ] 1.2.3 Create client-side Supabase client
  - [ ] 1.2.4 Implement authentication middleware
  - [ ] 1.2.5 Create session management utilities
  - [ ] 1.2.6 Replace mock login page with real auth
  - [ ] 1.2.7 Add logout functionality
  - [ ] 1.2.8 Implement protected route guards
  - [ ] 1.2.9 Add user profile creation on first login
  - _Requirements: 1.1-1.6, 11.5_
  - _Estimated: 2 days_

- [ ] 1.3 Build application layout and navigation
  - [ ] 1.3.1 Update dashboard layout with real user data
  - [ ] 1.3.2 Implement project selector dropdown
  - [ ] 1.3.3 Add user menu with profile/logout
  - [ ] 1.3.4 Create breadcrumb navigation component
  - [ ] 1.3.5 Add keyboard shortcuts (Cmd+K for search)
  - [ ] 1.3.6 Implement responsive mobile navigation
  - _Requirements: 12.1-12.3, 13.6-13.8_
  - _Estimated: 1 day_

- [ ] 1.4 Build reusable UI components for prototype patterns
  - [ ] 1.4.1 Create SplitPanelLayout component
  - [ ] 1.4.2 Implement panel collapse/expand logic
  - [ ] 1.4.3 Add panel state persistence service
  - [ ] 1.4.4 Create ChatInterface component
  - [ ] 1.4.5 Build ChatMessage display component
  - [ ] 1.4.6 Create ReviewDialog component
  - [ ] 1.4.7 Build InlineEditable component
  - [ ] 1.4.8 Create ProgressTracker component
  - [ ] 1.4.9 Add toast notification system (sonner)
  - [ ] 1.4.10 Implement loading states and skeletons
  - _Requirements: 35.1-35.9, 36.1-36.11, 37.1-37.10, 39.1-39.10_
  - _Estimated: 2 days_

- [ ] 1.5 Implement project service and CRUD operations
  - [ ] 1.4.1 Create project service in lib/services/projects.ts
  - [ ] 1.4.2 Implement createProject with validation
  - [ ] 1.4.3 Implement getProject with access control
  - [ ] 1.4.4 Implement updateProject with validation
  - [ ] 1.4.5 Implement deleteProject with cascade
  - [ ] 1.4.6 Implement listProjects with filters
  - [ ] 1.4.7 Replace mock data in projects page
  - [ ] 1.4.8 Add project creation dialog
  - [ ] 1.4.9 Add project edit/delete actions
  - [ ] 1.4.10 Write unit tests for project service
  - _Requirements: 2.1-2.7, 13.1-13.4_
  - _Estimated: 2 days_

- [ ] 1.6 Checkpoint - Verify authentication and project management
  - [ ] 1.6.1 Test user login/logout flow
  - [ ] 1.6.2 Test project CRUD operations
  - [ ] 1.6.3 Verify RLS policies work correctly
  - [ ] 1.6.4 Test access control for different roles
  - _Estimated: 0.5 days_

**Phase 1 Total: ~9.5 days**

---

### Phase 2: Core Features

**Goal:** Integrate with GitLab CE, implement team management, and build task/issue management.

- [ ] 2.1 Implement project configuration with encryption
  - [ ] 2.1.1 Create project_config table with encrypted fields
  - [ ] 2.1.2 Implement encryption service for credentials
  - [ ] 2.1.3 Create project settings form component
  - [ ] 2.1.4 Add GitLab configuration fields (URL, token, project ID)
  - [ ] 2.1.5 Add AI provider configuration (provider, API key, model)
  - [ ] 2.1.6 Implement save/update configuration with encryption
  - [ ] 2.1.7 Add configuration validation
  - [ ] 2.1.8 Replace mock settings page with real data
  - _Requirements: 3.1-3.9, 10.8, 11.8_
  - _Estimated: 2 days_

- [ ] 2.2 Build GitLab integration service
  - [ ] 2.2.1 Create GitLab API client in lib/services/gitlab.ts
  - [ ] 2.2.2 Implement authentication with personal access token
  - [ ] 2.2.3 Implement fetchIssues with pagination
  - [ ] 2.2.4 Implement fetchMilestones
  - [ ] 2.2.5 Implement fetchMergeRequests
  - [ ] 2.2.6 Implement createIssue
  - [ ] 2.2.7 Implement updateIssue
  - [ ] 2.2.8 Implement sync service to import GitLab data
  - [ ] 2.2.9 Add error handling for API failures
  - [ ] 2.2.10 Add rate limiting and retry logic
  - [ ] 2.2.11 Write integration tests
  - _Requirements: 6.1-6.8, 10.2-10.6_
  - _Estimated: 3 days_

- [ ] 2.3 Implement project member management
  - [ ] 2.3.1 Create team member service
  - [ ] 2.3.2 Implement addMember with role assignment
  - [ ] 2.3.3 Implement removeMember with validation
  - [ ] 2.3.4 Implement updateMemberRole
  - [ ] 2.3.5 Implement listMembers with filters
  - [ ] 2.3.6 Replace mock team page with real data
  - [ ] 2.3.7 Add member invitation dialog
  - [ ] 2.3.8 Add role management UI
  - [ ] 2.3.9 Implement permission checks
  - _Requirements: 4.1-4.8, 7.1-7.4_
  - _Estimated: 2 days_

- [ ] 2.4 Build task/issue list view with split-panel AI generation
  - [ ] 2.4.1 Create task service with CRUD operations
  - [ ] 2.4.2 Implement task list query with filters
  - [ ] 2.4.3 Build split-panel layout for tasks page
  - [ ] 2.4.4 Create AI task generator panel (left side)
  - [ ] 2.4.5 Implement chat interface for AI interaction
  - [ ] 2.4.6 Add sprint configuration controls
  - [ ] 2.4.7 Build task list panel (right side)
  - [ ] 2.4.8 Implement task cards with status icons
  - [ ] 2.4.9 Add search and filter controls
  - [ ] 2.4.10 Implement "Sync GitLab" button
  - [ ] 2.4.11 Create generated tasks preview section
  - [ ] 2.4.12 Build review & submit dialog
  - [ ] 2.4.13 Implement inline editing in review dialog
  - [ ] 2.4.14 Add bulk task submission to GitLab
  - [ ] 2.4.15 Implement panel collapse/expand functionality
  - [ ] 2.4.16 Replace mock tasks page
  - _Requirements: 5.1-5.15, 6.1, 6.3, 35.1-35.9, 36.1-36.11, 37.1-37.10, 38.1-38.9_
  - _Estimated: 4 days_

- [ ] 2.5 Implement GitLab webhook handler
  - [ ] 2.5.1 Create webhook API endpoint
  - [ ] 2.5.2 Implement webhook signature verification
  - [ ] 2.5.3 Handle issue created/updated events
  - [ ] 2.5.4 Handle merge request events
  - [ ] 2.5.5 Handle milestone events
  - [ ] 2.5.6 Update local database on webhook events
  - [ ] 2.5.7 Add webhook logging and monitoring
  - [ ] 2.5.8 Create webhook setup instructions
  - _Requirements: 6.1, 6.6, 10.6, 17.1, 17.5, 17.8, 25.1-25.8_
  - _Estimated: 2 days_

- [ ] 2.6 Build API proxy for private GitLab instances
  - [ ] 2.6.1 Create proxy API endpoint
  - [ ] 2.6.2 Implement request forwarding
  - [ ] 2.6.3 Add authentication handling
  - [ ] 2.6.4 Implement response caching
  - [ ] 2.6.5 Add error handling and logging
  - [ ] 2.6.6 Configure CORS for private networks
  - _Requirements: 6.1-6.4, 26.1-26.8_
  - _Estimated: 1 day_

- [ ] 2.7 Checkpoint - Verify GitLab integration
  - [ ] 2.7.1 Test GitLab connection and authentication
  - [ ] 2.7.2 Test issue sync from GitLab
  - [ ] 2.7.3 Test webhook event handling
  - [ ] 2.7.4 Verify data consistency
  - _Estimated: 0.5 days_

**Phase 2 Total: ~15.5 days**

---

### Phase 3: AI Features

**Goal:** Implement AI provider abstraction and AI-powered features.

- [ ] 3.1 Implement AI provider service abstraction
  - [ ] 3.1.1 Create AI provider interface
  - [ ] 3.1.2 Implement OpenAI provider
  - [ ] 3.1.3 Implement Anthropic provider
  - [ ] 3.1.4 Implement custom provider support
  - [ ] 3.1.5 Create provider factory/selector
  - [ ] 3.1.6 Add streaming response support
  - [ ] 3.1.7 Implement token counting and limits
  - [ ] 3.1.8 Add error handling and retries
  - _Requirements: 3.8, 5.2, 5.9, 18.2, 19.2_
  - _Estimated: 2 days_

- [ ] 3.2 Implement dynamic prompt template management
  - [ ] 3.2.1 Create prompt_templates table
  - [ ] 3.2.2 Implement template CRUD operations
  - [ ] 3.2.3 Create template editor UI
  - [ ] 3.2.4 Add variable substitution system
  - [ ] 3.2.5 Implement template versioning
  - [ ] 3.2.6 Add template testing interface
  - [ ] 3.2.7 Create default templates for each AI feature
  - _Requirements: 5.1, 5.2, 18.1, 19.1, 27.1-27.9_
  - _Estimated: 2 days_

- [ ] 3.3 Build file upload system for AI analysis
  - [ ] 3.3.1 Create file upload component
  - [ ] 3.3.2 Implement file storage in Supabase Storage
  - [ ] 3.3.3 Add file type validation (PDF, DOCX, TXT, audio)
  - [ ] 3.3.4 Implement file parsing service
  - [ ] 3.3.5 Add text extraction from documents
  - [ ] 3.3.6 Implement audio transcription
  - [ ] 3.3.7 Create file management UI
  - _Requirements: 22.1, 28.1-28.9_
  - _Estimated: 2 days_

- [ ] 3.4 Build AI-powered task generation with chat interface
  - [ ] 3.4.1 Create conversation management service
  - [ ] 3.4.2 Implement chat message storage and retrieval
  - [ ] 3.4.3 Build chat UI component with message history
  - [ ] 3.4.4 Implement user/assistant message styling
  - [ ] 3.4.5 Add sprint configuration UI (start date, duration)
  - [ ] 3.4.6 Create task generation API endpoint with sprint context
  - [ ] 3.4.7 Implement "Generate" button functionality
  - [ ] 3.4.8 Implement "Add More" button for iterative refinement
  - [ ] 3.4.9 Implement "Reset" button to clear conversation
  - [ ] 3.4.10 Add keyboard shortcut support (Cmd/Ctrl+Enter)
  - [ ] 3.4.11 Implement auto-scroll to latest message
  - [ ] 3.4.12 Create empty state with helpful placeholder
  - [ ] 3.4.13 Build review dialog for generated tasks
  - [ ] 3.4.14 Implement inline editing in review dialog
  - [ ] 3.4.15 Add delete functionality for individual tasks
  - [ ] 3.4.16 Implement "Submit to GitLab" batch creation
  - [ ] 3.4.17 Add validation before submission
  - [ ] 3.4.18 Update Gantt chart after task creation
  - _Requirements: 5.1-5.15, 36.1-36.11, 37.1-37.10_
  - _Estimated: 4 days_

- [ ] 3.5 Implement AI diagram generation
  - [ ] 3.5.1 Create diagram generation API endpoint
  - [ ] 3.5.2 Implement Mermaid diagram generation
  - [ ] 3.5.3 Add diagram type selection (flowchart, sequence, etc.)
  - [ ] 3.5.4 Create diagram preview component
  - [ ] 3.5.5 Implement diagram export (PNG, SVG)
  - [ ] 3.5.6 Add diagram editing capabilities
  - [ ] 3.5.7 Store diagrams in database
  - _Requirements: 18.1-18.8_
  - _Estimated: 2 days_

- [ ] 3.6 Build BDD test scenario generation
  - [ ] 3.6.1 Create test scenario generation API
  - [ ] 3.6.2 Implement Gherkin format generation
  - [ ] 3.6.3 Add scenario preview UI
  - [ ] 3.6.4 Implement scenario editing
  - [ ] 3.6.5 Add scenario export (feature files)
  - [ ] 3.6.6 Link scenarios to requirements
  - [ ] 3.6.7 Store scenarios in database
  - _Requirements: 19.1-19.8_
  - _Estimated: 2 days_

- [ ] 3.7 Implement meeting-to-tasks conversion
  - [ ] 3.7.1 Create meeting upload interface
  - [ ] 3.7.2 Implement audio transcription
  - [ ] 3.7.3 Add AI analysis of meeting content
  - [ ] 3.7.4 Extract action items and decisions
  - [ ] 3.7.5 Generate tasks from action items
  - [ ] 3.7.6 Create meeting summary UI
  - [ ] 3.7.7 Add task assignment from meeting
  - _Requirements: 22.1-22.8_
  - _Estimated: 1 day_

- [ ] 3.8 Checkpoint - Verify AI features
  - [ ] 3.8.1 Test task generation with different inputs
  - [ ] 3.8.2 Test diagram generation
  - [ ] 3.8.3 Test BDD scenario generation
  - [ ] 3.8.4 Test meeting-to-tasks conversion
  - [ ] 3.8.5 Verify AI provider switching works
  - _Estimated: 0.5 days_

**Phase 3 Total: ~15.5 days**

---

### Phase 4: Advanced Features

**Goal:** Implement requirements, epics, Gantt charts, dashboard, cost tracking, and risk management.

- [ ] 4.1 Implement requirement management with AI extraction
  - [ ] 4.1.1 Create requirements table and service
  - [ ] 4.1.2 Implement requirement CRUD operations with MoSCoW priority
  - [ ] 4.1.3 Build split-panel layout component (reusable)
  - [ ] 4.1.4 Create AI requirements analyzer panel (left side)
  - [ ] 4.1.5 Implement meeting transcript input with AI extraction
  - [ ] 4.1.6 Add acceptance criteria extraction from AI
  - [ ] 4.1.7 Build requirements list panel (right side)
  - [ ] 4.1.8 Implement inline editing for title and description
  - [ ] 4.1.9 Add dropdown controls (epic, priority, category)
  - [ ] 4.1.10 Implement "Generate Tasks" button per requirement
  - [ ] 4.1.11 Add progress tracking display (completed/total tasks)
  - [ ] 4.1.12 Implement acceptance criteria display with checkmarks
  - [ ] 4.1.13 Add panel collapse/expand functionality
  - [ ] 4.1.14 Implement search functionality for requirements
  - [ ] 4.1.15 Add "Sync GitLab" button with label filtering
  - [ ] 4.1.16 Replace mock requirements page
  - _Requirements: 14.1-14.15, 35.1-35.9, 39.1-39.10, 41.1-41.8_
  - _Estimated: 3 days_

- [ ] 4.2 Build virtual epic management
  - [ ] 4.2.1 Create epics table and service
  - [ ] 4.2.2 Implement epic CRUD operations
  - [ ] 4.2.3 Add epic-to-issue linking
  - [ ] 4.2.4 Replace mock epics page
  - [ ] 4.2.5 Create epic creation dialog
  - [ ] 4.2.6 Implement epic progress calculation
  - [ ] 4.2.7 Add epic timeline visualization
  - _Requirements: 20.1-20.8_
  - _Estimated: 2 days_

- [ ] 4.3 Implement Gantt chart visualization with AI integration
  - [ ] 4.3.1 Create Gantt chart service
  - [ ] 4.3.2 Implement task timeline calculation
  - [ ] 4.3.3 Replace mock Gantt page with real data
  - [ ] 4.3.4 Add "Generate Tasks with AI" button in Gantt view
  - [ ] 4.3.5 Implement requirements input dialog for AI generation
  - [ ] 4.3.6 Add sprint configuration (start date, duration, team)
  - [ ] 4.3.7 Show AI-generated tasks preview in Gantt timeline
  - [ ] 4.3.8 Add drag-and-drop task scheduling (manual adjustment)
  - [ ] 4.3.9 Implement dependency visualization
  - [ ] 4.3.10 Add milestone markers
  - [ ] 4.3.11 Implement zoom and pan controls
  - [ ] 4.3.12 Add critical path highlighting
  - [ ] 4.3.13 Implement task editing in Gantt view
  - [ ] 4.3.14 Add "Submit to GitLab" action after review
  - [ ] 4.3.15 Implement Gantt export (PDF, PNG)
  - _Requirements: 8.1-8.8_
  - _Estimated: 4 days_

- [ ] 4.4 Build enhanced project dashboard
  - [ ] 4.4.1 Create dashboard service with real data
  - [ ] 4.4.2 Replace mock dashboard charts
  - [ ] 4.4.3 Implement task distribution chart
  - [ ] 4.4.4 Implement team workload chart
  - [ ] 4.4.5 Implement burndown chart
  - [ ] 4.4.6 Implement cost trends chart
  - [ ] 4.4.7 Add real-time activity feed
  - [ ] 4.4.8 Implement dashboard customization
  - _Requirements: 9.1-9.8_
  - _Estimated: 2 days_

- [ ] 4.5 Implement cost tracking and budget management
  - [ ] 4.5.1 Create costs table and service
  - [ ] 4.5.2 Implement cost entry CRUD
  - [ ] 4.5.3 Replace mock costs page
  - [ ] 4.5.4 Add budget tracking
  - [ ] 4.5.5 Implement cost allocation by member
  - [ ] 4.5.6 Add cost forecasting
  - [ ] 4.5.7 Implement cost reports and export
  - _Requirements: 21.1-21.8_
  - _Estimated: 2 days_

- [ ] 4.6 Build risk management system
  - [ ] 4.6.1 Create risks table and service
  - [ ] 4.6.2 Implement risk CRUD operations
  - [ ] 4.6.3 Replace mock risks page
  - [ ] 4.6.4 Add risk assessment (impact × probability)
  - [ ] 4.6.5 Implement mitigation plan tracking
  - [ ] 4.6.6 Add risk status updates
  - [ ] 4.6.7 Implement risk matrix visualization
  - _Requirements: 23.1-23.8_
  - _Estimated: 2 days_

- [ ] 4.7 Implement milestone and sprint management
  - [ ] 4.7.1 Create milestones table and service
  - [ ] 4.7.2 Implement milestone CRUD operations
  - [ ] 4.7.3 Add sprint management
  - [ ] 4.7.4 Implement milestone-to-task linking
  - [ ] 4.7.5 Add milestone progress tracking
  - [ ] 4.7.6 Implement sprint burndown
  - _Requirements: 16.1-16.8_
  - _Estimated: 2 days_

- [ ] 4.8 Build notification and activity system
  - [ ] 4.8.1 Create notifications table
  - [ ] 4.8.2 Implement notification service
  - [ ] 4.8.3 Add activity logging
  - [ ] 4.8.4 Create notification UI component
  - [ ] 4.8.5 Implement real-time notifications
  - [ ] 4.8.6 Add notification preferences
  - [ ] 4.8.7 Implement email notifications
  - _Requirements: 17.1-17.8_
  - _Estimated: 2 days_

- [ ] 4.9 Implement time tracking features
  - [ ] 4.9.1 Create time_entries table
  - [ ] 4.9.2 Implement time tracking service
  - [ ] 4.9.3 Add time entry UI
  - [ ] 4.9.4 Implement time reports
  - [ ] 4.9.5 Add time-to-cost conversion
  - _Requirements: 15.1-15.7_
  - _Estimated: 1 day_

- [ ] 4.10 Build automated documentation generation
  - [ ] 4.10.1 Create documentation templates
  - [ ] 4.10.2 Implement doc generation service
  - [ ] 4.10.3 Add project summary generation
  - [ ] 4.10.4 Implement status report generation
  - [ ] 4.10.5 Add export to PDF/Markdown
  - _Requirements: 24.1-24.8_
  - _Estimated: 2 days_

- [ ] 4.11 Implement SRS export to MS Word
  - [ ] 4.11.1 Install and configure docx library (bun add docx)
  - [ ] 4.11.2 Create SRS export service in lib/services/srs-export.ts
  - [ ] 4.11.3 Implement cover page generation with project metadata
  - [ ] 4.11.4 Implement table of contents with hyperlinks
  - [ ] 4.11.5 Implement requirements formatting by category
  - [ ] 4.11.6 Add acceptance criteria formatting as numbered lists
  - [ ] 4.11.7 Include linked tasks count and progress tracking
  - [ ] 4.11.8 Implement glossary section generation
  - [ ] 4.11.9 Implement revision history table
  - [ ] 4.11.10 Apply professional document styling (headers, footers, page numbers)
  - [ ] 4.11.11 Create API endpoint for SRS export (POST /api/projects/:id/export/srs)
  - [ ] 4.11.12 Add "Export SRS" button to requirements page
  - [ ] 4.11.13 Implement file download with proper naming (SRS_{ProjectName}_{Date}.docx)
  - [ ] 4.11.14 Add loading state during document generation
  - [ ] 4.11.15 Implement error handling and retry mechanism
  - [ ] 4.11.16 Add support for exporting selected requirements only
  - [ ] 4.11.17 Create SRS template configuration system
  - [ ] 4.11.18 Add document metadata (author, company, properties)
  - [ ] 4.11.19 Write unit tests for SRS generation
  - [ ] 4.11.20 Test with various requirement counts and content sizes
  - _Requirements: 42.1-42.18_
  - _Estimated: 3 days_

- [ ] 4.12 Build global command palette (Cmd+K)
  - [ ] 4.12.1 Create command palette component
  - [ ] 4.12.2 Implement command registry
  - [ ] 4.12.3 Add navigation commands
  - [ ] 4.12.4 Add action commands
  - [ ] 4.12.5 Implement fuzzy search
  - [ ] 4.12.6 Add keyboard shortcuts
  - _Requirements: 13.4, 29.1-29.9_
  - _Estimated: 1 day_

- [ ] 4.13 Implement semantic search with pgvector
  - [ ] 4.13.1 Enable pgvector extension
  - [ ] 4.13.2 Create embeddings service
  - [ ] 4.13.3 Implement content indexing
  - [ ] 4.13.4 Add semantic search API
  - [ ] 4.13.5 Create search UI
  - [ ] 4.13.6 Implement search result ranking
  - _Requirements: 30.1-30.9_
  - _Estimated: 2 days_

- [ ] 4.14 Checkpoint - Verify advanced features
  - [ ] 4.14.1 Test all feature integrations
  - [ ] 4.14.2 Verify data consistency
  - [ ] 4.14.3 Test performance under load
  - [ ] 4.14.4 Test SRS export with various scenarios
  - _Estimated: 1 day_

**Phase 4 Total: ~29 days**

---

### Phase 5: Polish & Deployment

**Goal:** Comprehensive testing, performance optimization, and production deployment setup.

- [ ] 5.1 Implement comprehensive error handling
  - [ ] 5.1.1 Create global error boundary component
  - [ ] 5.1.2 Implement API error handling middleware
  - [ ] 5.1.3 Add user-friendly error messages
  - [ ] 5.1.4 Implement error logging service
  - [ ] 5.1.5 Add retry logic for transient failures
  - [ ] 5.1.6 Create error reporting UI
  - _Requirements: 11.1-11.7_
  - _Estimated: 2 days_

- [ ] 5.2 Optimize performance and caching
  - [ ] 5.2.1 Implement React Query for data caching
  - [ ] 5.2.2 Add Redis caching layer
  - [ ] 5.2.3 Optimize database queries with indexes
  - [ ] 5.2.4 Implement lazy loading for components
  - [ ] 5.2.5 Add image optimization
  - [ ] 5.2.6 Implement code splitting
  - [ ] 5.2.7 Add service worker for offline support
  - _Requirements: 10.2-10.6, 12.1-12.3, 31.1-31.8_
  - _Estimated: 2 days_

- [ ] 5.3 Ensure responsive design and accessibility
  - [ ] 5.3.1 Test all pages on mobile devices
  - [ ] 5.3.2 Fix responsive layout issues
  - [ ] 5.3.3 Add ARIA labels to all interactive elements
  - [ ] 5.3.4 Implement keyboard navigation
  - [ ] 5.3.5 Test with screen readers
  - [ ] 5.3.6 Ensure color contrast meets WCAG standards
  - _Requirements: 12.1-12.6_
  - _Estimated: 2 days_

- [ ] 5.4 Write comprehensive tests
  - [ ] 5.4.1 Write unit tests for all services
  - [ ] 5.4.2 Write integration tests for API endpoints
  - [ ] 5.4.3 Write E2E tests for critical user flows
  - [ ] 5.4.4 Add component tests with React Testing Library
  - [ ] 5.4.5 Implement test coverage reporting
  - [ ] 5.4.6 Set up CI test automation
  - _Requirements: All service-level requirements_
  - _Estimated: 3 days_

- [ ] 5.5 Set up monitoring and observability
  - [ ] 5.5.1 Integrate error tracking (Sentry)
  - [ ] 5.5.2 Add performance monitoring
  - [ ] 5.5.3 Implement logging aggregation
  - [ ] 5.5.4 Create monitoring dashboards
  - [ ] 5.5.5 Set up alerts for critical issues
  - _Requirements: 11.1, 11.3, 11.7_
  - _Estimated: 1 day_

- [ ] 5.6 Configure deployment and CI/CD
  - [ ] 5.6.1 Create Dockerfile for production
  - [ ] 5.6.2 Set up GitHub Actions workflow
  - [ ] 5.6.3 Configure environment variables
  - [ ] 5.6.4 Set up staging environment
  - [ ] 5.6.5 Configure production deployment
  - [ ] 5.6.6 Add deployment rollback strategy
  - _Requirements: Deployment infrastructure_
  - _Estimated: 2 days_

- [ ] 5.7 Implement data integrity and sync jobs
  - [ ] 5.7.1 Create background job system
  - [ ] 5.7.2 Implement GitLab sync job
  - [ ] 5.7.3 Add data validation jobs
  - [ ] 5.7.4 Implement cleanup jobs
  - [ ] 5.7.5 Add job monitoring and alerts
  - _Requirements: 10.2-10.4, 6.6, 32.1-32.9_
  - _Estimated: 2 days_

- [ ] 5.8 Add internationalization support
  - [ ] 5.8.1 Expand Thai translations
  - [ ] 5.8.2 Add English translations
  - [ ] 5.8.3 Implement language switcher
  - [ ] 5.8.4 Test all pages in both languages
  - _Requirements: User experience enhancement_
  - _Estimated: 1 day_

- [ ] 5.9 Final polish and optimization
  - [ ] 5.9.1 Review and fix UI inconsistencies
  - [ ] 5.9.2 Optimize bundle size
  - [ ] 5.9.3 Add loading states everywhere
  - [ ] 5.9.4 Improve error messages
  - [ ] 5.9.5 Add helpful tooltips
  - _Requirements: 11.4, 12.1-12.6_
  - _Estimated: 2 days_

- [ ] 5.10 Final checkpoint and production readiness
  - [ ] 5.10.1 Complete security audit
  - [ ] 5.10.2 Performance testing under load
  - [ ] 5.10.3 Final UAT with stakeholders
  - [ ] 5.10.4 Create deployment checklist
  - _Estimated: 1 day_

**Phase 5 Total: ~18 days**

---

### Phase 6: Plan Management

**Goal:** Implement plan versioning, re-planning, scenarios, and impact analysis.

- [ ] 6.1 Implement plan versioning and baseline management
  - [ ] 6.1.1 Create plan_versions table
  - [ ] 6.1.2 Implement snapshot creation service
  - [ ] 6.1.3 Add version comparison UI
  - [ ] 6.1.4 Implement baseline setting
  - [ ] 6.1.5 Add version restore functionality
  - [ ] 6.1.6 Create version history timeline
  - _Requirements: 33.1-33.5, 33.16-33.20_
  - _Estimated: 3 days_

- [ ] 6.2 Build AI-assisted re-planning system
  - [ ] 6.2.1 Create re-planning API endpoint
  - [ ] 6.2.2 Implement AI prompt for plan optimization
  - [ ] 6.2.3 Add constraint handling (resources, deadlines)
  - [ ] 6.2.4 Create re-planning UI dialog
  - [ ] 6.2.5 Implement plan preview before applying
  - [ ] 6.2.6 Add plan comparison view
  - _Requirements: 33.6-33.10_
  - _Estimated: 3 days_

- [ ] 6.3 Implement what-if scenario simulation
  - [ ] 6.3.1 Create scenarios table
  - [ ] 6.3.2 Implement scenario creation service
  - [ ] 6.3.3 Add scenario parameter configuration
  - [ ] 6.3.4 Implement scenario simulation engine
  - [ ] 6.3.5 Create scenario comparison UI
  - [ ] 6.3.6 Add scenario export/import
  - _Requirements: 33.11-33.15_
  - _Estimated: 2 days_

- [ ] 6.4 Build change impact analysis system
  - [ ] 6.4.1 Create impact analysis service
  - [ ] 6.4.2 Implement dependency graph analysis
  - [ ] 6.4.3 Add timeline impact calculation
  - [ ] 6.4.4 Implement resource impact analysis
  - [ ] 6.4.5 Create impact visualization UI
  - [ ] 6.4.6 Add impact report generation
  - _Requirements: 33.21-33.25_
  - _Estimated: 2 days_

- [ ] 6.5 Implement bulk task operations
  - [ ] 6.5.1 Add multi-select for tasks
  - [ ] 6.5.2 Implement bulk status update
  - [ ] 6.5.3 Add bulk assignment
  - [ ] 6.5.4 Implement bulk date adjustment
  - [ ] 6.5.5 Add bulk delete with confirmation
  - [ ] 6.5.6 Create bulk operation history
  - _Requirements: 33.26-33.30_
  - _Estimated: 2 days_

- [ ] 6.6 Build timeline adjustment features
  - [ ] 6.6.1 Implement drag-to-adjust dates
  - [ ] 6.6.2 Add cascade date updates
  - [ ] 6.6.3 Implement smart scheduling
  - [ ] 6.6.4 Add conflict detection
  - [ ] 6.6.5 Create timeline optimization tool
  - _Requirements: 33.31-33.35_
  - _Estimated: 2 days_

- [ ] 6.7 Implement resource reallocation system
  - [ ] 6.7.1 Create resource allocation view
  - [ ] 6.7.2 Implement workload balancing
  - [ ] 6.7.3 Add resource conflict detection
  - [ ] 6.7.4 Implement reallocation suggestions
  - [ ] 6.7.5 Create resource utilization reports
  - _Requirements: 33.36-33.40_
  - _Estimated: 2 days_

- [ ] 6.8 Build scope management system
  - [ ] 6.8.1 Create scope change request form
  - [ ] 6.8.2 Implement scope approval workflow
  - [ ] 6.8.3 Add scope impact analysis
  - [ ] 6.8.4 Create scope change history
  - [ ] 6.8.5 Implement scope baseline tracking
  - _Requirements: 33.41-33.45_
  - _Estimated: 2 days_

- [ ] 6.9 Checkpoint - Verify plan management features
  - [ ] 6.9.1 Test version management
  - [ ] 6.9.2 Test AI re-planning
  - [ ] 6.9.3 Test scenario simulation
  - [ ] 6.9.4 Test impact analysis
  - _Estimated: 1 day_

**Phase 6 Total: ~19 days**

---

### Phase 7: Acceptance Criteria Management

**Goal:** Implement acceptance criteria tracking, test case management, and traceability.

- [ ] 7.1 Implement acceptance criteria tracking system
  - _Requirements: 34.1-34.5_
  - _Estimated: 2 days_

- [ ] 7.2 Build test case management system
  - _Requirements: 34.6-34.10_
  - _Estimated: 2 days_

- [ ] 7.3 Implement acceptance testing workflow
  - _Requirements: 34.11-34.15_
  - _Estimated: 2 days_

- [ ] 7.4 Build traceability matrix system
  - _Requirements: 34.16-34.20_
  - _Estimated: 2 days_

- [ ] 7.5 Implement AI test case generation
  - _Requirements: 34.21-34.25_
  - _Estimated: 2 days_

- [ ] 7.6 Build acceptance sign-off system
  - _Requirements: 34.26-34.30_
  - _Estimated: 2 days_

- [ ] 7.7 Checkpoint - Verify acceptance criteria management
  - _Estimated: 1 day_

**Phase 7 Total: ~13 days**

---

## Summary

### Total Estimated Time by Phase:
- **Phase 0 (Prototype)**: ~5 days remaining (mostly complete)
- **Phase 1 (Foundation)**: ~9.5 days
- **Phase 2 (Core Features)**: ~15.5 days
- **Phase 3 (AI Features)**: ~15.5 days
- **Phase 4 (Advanced Features)**: ~26 days
- **Phase 5 (Polish & Deployment)**: ~18 days
- **Phase 6 (Plan Management)**: ~19 days
- **Phase 7 (Acceptance Criteria)**: ~13 days

**Total Remaining: ~121.5 days (~5.75 months with 1 developer)**

## Notes

- All tasks reference specific requirements for traceability
- Each phase builds incrementally on previous phases
- Checkpoints ensure validation at key milestones
- Use Bun runtime - always use `bun install`, `bun run`, and `bunx --bun` commands
- Supabase handles authentication, database, and real-time features
- GitLab CE integration is per-project with encrypted credentials
- AI providers are configurable per project (OpenAI, Anthropic, custom)
- Focus on type safety with TypeScript and Zod validation
- Use Shadcn UI components for consistent design
- Implement comprehensive error handling and user feedback throughout
- Security is paramount - encrypt credentials, implement RLS, validate all inputs
