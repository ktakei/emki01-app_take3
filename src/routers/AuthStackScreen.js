import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import SignInScreen from '../screens/sign-in/SignInScreen';
import ResetPassword from '../screens/sign-in/ResetPassword';
import ResetPasswordSuccess from '../screens/sign-in/ResetPasswordSuccess';
import i18n from '../translations';
import colors from '../styles/colors';

const AuthStack = createStackNavigator();

const AuthStackScreen = () => (
  <AuthStack.Navigator>
    <AuthStack.Screen
      options={{headerShown: false}}
      name="SignInScreen"
      component={SignInScreen}
    />
    <AuthStack.Screen
      options={{
        ...colors.headerOptions,
        title: i18n.t('resetPasswords.forgotPassword'),
        headerBackTitleVisible: false,
      }}
      name="ResetPassword"
      component={ResetPassword}
    />
    <AuthStack.Screen
      options={{
        ...colors.headerOptions,
        title: i18n.t('resetPasswords.forgotPassword'),
        headerBackTitleVisible: false,
      }}
      name="ResetPasswordSuccess"
      component={ResetPasswordSuccess}
    />
  </AuthStack.Navigator>
);

export default AuthStackScreen;
