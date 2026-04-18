import React from 'react';
import { Pressable, Text } from 'react-native';
import { stylesButtomStyle } from "./Buttom.styles";

type Props = {
  label: string;
  onPress: () => void;
};

export default function Buttom({ label, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={stylesButtomStyle.button}>
      <Text style={stylesButtomStyle.buttomText}>
        {label}
      </Text>
    </Pressable>
  );
}