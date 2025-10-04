import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import SecondScreen from "@/Screen/SecondScreen";
import MainScreen from "@/Screen/MainScreen";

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