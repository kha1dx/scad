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
  FormRadio
} from './Form';
import { 
  CompanyCard,
  CompanyHeader,
  CompanyLogo,
  CompanyLogoLarge,
  CompanyInfo,
  CompanyName,
  CompanyIndustry,
  CompanySize,
  CompanyBody,
  CompanyDescription,
  InterestTagsContainer,
  InterestTag,
  CompanyFooter,
  MatchPercentBadge
} from './CompanyCard';
import {
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalSection,
  SectionTitle,
  CloseButton,
  ModalFooter,
  ActionButtons
} from './Modal';
import {
  NotificationBar,
  NotificationIcon,
  NotificationContent,
  NotificationTitle,
  NotificationMessage,
  NotificationCloseButton
} from './Notification';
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
  SectionTitle as LayoutSectionTitle
} from './Layout';
import StatusBadge from './StatusBadge';
import Tag, { TagGroup } from './Tag';
import AuthFooter from './AuthFooter';
import { Badge, CountBadge } from './Badge';
import { ProgressBar, ProgressText } from './Progress';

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
  
  // Company Card
  CompanyCard,
  CompanyHeader,
  CompanyLogo,
  CompanyLogoLarge,
  CompanyInfo,
  CompanyName,
  CompanyIndustry,
  CompanySize,
  CompanyBody,
  CompanyDescription,
  InterestTagsContainer,
  InterestTag,
  CompanyFooter,
  MatchPercentBadge,
  
  // Modal
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalSection,
  SectionTitle,
  CloseButton,
  ModalFooter,
  ActionButtons,
  
  // Notification
  NotificationBar,
  NotificationIcon,
  NotificationContent,
  NotificationTitle,
  NotificationMessage,
  NotificationCloseButton,
  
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
  LayoutSectionTitle,
  
  // Status Badge
  StatusBadge,
  
  // Tag
  Tag,
  TagGroup,
  
  // Auth
  AuthFooter,
  
  // Progress
  ProgressBar,
  ProgressText,
  
  // Badge
  Badge,
  CountBadge
};
