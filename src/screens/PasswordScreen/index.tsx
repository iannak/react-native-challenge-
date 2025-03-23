import { useState } from "react";
import { Alert, Text, View } from "react-native";
import { loginUserNameApi } from "../../services/apiService";
import { Input } from "../../components/Input/Input";
import { styles } from "./styles";
import { Button } from "../../components/Button/Button";

export default function PasswordScreen({ navigation }: any) {
  const [password, setPassword] = useState('');

  const handlePasswordSubmit = async () => {
    if (!password.trim()) {
      Alert.alert("Erro", "Digite uma senha");
      return;
    }

    try {
      const response = await loginUserNameApi(password);

      if (response.status === 201) {
        navigation.navigate('Balance', { password });
      } else {
        Alert.alert('Login failed', 'Invalid password');
      }
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Entre com seu username</Text>
      <Input
        icon="user"
        placeholder="Senha"
        value={password}
        onChangeText={(text: string) => setPassword(text)}
        autoCapitalize="none"
        secureTextEntry={true}
      />
      <Button title="Entrar" onPress={handlePasswordSubmit} color="white" />
    </View>
  );
}
