import { useState } from "react";
import { Container, Title } from "./styles";
import Button from "../../components/Button/Button";
import Input from "../../components/Input/Input";

export default function LoginScreen({ navigation }: any) {
    const [username, setUsername] = useState('');
  
    return (
      <Container>
        <Title>Entre com seu username</Title>
        <Input
          iconName="user"
          placeholder="Username" 
          value={username} 
          onChangeText={setUsername} 
        />
        <Button title="Confirmar" onPress={() => navigation.navigate('Password')}>
        </Button>
      </Container>
    );
  }