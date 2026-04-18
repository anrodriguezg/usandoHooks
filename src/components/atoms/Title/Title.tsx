import React from 'react';
import { Text } from 'react-native';
import { styleTitle } from "./Title.styles";

type Props = {
  txt: string;
};

export default function TitleAtom({ txt }: Props) {
  return <Text style={styleTitle.title}>{txt}</Text>;
}
