import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import SignInScreen from '../screens/sign-in/SignInScreen';
import ResetPassword from '../screens/sign-in/ResetPassword';
import ResetPasswordSuccess from '../screens/sign-in/ResetPasswordSuccess';
import RegisterUser from '../screens/sign-in/RegisterUser';
import RegisterItem from '../screens/sign-in/RegisterItem';
import RegisterActivityField from '../screens/sign-in/RegisterActivityField';
import RegisterInformationFinished from '../screens/sign-in/RegisterInformationFinished';
import RegisterUserInformation from '../screens/sign-in/RegisterUserInformation';
import CertificateUpload from '../screens/sign-in/CertificateUpload';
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
    <AuthStack.Screen
      options={{
        ...colors.headerOptions,
        title: i18n.t('registerSeller.newUserRegistration'),
        headerBackTitleVisible: false,
      }}
      name="RegisterUser"
      component={RegisterUser}
    />
    <AuthStack.Screen
      options={{
        ...colors.headerOptions,
        title: i18n.t('registerSeller.newUserRegistration'),
        headerBackTitleVisible: false,
      }}
      name="RegisterItem"
      component={RegisterItem}
    />
    <AuthStack.Screen
      options={{
        ...colors.headerOptions,
        title: i18n.t('registerSeller.newUserRegistration'),
        headerBackTitleVisible: false,
      }}
      name="RegisterActivityField"
      component={RegisterActivityField}
    />
    <AuthStack.Screen
      options={{
        ...colors.headerOptions,
        title: i18n.t('registerSeller.newUserRegistration'),
        headerBackTitleVisible: false,
      }}
      name="RegisterInformationFinished"
      component={RegisterInformationFinished}
    />
    <AuthStack.Screen
      options={{
        ...colors.headerOptions,
        title: i18n.t('registerSeller.newUserRegistration'),
        headerBackTitleVisible: false,
      }}
      name="RegisterUserInformation"
      component={RegisterUserInformation}
    />
    <AuthStack.Screen
      options={{
        ...colors.headerOptions,
        title: i18n.t('registerSeller.newUserRegistration'),
        headerBackTitleVisible: false,
      }}
      name="CertificateUpload"
      component={CertificateUpload}
    />
  </AuthStack.Navigator>
);

export default AuthStackScreen;
