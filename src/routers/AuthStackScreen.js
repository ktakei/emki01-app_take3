import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import SignInScreen from '../screens/sign-in/SignInScreen';

const AuthStack = createStackNavigator();

const AuthStackScreen = () => (
  <AuthStack.Navigator>
    <AuthStack.Screen
      options={{headerShown: false}}
      name="SignInScreen"
      component={SignInScreen}
    />
  </AuthStack.Navigator>
);

export default AuthStackScreen;
