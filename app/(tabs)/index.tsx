// AppNavigator.tsx
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import MainScreen from '@/Screen/MainScreen';  // Asegúrate de que la ruta de tu pantalla sea correcta
import SecondScreen from '@/Screen/SecondScreen';  // Asegúrate de que la ruta de tu pantalla sea correcta

const Stack = createStackNavigator();

const AppNavigator: React.FC = () => {
  return (
    <Stack.Navigator initialRouteName="Main">
      <Stack.Screen name="Main" component={MainScreen} />
      <Stack.Screen name="Second" component={SecondScreen} />
    </Stack.Navigator>
  );
};

export default AppNavigator;
