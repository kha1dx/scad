# SCAD System

A React-based application for managing student internships, workshops, and company interactions.

## Project Structure

The project has been restructured for better organization and maintainability:

```
scad-system/
├── public/                  # Static files
├── src/
│   ├── assets/              # Static assets (images, fonts, etc.)
│   │   ├── ui/              # Reusable UI components
│   │   ├── layout/          # Layout components (Header, Footer, etc.)
│   │   ├── features/        # Feature-specific components
│   │   └── shared/          # Shared components across features
│   ├── contexts/            # React contexts
│   │   ├── notification/    # Notification context
│   │   └── auth/            # Authentication context
│   ├── hooks/               # Custom React hooks
│   ├── pages/               # Page components
│   ├── routes/              # Route definitions
│   ├── styles/              # Global styles and theme
│   ├── utils/               # Utility functions
│   ├── config/              # Configuration files
│   ├── data/                # Mock data (for development)
│   ├── App.jsx              # Main App component
│   └── index.jsx            # Entry point
└── package.json             # Dependencies and scripts
```

## Key Features

- User authentication with role-based access control
- Notification system for different user roles
- Dashboard for different user types
- Internship management
- Workshop management
- Application tracking
- Report submission and evaluation

## User Roles

- **Student**: Regular student users
- **ProStudent**: Students with additional features
- **Company**: Company representatives
- **SCAD Office**: Administrative users
- **Faculty**: Academic supervisors

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Start the development server: `npm start`
4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

- `npm start`: Runs the app in development mode
- `npm test`: Launches the test runner
- `npm run build`: Builds the app for production
- `npm run eject`: Ejects from Create React App

## Dependencies

- React 19
- React Router 7
- Styled Components
- Axios
- Formik & Yup
- React Bootstrap
- Chart.js
- Socket.io Client
- React Toastify
