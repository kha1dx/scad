# SCAD System Rules & Guidelines

## Overview

This document outlines the rules, standards, and guidelines for the Student Career Advising Department (SCAD) system. All developers should consult this document before making changes to the project to ensure consistency and compliance with established requirements.

## Table of Contents

1. [User Roles & Permissions](#user-roles--permissions)
2. [Application Statuses & Workflows](#application-statuses--workflows)
3. [Component Guidelines](#component-guidelines)
4. [Data Management](#data-management)
5. [UI/UX Standards](#uiux-standards)
6. [Validation Rules](#validation-rules)
7. [Security Guidelines](#security-guidelines)
8. [Core Features](#core-features)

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

_This document should be reviewed and updated regularly to reflect changes in the system requirements and implementation._

Last Updated: May 8, 2025
