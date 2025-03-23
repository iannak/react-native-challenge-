import { TextInput, TextInputProps, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { styles } from "./styles";

type Props = {
  icon: keyof typeof Feather.glyphMap;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  autoCapitalize?: TextInputProps["autoCapitalize"];
};

export function Input({ icon, placeholder, value, onChangeText, autoCapitalize = "none" }: Props) {
  return (
    <View style={styles.group}>
      <View style={styles.icon}>
        <Feather name={icon} size={24} color="#ccc" />
      </View>

      <TextInput
        style={styles.control}
        placeholder={placeholder}
        value={value}
        onChangeText={(text) => onChangeText(text.toLowerCase())}
        autoCapitalize={autoCapitalize}
      />
    </View>
  );
}
