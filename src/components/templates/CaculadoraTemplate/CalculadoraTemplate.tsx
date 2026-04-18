import React from 'react';
import { View } from 'react-native';
import { Calculadora } from '../../organisms';

import { calculadoraTemplateStyles } from './CalculadoraTemplate.styles';

export default function CalculadoraTemplate() {
  return (
    <View style={calculadoraTemplateStyles.safeArea}>
      <Calculadora />
    </View>
  );
}