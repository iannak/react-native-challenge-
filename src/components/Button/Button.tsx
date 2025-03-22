import React from 'react';
import { TouchableOpacityProps } from 'react-native';
import { ButtonText, StyledButton } from './styles';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  color?: string;
}

const Button: React.FC<ButtonProps> = ({ title, color, ...rest }) => (
  <StyledButton color={color} {...rest}>
    <ButtonText>{title}</ButtonText>
  </StyledButton>
);

export default Button;
