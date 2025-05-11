# SCAD System Rules & Guidelines

## Overview

This document outlines the rules, standards, and guidelines for the Student Career Advising Department (SCAD) system. All developers should consult this document before making changes to the project to ensure consistency and compliance with established requirements.

## Table of Contents

1. [Project Structure](#project-structure)gdfsdfads

2. [Separation of Concerns](#separation-of-concerns)
3. [User Roles & Permissions](#user-roles--permissions)
4. [Application Statuses & Workflows](#application-statuses--workflows)
5. [Component Guidelines](#component-guidelines)
6. [Data Management](#data-management)
7. [UI/UX Standards](#uiux-standards)
8. [Validation Rules](#validation-rules)
9. [Security Guidelines](#security-guidelines)
10. [Core Features](#core-features)
11. [Development Workflow](#development-workflow)
12. [Design Guidelines](#design-guidelines)

---

## Project Structure

The SCAD system follows a structured organization to maintain code clarity and separation of concerns:

```
scad-system/
├── public/                 # Static assets and index.html
├── src/                    # Source code
│   ├── assets/             # Images, icons, and other static resources
│   │   ├── images/         # Image files
│   │   └── styles/         # Global CSS files
│   ├── components/         # Reusable UI components
│   │   ├── auth/           # Authentication-related components
│   │   ├── common/         # Shared components used across the application
│   │   │   └── NotificationSystem/ # Centralized notification components
│   │   ├── company/        # Company-specific components
│   │   ├── layout/         # Layout components (headers, footers, etc.)
│   │   ├── proStudent/     # PRO student-specific components
│   │   ├── scadOffice/     # SCAD office admin components
│   │   ├── student/        # Regular student components
│   │   └── three/          # 3D visualization components
│   ├── contexts/           # React context providers
│   │   ├── AuthContext.js  # Authentication state management
│   │   └── NotificationContext.js # Notification system
│   ├── data/               # Data-related files
│   │   └── mock/           # Centralized mock data for development
│   ├── pages/              # Full page components
│   │   ├── Applications/   # Application management pages
│   │   ├── Companies/      # Company listing and management
│   │   ├── Dashboard/      # User dashboards
│   │   ├── Internships/    # Internship listings and details
│   │   └── ...             # Other page components
│   ├── routes/             # Routing configuration
│   ├── services/           # API and service functions
│   ├── styles/             # Centralized styling system
│   │   ├── components/     # Reusable styled components
│   │   ├── GlobalStyles.js # Global styles
│   │   ├── ThemeProvider.js # Theme provider
│   │   └── theme.js        # Theme configuration
│   └── utils/              # Utility functions
├── docs/                   # Documentation
└── package.json            # Dependencies and scripts
```

### File Organization Guidelines

1. **Component Structure**:
   - Place component files in the appropriate directory based on their purpose and user type
   - Keep related components together in the same directory
   - Use index.js files to simplify imports

2. **Styling Organization**:
   - Use the centralized styling system in `src/styles/components/` for reusable UI elements
   - Import styled components from the central location using the index.js barrel file
   - Avoid duplicating styled components across different files

3. **Data Organization**:
   - Store mock data in the centralized `src/data/mock/` directory
   - Use descriptive file names for different data types (e.g., companies.js, internships.js)
   - Import mock data from the central location

4. **Page Structure**:
   - Place full page components in the appropriate folder under `src/pages/`
   - Pages should compose multiple components rather than contain complex logic
   - Keep business logic separate from UI rendering

5. **State Management**:
   - Use local state for component-specific state
   - Use context for cross-component state
   - Create new context providers for complex features if needed

6. **Data Fetching**:
   - Keep API calls in service files or custom hooks
   - Handle loading and error states consistently

---

## Separation of Concerns

The SCAD system follows a clear separation of concerns to maintain code quality and scalability. When implementing new features or pages, adhere to these principles:

### 1. Component Layer Separation

- **Pages**: High-level components that represent entire screens/routes
- **Components**: Reusable UI elements organized by domain
- **Contexts**: Global state management
- **Services**: External API communication

### 2. Domain Separation

Components and logic should be organized by domain/user role:
- **auth**: Authentication-related components and logic
- **student**: Regular student features
- **proStudent**: PRO student-specific features
- **company**: Company-related features
- **scadOffice**: Administrative features
- **common**: Shared components used across domains

### 3. Implementation Guidelines

When adding a new feature or page:

1. **Identify the Domain**: Determine which user role(s) the feature belongs to
2. **Create Components**: 
   - Place reusable UI components in the appropriate domain folder under `src/components/`
   - Keep components focused on a single responsibility
   - Create components that can be reused across the application when possible

3. **Create Pages**:
   - Place full page components in the appropriate folder under `src/pages/`
   - Pages should compose multiple components rather than contain complex logic
   - Keep business logic separate from UI rendering

4. **Update Routes**:
   - Add new routes to `src/routes/index.js`
   - Specify required roles for protected routes

5. **State Management**:
   - Use local state for component-specific state
   - Use context for cross-component state
   - Create new context providers for complex features if needed

6. **Data Fetching**:
   - Keep API calls in service files or custom hooks
   - Handle loading and error states consistently

---

## User Roles & Permissions

### Students

- **Regular Students**

  - Can create and update their profile
  - Can browse and apply for internships
  - Can view and track their applications
  - Can upload required documents (CV, cover letter, transcripts)
  - Cannot see other students' applications
  - Cannot modify application status

- **PRO Students** (Students who have completed at least 3 months of internship)
  - All regular student permissions
  - Can access career guidance resources
  - Can schedule video calls with career counselors
  - Can participate in workshops
  - Can take online assessments
  - Receive a PRO badge on their profile

### Companies

- Can register for accounts (pending SCAD Office approval)
- Can create, update, and delete internship postings
- Can review applications for their internship postings
- Can change application statuses (pending → finalized → accepted/rejected)
- Can manage current interns and track internship completion
- Can create evaluations for interns
- Cannot access student data beyond application information
- Cannot modify student profiles

### SCAD Office

- Can approve/reject company registrations
- Can view all internship postings across all companies
- Can generate reports and view system statistics
- Can monitor all applications in the system
- Can communicate with both students and companies
- Can organize and schedule workshops
- Has full administrative access to the system

### Faculty Members

- Can view student reports related to their department
- Can approve/flag/reject student internship reports
- Can view statistics about their department's students
- Cannot modify company or internship data
- Limited access to student profiles

---

## Application Statuses & Workflows

### Company Registration Status

- **Pending**: Initial state after a company submits registration
- **Approved**: SCAD Office has approved the company's participation
- **Rejected**: SCAD Office has declined the company's participation

### Internship Application Status

1. **Pending**: Initial state when a student submits an application
2. **Finalized**: Company has reviewed and shortlisted the application
3. **Interview**: Student has been selected for an interview
4. **Accepted**: Student has been accepted for the internship
5. **Rejected**: Student has not been accepted for the internship

### Internship Status

- **Current Intern**: Student is actively participating in an internship
- **Internship Complete**: Student has completed the internship

### Internship Report Status

- **Pending**: Report submitted by student, awaiting review
- **Flagged**: Faculty has noted issues that need to be addressed
- **Rejected**: Report has been rejected and needs major revision
- **Accepted**: Report has been approved by faculty

---

## Component Guidelines

### General Component Structure

- Each component should be in its own folder
- Component folders should include the main component file and any related files
- Follow the established folder structure

### Component Naming

- Use PascalCase for component names (e.g., `StudentProfile.js`)
- Be descriptive and specific with component names
- Prefix components with their user type when applicable (e.g., `StudentProfile`, `CompanyDashboard`)

### Component Organization

- Keep components focused on a single responsibility
- Create reusable components for UI elements that appear in multiple places
- Organize imports logically (React first, then libraries, then local components)
- Use consistent destructuring patterns for props

### State Management

- Use React hooks for state management (useState, useEffect, useContext)
- Keep state as close to where it's used as possible
- Use context for state that needs to be accessible across multiple components
- Avoid prop drilling more than 2 levels deep

---

## Data Management

### Data Models

- **User**: Basic authentication and role information
- **Student Profile**: Academic and career information
- **Company Profile**: Company details and verification information
- **Internship Posting**: Job details, requirements, and application count
- **Application**: Connection between student and internship posting
- **Internship**: Records of active and completed internships
- **Report**: Student-submitted internship reports
- **Evaluation**: Company feedback on interns

### Data Validation

- Validate all form inputs before submission
- Validate file uploads for file type and size
- Ensure required fields are provided
- Validate date ranges (e.g., internship start date before end date)

### Mock Data Guidelines

- Store all mock data in the centralized `src/data/mock/` directory
- Create separate files for different data types (e.g., companies.js, internships.js)
- Export mock data as named exports for better discoverability
- Use realistic mock data for development
- Include edge cases in mock data
- Keep mock data consistent with the real data model
- Use consistent mock data across components
- Import mock data from the central location rather than duplicating it

### Data Import Guidelines

- Import mock data using destructuring for better readability:
  ```javascript
  import { companiesData } from '../../../data/mock/companies';
  ```
- When importing multiple data sets, use line breaks for better readability:
  ```javascript
  import { 
    suggestedInternships, 
    applicationStatus, 
    upcomingDeadlines 
  } from '../../../data/mock/studentInternships';
  ```

---

## UI/UX Standards

### Color Scheme

- Primary: `#2196f3` (blue)
- Secondary: `#7f8c8d` (gray)
- Accent: `#3498db` (light blue)
- Success: `#4caf50` (green)
- Warning: `#ff9800` (orange)
- Danger: `#f44336` (red)
- Info: `#2196f3` (blue)

### Typography

- Primary Font: Roboto
- Header Sizes:
  - H1: 2rem
  - H2: 1.5rem
  - H3: 1.25rem
- Body Text: 1rem
- Small Text: 0.875rem

### Layout

- Mobile-first design approach
- Maximum container width: 1200px
- Standard spacing:
  - xs: 0.25rem
  - sm: 0.5rem
  - md: 1rem
  - lg: 1.5rem
  - xl: 2rem

### Component Styling

- Use the centralized styled components from `src/styles/components/` directory
- Import styled components using the barrel file:
  ```javascript
  import { Button, Card, FormInput } from '../../../styles/components';
  ```
- For specific component imports, use destructuring:
  ```javascript
  import { 
    CompanyCard, 
    CompanyHeader, 
    CompanyLogo 
  } from '../../../styles/components';
  ```
- Follow consistent naming conventions for styled components
- Use CSS variables for theme values
- Ensure all components are responsive
- Use grid layouts for dashboard components
- Implement consistent card styling across the application
- Avoid duplicating styled components across different files
- When creating new styled components, add them to the centralized system
- Use named exports for styled components to improve code readability
- Use named constants for default exports to avoid ESLint warnings:
  ```javascript
  const componentExports = {
    ComponentA,
    ComponentB
  };
  
  export default componentExports;
  ```

### Dashboard Design

- Use a grid-based layout for organizing content
- Implement responsive breakpoints (1200px for desktop to mobile transition)
- Include clear section headers with "View All" links where applicable
- Use cards with consistent styling for content grouping
- Implement subtle animations and transitions (0.2-0.3s)

### Card Components

- Use consistent border-radius (8-10px)
- Implement subtle shadows (0 2px 8px rgba(0, 0, 0, 0.1))
- Add hover effects for interactive cards
- Include clear call-to-action buttons
- Use consistent padding (16-20px)

### Notification System

- Display notifications for user actions
- Auto-dismiss notifications after 3 seconds
- Use appropriate colors for different notification types
- Position notifications consistently across the application
- Implement smooth fade animations

---

## Validation Rules

### Student Profile

- Name: Required, alphabets only
- Email: Required, valid email format with domain verification
- Phone: Required, follows E.164 standard
- GPA: Required, between 0.0 and 4.0
- Major: Required, must be from the predefined list
- Semester: Required, between 1 and 12

### Company Registration

- Company Name: Required, minimum 3 characters
- Industry: Required, must be from the predefined list
- Size: Required, must be small/medium/large/corporate
- Email: Required, valid business email
- Documents: At least one tax document required

### Internship Posting

- Title: Required, minimum 5 characters
- Industry: Required, from predefined list
- Duration: Required, between 1 and 12 months
- Location: Required
- Description: Required, minimum 50 characters
- Skills: At least one skill required

### Application

- Cover Letter: Required, minimum 100 characters
- Resume/CV: Required, PDF format only
- Transcripts: Required, PDF format only
- Additional Documents: Optional, PDF/DOC/DOCX format

---

## Security Guidelines

### Authentication

- Use JWT tokens for authentication
- Implement token refresh mechanism
- Store tokens securely (HTTP-only cookies)
- Implement proper session management

### Authorization

- Role-based access control for all routes and actions
- Validate permissions on both client and server
- Prevent unauthorized access to sensitive data

### Data Protection

- Sanitize all user inputs to prevent XSS attacks
- Implement CSRF protection
- Secure file uploads (validate file types, scan for malware)
- Encrypt sensitive data in transit and at rest

---

## Core Features

### Student Features

- Profile creation and management
- Internship discovery and application
- Application tracking
- Document management
- Internship reporting

### PRO Student Features

- Career guidance appointments
- Workshop registration and attendance
- Online assessments
- Certification management

### Company Features

- Registration and profile management
- Internship posting management
- Application review and processing
- Interview scheduling
- Intern management and evaluation

### SCAD Office Features

- Company approval workflow
- System monitoring and reporting
- Workshop organization
- Communication management

### Faculty Features

- Report review and feedback
- Department statistics
- Student career trajectory monitoring

---

## Development Workflow

### Adding a New Feature

1. **Planning**:
   - Identify the user role(s) the feature serves
   - Define the feature requirements and acceptance criteria
   - Design the UI/UX flow

2. **Implementation**:
   - Create/modify components in the appropriate domain folder
   - Follow the separation of concerns principles
   - Implement proper validation and error handling
   - Add necessary routes and permissions

3. **Testing**:
   - Test the feature with different user roles
   - Verify that all validation rules are enforced
   - Ensure responsive design works on all target devices

4. **Documentation**:
   - Update this document if the feature introduces new patterns or rules
   - Document any complex logic or algorithms

### Code Review Checklist

- [ ] Code follows the separation of concerns principles
- [ ] Components are placed in the correct domain folders
- [ ] Proper validation is implemented
- [ ] Authorization checks are in place
- [ ] UI follows the design standards
- [ ] No unnecessary prop drilling
- [ ] Error handling is implemented
- [ ] Code is well-documented

---

## Design Guidelines

The SCAD system follows a modern, clean design approach with a focus on usability and engagement for both students and companies. The design should facilitate easy internship discovery, application, and management while maintaining a professional yet approachable aesthetic.

### Visual Design Principles

#### 1. Professional with Approachable Elements

- Use a clean, light-based UI with strategic dark accents for contrast
- Implement card-based designs for internship listings and applications
- Use subtle shadows and elevation to create hierarchy
- Maintain consistent spacing and alignment throughout
- Use rounded corners (8-12px radius) for containers and inputs

#### 2. Interactive Elements for Career Journey

- Design clear call-to-action buttons that stand out
- Use progress indicators for multi-step application processes
- Implement subtle hover and click animations (0.2-0.3s transitions)
- Use visual cues to highlight important actions or information
- Include micro-interactions that provide feedback and delight

#### 3. Information Hierarchy for Decision Making

- Present internship information in scannable, digestible chunks
- Use typography scale to distinguish between primary and secondary information
- Implement clear visual distinction between different statuses (pending, accepted, etc.)
- Use whitespace strategically to improve readability and focus
- Group related information logically to aid quick decision making

### Dashboard Design

For both students and companies, implement dashboard designs that:

- Present key information and metrics at a glance
- Use data visualization for statistics and trends
- Provide clear navigation to different sections
- Include personalized recommendations and notifications
- Maintain a clean, uncluttered layout

### Student-Specific UI Elements

- Personalized internship recommendation cards
- Application tracking timeline
- Skill matching indicators
- Document management interface
- Calendar integration for interviews and deadlines

### Company-Specific UI Elements

- Applicant management dashboard
- Candidate comparison tools
- Interview scheduling interface
- Posting performance analytics
- Talent pool visualization

### PRO Student Dashboard Features

The PRO Student Dashboard should include all regular student features plus:

1. **Career Guidance**
   - Upcoming workshop information
   - Career counselor availability
   - Recommended resources

2. **Suggested Companies**
   - Companies matching student profile
   - Industry and match percentage filtering
   - Company details with logos
   - Save to favorites functionality
   - Apply for internship capability
   - Student feedback previews

3. **Professional Development**
   - Skill assessment tools
   - Certification tracking
   - Learning path recommendations

4. **Networking Opportunities**
   - Industry events
   - Alumni connections
   - Mentorship programs

### Student Dashboard Features

The Student Dashboard should include the following components:

1. **Welcome Section**
   - Personalized greeting
   - Brief system introduction
   - Profile completion indicator

2. **Application Status**
   - List of current applications
   - Status indicators (Pending, Interview, Accepted, Rejected)
   - Last update timestamps
   - Next steps information

3. **Profile Completion**
   - Visual progress bar
   - Checklist of completed and pending tasks
   - Direct link to complete profile

4. **Suggested Internships**
   - Personalized recommendations based on profile
   - Match percentage indicators
   - Company information and logos
   - Application deadlines
   - Quick apply functionality

5. **Upcoming Deadlines**
   - Timeline of approaching deadlines
   - Visual indicators for urgent items
   - Direct links to application forms

### Responsive Design for Career Platform

- Design for mobile-first, optimizing for on-the-go application checking
- Implement collapsible sections for detailed internship information
- Use responsive grids that adjust from 1 column (mobile) to 3+ columns (desktop)
- Ensure touch targets are at least 44×44px on mobile devices
- Implement responsive typography that scales with viewport

### Accessibility for All Users

- Ensure all interactive elements have visible focus states
- Maintain a minimum contrast ratio of 4.5:1 for text
- Provide text alternatives for all non-text content
- Ensure the platform is fully navigable by keyboard
- Test with screen readers to ensure all content is accessible

---

## Recent Updates and Improvements

### May 2025 Updates

1. **Enhanced Dashboard Layouts**
   - Implemented responsive grid layouts for both Student and PRO Student dashboards
   - Fixed card overlapping issues in all dashboard views
   - Improved spacing and alignment for better visual hierarchy

2. **Improved Notification System**
   - Added timeout-based notifications that automatically dismiss
   - Implemented context-specific notification messages
   - Enhanced visual feedback for user actions

3. **Suggested Companies Component**
   - Fixed Apply and Save button functionality
   - Added visual feedback for saved companies
   - Implemented filtering by industry and match percentage
   - Enhanced company cards with match percentage badges

4. **Student Dashboard Redesign**
   - Created a professional, modern interface matching PRO Student dashboard
   - Added application status tracking
   - Implemented profile completion monitoring
   - Added upcoming deadlines section with urgency indicators

5. **Styling Consistency**
   - Standardized card components across the application
   - Implemented consistent color scheme and typography
   - Used styled-components for better style management
   - Enhanced responsive behavior for all screen sizes

---

_This document should be reviewed and updated regularly to reflect changes in the system requirements and implementation._

Last Updated: May 8, 2025
