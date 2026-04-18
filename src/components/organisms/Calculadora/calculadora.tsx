// components/organisms/Calculator.js
import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import { GrupoBtn } from '../../modecules';
import { Title } from '../../atoms'
import { styleCalcualdora } from "./calculadora.styles";
 
export default function Calculadora() {
  const [operacion, setOperacion] = useState('');
  const [count, setCount] = useState('');
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [operador, setOperador] = useState('');

  const handleOnPress = (value: string) => {
    if (num1 == '') {
      setNum1(value);
      setOperacion(operacion+value);
    } else if (num2 == '') {
      setNum2(value);
      setOperacion(operacion+value);
    } else {
      setOperacion('');
      setCount('');
      setNum1('');
      setNum2('');
    }
    
  };

  const handleOnOperacion = (op: string) => {
    let resultado = 0;
    if (op == '=') {
        switch (operador) {
          case '+':
            resultado = parseInt(num1) + parseInt(num2);
            break;
          case '-':
            resultado = parseInt(num1) - parseInt(num2);
            break;
          case '*':
            resultado = parseInt(num1) * parseInt(num2);
            break;
          case '/':
            resultado = parseInt(num1) / parseInt(num2);
            break;
        }
      setCount(resultado.toString());
      setNum1('');
      setNum2('');
      setOperador('');
      setOperacion('');
    }  else {
      setOperacion(operacion+op);
      setOperador(op);
    }
  };

  useEffect(() => {
    console.log('OPERACIÓN: ' + operacion);
    console.log('TOTAL: ' + count);
  }, [count, operacion]);

  return (
    <View style={styleCalcualdora.contenedor}>
      <Title txt="CALCULADORA"></Title>
      <GrupoBtn listaBotones={['1', '2', '3', '4', '5']} handleOnPress={handleOnPress} />
      <GrupoBtn listaBotones={['6', '7', '8', '9', '0']} handleOnPress={handleOnPress} />
      <GrupoBtn listaBotones={['+', '-', '*', '/', '=']} handleOnPress={handleOnOperacion} />
      <Title txt={`OPERACIÓN: ${operacion}`}></Title>
      <Title txt={`TOTAL: ${count}`}></Title>
    </View>
  );
}