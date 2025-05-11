# SCAD System Styles

This directory contains the styling system for the SCAD application, implementing a futuristic, modern, semi-glassy design language.

## Directory Structure

```
styles/
├── GlobalStyles.js        # Global application styles
├── ThemeProvider.js       # Theme provider wrapper
├── theme.js               # Theme configuration and design tokens
├── components/            # Component-specific styles
│   ├── common/            # Reusable style components
│   │   ├── animations.js  # Animation keyframes
│   │   ├── buttons.js     # Button components
│   │   ├── cards.js       # Card components
│   │   ├── forms.js       # Form components
│   │   ├── glassmorphism.js # Glass effect mixins
│   │   ├── modals.js      # Modal components
│   │   └── index.js       # Exports all common components
│   ├── AuthFooter.js      # Auth footer specific styles
│   ├── Button.js          # Legacy button styles
│   ├── Card.js            # Legacy card styles
│   ├── CompaniesList.js   # Companies list specific styles
│   ├── CompanyCard.js     # Company card specific styles
│   ├── Form.js            # Legacy form styles
│   ├── InternshipListing.js # Internship listing specific styles
│   ├── JobPostManagement.js # Job post management specific styles
│   ├── Layout.js          # Layout components
│   ├── Modal.js           # Legacy modal styles
│   ├── ModernCard.js      # Modern card styles
│   ├── Notification.js    # Notification styles
│   ├── ReportsList.js     # Reports list specific styles
│   ├── StatusBadge.js     # Status badge styles
│   ├── Tag.js             # Tag component styles
│   └── index.js           # Exports all style components
└── index.js               # Main exports
```

## Usage Guidelines

### New Components

When creating new components, use the common style components:

```jsx
import { 
  Button, 
  Card, 
  Input, 
  glassDeep, 
  floatAnimation 
} from '../styles/components';

const MyComponent = () => (
  <Card>
    <h2>My Component</h2>
    <Input placeholder="Enter text" />
    <Button>Submit</Button>
  </Card>
);
```

### Existing Components

Existing components can continue using legacy styles which have been preserved with compatibility aliases:

```jsx
import { 
  CardLegacy, 
  FormInputLegacy 
} from '../styles/components';
```

## Design Tokens

All design tokens are defined in `theme.js` and should be accessed via the theme context:

```jsx
import styled from 'styled-components';

const CustomElement = styled.div`
  color: ${({ theme }) => theme.colors.primary};
  padding: ${({ theme }) => theme.spacing.md};
  box-shadow: ${({ theme }) => theme.shadows.md};
`;
```

## Glassmorphism

For the glassy UI effect, import the glass mixins:

```jsx
import styled from 'styled-components';
import { glassDeep, glassHover } from '../styles/components';

const GlassCard = styled.div`
  ${glassDeep}
  ${glassHover}
  padding: 1.5rem;
  border-radius: 16px;
`;
```

## Responsive Design

All components are designed to be responsive, using theme breakpoints:

```jsx
import styled from 'styled-components';

const ResponsiveGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  
  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr 1fr;
  }
  
  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: 1fr 1fr 1fr;
  }
`;
```

## Migration Strategy

The styling system is in the process of migration from component-specific styles to a more consistent, reusable approach using the `components/common` directory. This allows for:

1. Reducing redundancy
2. Improving consistency
3. Simplifying maintenance
4. Making the codebase more scalable

Legacy components are preserved with compatibility aliases to ensure a smooth transition.
