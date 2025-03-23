import React from "react";
import { Text, View, TouchableOpacity } from "react-native";
import { styles } from "./styles";

type ButtonProps = {
  title: string;
  color?: string;
  onPress: () => void;
};

export function Button({ title, color, onPress }: ButtonProps) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.styledButton}>
      <Text style={[styles.title, color ? { color } : {}]}>{title}</Text>
    </TouchableOpacity>
  );
}
