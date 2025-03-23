import { useState } from "react";
import { Alert, Text, View } from "react-native";
import { loginUserNameApi } from "../../services/apiService";
import { Input } from "../../components/Input/Input";
import { styles } from "./styles";
import { Button } from "../../components/Button/Button";

export default function LoginScreen({ navigation }: any) {
  const [username, setUsername] = useState('');

  const handleUsernameSubmit = async () => {
    if (!username.trim()) {
      Alert.alert("Erro", "O campo de username não pode estar vazio.");
      return;
    }

    try {
      const response = await loginUserNameApi(username);

      if (response.status === 201) {
        navigation.navigate("Password", { username });
      } else {
        Alert.alert("Login failed", "Invalid username");
      }
    } catch (error: any) {
      Alert.alert("Error", error.message);
    }
  };


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Entre com seu username</Text>
      <Input
        icon="user"
        placeholder="Username"
        value={username}
        onChangeText={(text: string) => setUsername(text)}
        autoCapitalize="none"
      />
      <Button title="Confirmar" onPress={handleUsernameSubmit} color="white" />
    </View>
  );
}
