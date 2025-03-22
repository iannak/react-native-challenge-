import React from 'react';
import { TextInputProps } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { StyledInput, StyledInputWrapper } from './styles';

interface InputProps extends TextInputProps {
  iconName?: string;
}

const Input: React.FC<InputProps> = ({ iconName, ...props }) => (
  <StyledInputWrapper>
    {iconName && <Icon name={iconName} size={20} color="#ccc" />}
    <StyledInput {...props} />
  </StyledInputWrapper>
);

export default Input;
