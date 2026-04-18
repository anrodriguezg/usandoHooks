import React from 'react';
import { View } from 'react-native';
import { Buttom } from '../../atoms';

type Props = {
  listaBotones: string[];
  handleOnPress: (value: string) => void;
};


export default function GrupoBtn({ listaBotones, handleOnPress }: Props) {
  return (
    <View style={{ flexDirection: 'row' }}>
      {listaBotones.map((btn) => (
        <Buttom key={btn} label={btn} onPress={() => handleOnPress(btn)} />
      ))}
    </View>
  );
}