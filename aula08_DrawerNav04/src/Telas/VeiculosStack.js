import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Veiculos from './Veiculos';
import VeiculoDetalhe from './VeiculoDetalhe';

const Stack = createNativeStackNavigator();

export default function VeiculosStack() {
  return (
    <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#16213e' }, headerTintColor: '#fff' }}>
      <Stack.Screen name="List" component={Veiculos} options={{ title: 'Veículos', headerShown: false }} />
      <Stack.Screen name="Detalhe" component={VeiculoDetalhe} options={{ title: 'Detalhe do Veículo' }} />
    </Stack.Navigator>
  );
}
