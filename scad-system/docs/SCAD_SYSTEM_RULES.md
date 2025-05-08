# SCAD System Rules & Guidelines

## Overview

This document outlines the rules, standards, and guidelines for the Student Career Advising Department (SCAD) system. All developers should consult this document before making changes to the project to ensure consistency and compliance with established requirements.

## Table of Contents

1. [Project Structure](#project-structure)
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
│   ├── components/         # Reusable UI components
│   │   ├── auth/           # Authentication-related components
│   │   ├── common/         # Shared components used across the application
│   │   ├── company/        # Company-specific components
│   │   ├── layout/         # Layout components (headers, footers, etc.)
│   │   ├── proStudent/     # PRO student-specific components
│   │   ├── scadOffice/     # SCAD office admin components
│   │   ├── student/        # Regular student components
│   │   └── three/          # 3D visualization components
│   ├── contexts/           # React context providers
│   │   ├── AuthContext.js  # Authentication state management
│   │   └── NotificationContext.js # Notification system
│   ├── pages/              # Full page components
│   │   ├── Applications/   # Application management pages
│   │   ├── Companies/      # Company listing and management
│   │   ├── Dashboard/      # User dashboards
│   │   ├── Internships/    # Internship listings and details
│   │   └── ...             # Other page components
│   ├── routes/             # Routing configuration
│   ├── services/           # API and external service integrations
│   ├── utils/              # Utility functions and helpers
│   ├── hooks/              # Custom React hooks
│   ├── App.js              # Main application component
│   └── index.js            # Application entry point
└── docs/                   # Documentation files
```

### Key Files and Directories

- **src/components/**: Contains reusable UI components organized by domain/user role
- **src/pages/**: Contains full page components that compose multiple components
- **src/contexts/**: Contains React context providers for state management
- **src/routes/**: Contains routing configuration and protected route logic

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

- Use realistic mock data for development
- Include edge cases in mock data
- Keep mock data consistent with the real data model
- Use consistent mock data across components

---

## UI/UX Standards

### Color Scheme

- Primary: `#2c3e50` (dark blue)
- Secondary: `#7f8c8d` (gray)
- Accent: `#3498db` (blue)
- Success: `#2ecc71` (green)
- Warning: `#f39c12` (orange)
- Danger: `#e74c3c` (red)
- Info: `#3498db` (light blue)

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

- Use CSS variables for consistent styling
- Follow the BEM (Block, Element, Modifier) naming convention
- Use flexbox and grid for layouts
- Ensure all components are responsive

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

```jsx
// Dashboard component structure
const Dashboard = ({ userType }) => {
  return (
    <DashboardContainer>
      <Header>
        <WelcomeSection>
          <UserGreeting />
          <QuickStats />
        </WelcomeSection>
        <ActionButtons />
      </Header>
      
      <MainContent>
        <PrimaryPanel>
          {userType === 'student' ? (
            <RecommendedInternships />
          ) : (
            <ApplicationOverview />
          )}
        </PrimaryPanel>
        
        <SecondaryPanel>
          <ActivityFeed />
          <UpcomingDeadlines />
        </SecondaryPanel>
      </MainContent>
    </DashboardContainer>
  );
};
```

### Internship Listing Design

For internship listings, follow these patterns:

```jsx
// Internship card component
const InternshipCard = ({ internship }) => {
  return (
    <Card>
      <CardHeader>
        <CompanyLogo src={internship.company.logo} />
        <TitleSection>
          <InternshipTitle>{internship.title}</InternshipTitle>
          <CompanyName>{internship.company.name}</CompanyName>
        </TitleSection>
        <StatusBadge status={internship.status} />
      </CardHeader>
      
      <CardBody>
        <KeyDetails>
          <Detail icon="location">{internship.location}</Detail>
          <Detail icon="calendar">{internship.duration}</Detail>
          <Detail icon="money">{internship.stipend}</Detail>
        </KeyDetails>
        
        <Description>{internship.shortDescription}</Description>
        
        <SkillTags>
          {internship.skills.map(skill => (
            <Tag key={skill}>{skill}</Tag>
          ))}
        </SkillTags>
      </CardBody>
      
      <CardFooter>
        <DeadlineInfo>
          {internship.isUrgent && <UrgentBadge>Closing Soon</UrgentBadge>}
          <Deadline>Apply by {internship.deadline}</Deadline>
        </DeadlineInfo>
        <ActionButton>View Details</ActionButton>
      </CardFooter>
    </Card>
  );
};
```

### Application Process Design

Design the application process to be clear, step-based, and encouraging:

```jsx
// Application process component
const ApplicationProcess = () => {
  const [currentStep, setCurrentStep] = useState(1);
  
  return (
    <ApplicationContainer>
      <ProcessHeader>
        <StepIndicator currentStep={currentStep} totalSteps={4} />
      </ProcessHeader>
      
      <StepContent>
        {currentStep === 1 && <PersonalInfoStep />}
        {currentStep === 2 && <DocumentUploadStep />}
        {currentStep === 3 && <CoverLetterStep />}
        {currentStep === 4 && <ReviewSubmitStep />}
      </StepContent>
      
      <NavigationButtons>
        {currentStep > 1 && (
          <BackButton onClick={() => setCurrentStep(prev => prev - 1)}>
            Back
          </BackButton>
        )}
        
        {currentStep < 4 ? (
          <NextButton onClick={() => setCurrentStep(prev => prev + 1)}>
            Continue
          </NextButton>
        ) : (
          <SubmitButton>Submit Application</SubmitButton>
        )}
      </NavigationButtons>
    </ApplicationContainer>
  );
};
```

### Component Design

#### Styled Components for Internship System

Use styled-components following these patterns:

```jsx
// Card components for listings
const Card = styled.div`
  background-color: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s, box-shadow 0.3s;
  overflow: hidden;
  margin-bottom: 1.5rem;
  border: 1px solid rgba(0, 0, 0, 0.05);
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  }
`;

// Status badges
const StatusBadge = styled.span`
  padding: 0.4rem 0.8rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  
  ${props => {
    switch(props.status) {
      case 'open':
        return `
          background-color: rgba(15, 157, 88, 0.1);
          color: #0F9D58;
          border: 1px solid rgba(15, 157, 88, 0.2);
        `;
      case 'closing-soon':
        return `
          background-color: rgba(244, 180, 0, 0.1);
          color: #F4B400;
          border: 1px solid rgba(244, 180, 0, 0.2);
        `;
      case 'closed':
        return `
          background-color: rgba(219, 68, 55, 0.1);
          color: #DB4437;
          border: 1px solid rgba(219, 68, 55, 0.2);
        `;
      default:
        return `
          background-color: rgba(66, 133, 244, 0.1);
          color: #4285F4;
          border: 1px solid rgba(66, 133, 244, 0.2);
        `;
    }
  }}
`;

// Action buttons
const ActionButton = styled.button`
  padding: 0.7rem 1.2rem;
  background-color: #4285F4;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background-color: #3367D6;
    transform: translateY(-2px);
  }
  
  &:active {
    transform: translateY(0);
  }
  
  &.secondary {
    background-color: transparent;
    color: #4285F4;
    border: 1px solid #4285F4;
    
    &:hover {
      background-color: rgba(66, 133, 244, 0.05);
    }
  }
`;

// Form elements
const Input = styled.input`
  width: 100%;
  padding: 0.9rem;
  background-color: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  font-size: 1rem;
  color: #333333;
  transition: all 0.3s;
  
  &:focus {
    outline: none;
    border-color: #4285F4;
    box-shadow: 0 0 0 2px rgba(66, 133, 244, 0.2);
  }
`;
```

### Animation Guidelines

For animations in the internship system, follow these principles:

#### 1. Purposeful Animations

- Use animations to guide users through the application process
- Implement subtle loading states for data fetching operations
- Add transition animations between application steps
- Use micro-animations to provide feedback on user actions

#### 2. Dashboard and Listing Animations

- Implement staggered animations for listing cards when they enter the viewport
- Use subtle hover animations to indicate interactivity
- Add progress animations for application status updates
- Implement smooth transitions between different dashboard views

#### 3. Animation Code Structure

```jsx
// Example of staggered animation for internship listings
const InternshipListings = ({ internships }) => {
  return (
    <ListingsContainer>
      {internships.map((internship, index) => (
        <AnimatedCard 
          key={internship.id}
          style={{
            animationDelay: `${index * 0.05}s`
          }}
        >
          <InternshipCard internship={internship} />
        </AnimatedCard>
      ))}
    </ListingsContainer>
  );
};

// Styled component with animation
const AnimatedCard = styled.div`
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.5s ease forwards;
  
  @keyframes fadeInUp {
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
```

### Color Usage for Internship Platform

- Primary brand: `#4285F4` (Blue) - Main actions, buttons, links
- Secondary: `#5F6368` (Dark Gray) - Secondary text, icons
- Success: `#0F9D58` (Green) - Confirmations, accepted statuses
- Warning: `#F4B400` (Yellow) - Alerts, pending statuses, deadlines
- Error: `#DB4437` (Red) - Errors, rejected statuses
- Background: `#F8F9FA` (Light Gray) - Page backgrounds
- Card background: `#FFFFFF` (White) - Content containers
- Subtle accents: `#E8F0FE` (Light Blue) - Selected items, highlights

### Typography for Career Platform

- Primary Font: 'Inter', system-ui, sans-serif
- Headings:
  - H1: 2rem, weight 700 - Page titles
  - H2: 1.5rem, weight 600 - Section headings
  - H3: 1.25rem, weight 600 - Card titles
- Body:
  - Regular: 1rem, weight 400 - Main content
  - Small: 0.875rem, weight 400 - Secondary information
  - Micro: 0.75rem, weight 500 - Labels, badges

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

_This document should be reviewed and updated regularly to reflect changes in the system requirements and implementation._

Last Updated: May 8, 2025
