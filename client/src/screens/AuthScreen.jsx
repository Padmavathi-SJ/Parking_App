import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Login from '../components/Auth/Login';
import Signup from '../components/Auth/Signup';

const Stack = createStackNavigator();

const AuthScreen = () => {
  return (
    <Stack.Navigator 
      initialRouteName="Login"
      screenOptions={{
        headerShown: false
      }}
    >
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Signup" component={Signup} />
    </Stack.Navigator>
  );
};

export default AuthScreen;