import styled, { css } from 'styled-components';

/**
 * Button component with variants
 * Usage:
 * <Button>Default Button</Button>
 * <Button variant="primary">Primary Button</Button>
 * <Button variant="secondary">Secondary Button</Button>
 * <Button variant="accent">Accent Button</Button>
 * <Button variant="outline">Outline Button</Button>
 */
const Button = styled.button`
  padding: 0.7rem 1.2rem;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  ${props => {
    switch(props.variant) {
      case 'primary':
        return css`
          background-color: #4285F4;
          color: white;
          
          &:hover:not(:disabled) {
            background-color: #3367D6;
            transform: translateY(-2px);
          }
          
          &:active:not(:disabled) {
            transform: translateY(0);
          }
        `;
      case 'secondary':
        return css`
          background-color: #5F6368;
          color: white;
          
          &:hover:not(:disabled) {
            background-color: #494c50;
            transform: translateY(-2px);
          }
          
          &:active:not(:disabled) {
            transform: translateY(0);
          }
        `;
      case 'accent':
        return css`
          background-color: #0F9D58;
          color: white;
          
          &:hover:not(:disabled) {
            background-color: #0b8043;
            transform: translateY(-2px);
          }
          
          &:active:not(:disabled) {
            transform: translateY(0);
          }
        `;
      case 'warning':
        return css`
          background-color: #F4B400;
          color: #333;
          
          &:hover:not(:disabled) {
            background-color: #e0a800;
            transform: translateY(-2px);
          }
          
          &:active:not(:disabled) {
            transform: translateY(0);
          }
        `;
      case 'danger':
        return css`
          background-color: #DB4437;
          color: white;
          
          &:hover:not(:disabled) {
            background-color: #c53929;
            transform: translateY(-2px);
          }
          
          &:active:not(:disabled) {
            transform: translateY(0);
          }
        `;
      case 'outline':
        return css`
          background-color: transparent;
          color: #4285F4;
          border: 1px solid #4285F4;
          
          &:hover:not(:disabled) {
            background-color: rgba(66, 133, 244, 0.05);
            transform: translateY(-2px);
          }
          
          &:active:not(:disabled) {
            transform: translateY(0);
          }
        `;
      default:
        return css`
          background-color: #4285F4;
          color: white;
          
          &:hover:not(:disabled) {
            background-color: #3367D6;
            transform: translateY(-2px);
          }
          
          &:active:not(:disabled) {
            transform: translateY(0);
          }
        `;
    }
  }}
  
  ${props => props.fullWidth && css`
    width: 100%;
  `}
  
  ${props => props.size === 'small' && css`
    padding: 0.4rem 0.8rem;
    font-size: 0.8rem;
  `}
  
  ${props => props.size === 'large' && css`
    padding: 0.9rem 1.8rem;
    font-size: 1rem;
  `}
`;

export default Button;
