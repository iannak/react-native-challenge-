import styled from 'styled-components/native';

export const StyledButton = styled.TouchableOpacity<{ color?: string }>`
  width: 100%;
  padding: 12px;
  background-color: ${({ color }) => color || '#28a745'};
  border-radius: 8px;
  align-items: center;
`;

export const ButtonText = styled.Text`
  color: white;
  font-size: 16px;
  font-weight: bold;
`;
