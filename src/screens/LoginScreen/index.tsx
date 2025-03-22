import { useState } from "react";
import { Container, Title } from "./styles";
import Button from "../../components/Button/Button";
import Input from "../../components/Input/Input";
import { Alert } from "react-native";
import { loginUserNameApi } from "../../services/apiService";

export default function LoginScreen({ navigation }: any) {
  const [username, setUsername] = useState('');

  const handleUsernameSubmit = async () => {
    try {
      const response = await loginUserNameApi(username);
  
      if (response.status === 201) {
        navigation.navigate('Password', { username });
      } else {
        Alert.alert('Login failed', 'Invalid username');
      }
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <Container>
      <Title>Entre com seu username</Title>
      <Input
        iconName="user"
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />
      <Button title="Confirmar" onPress={handleUsernameSubmit} />
    </Container>
  );
}
