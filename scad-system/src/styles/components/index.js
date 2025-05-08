/**
 * Export all styled components from a single file
 * This makes it easier to import components throughout the application
 * 
 * Usage:
 * import { Button, Card, FormInput } from '../styles/components';
 */

import Button from './Button';
import Card, { CardHeader, CardBody, CardFooter, CardTitle, CardSubtitle } from './Card';
import {
  FormGroup,
  FormLabel,
  FormInput,
  FormSelect,
  FormTextarea,
  FormError,
  FormHint,
  FormCheckboxGroup,
  FormCheckbox,
  FormRadioGroup,
  FormRadio,
  FormActions,
  FormDivider,
  FormFileInput,
  FormSection
} from './Form';
import {
  Container,
  PageContainer,
  ContentWrapper,
  MainContent,
  Sidebar,
  PageHeader,
  PageTitle,
  PageSubtitle,
  Grid,
  GridItem,
  Flex,
  Divider,
  Section,
  SectionTitle
} from './Layout';
import StatusBadge from './StatusBadge';
import Tag, { TagGroup } from './Tag';

export {
  // Button
  Button,
  
  // Card
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  CardTitle,
  CardSubtitle,
  
  // Form
  FormGroup,
  FormLabel,
  FormInput,
  FormSelect,
  FormTextarea,
  FormError,
  FormHint,
  FormCheckboxGroup,
  FormCheckbox,
  FormRadioGroup,
  FormRadio,
  FormActions,
  FormDivider,
  FormFileInput,
  FormSection,
  
  // Layout
  Container,
  PageContainer,
  ContentWrapper,
  MainContent,
  Sidebar,
  PageHeader,
  PageTitle,
  PageSubtitle,
  Grid,
  GridItem,
  Flex,
  Divider,
  Section,
  SectionTitle,
  
  // Status
  StatusBadge,
  
  // Tags
  Tag,
  TagGroup
};
