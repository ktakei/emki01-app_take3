import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import SignInScreen from '../../screens/non-auth/SignInScreen';
import ResetPassword from '../../screens/non-auth/ResetPassword';
import ResetPasswordSuccess from '../../screens/non-auth/ResetPasswordSuccess';
import RegisterUser from '../../screens/non-auth/RegisterUser';
import RegisterItem from '../../screens/non-auth/RegisterItem';
import RegisterActivityField from '../../screens/non-auth/RegisterActivityField';
import RegisterInformationFinished from '../../screens/non-auth/RegisterInformationFinished';
import RegisterUserInformation from '../../screens/non-auth/RegisterUserInformation';
import CertificateUpload from '../../screens/non-auth/CertificateUpload';
import i18n from '../../translations';
import colors from '../../styles/colors';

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
        title: i18n.t('registerUser.newUserRegistration'),
        headerBackTitleVisible: false,
      }}
      name="RegisterUser"
      component={RegisterUser}
    />
    <AuthStack.Screen
      options={{
        ...colors.headerOptions,
        title: i18n.t('registerUser.newUserRegistration'),
        headerBackTitleVisible: false,
      }}
      name="RegisterItem"
      component={RegisterItem}
    />
    <AuthStack.Screen
      options={{
        ...colors.headerOptions,
        title: i18n.t('registerUser.newUserRegistration'),
        headerBackTitleVisible: false,
      }}
      name="RegisterActivityField"
      component={RegisterActivityField}
    />
    <AuthStack.Screen
      options={{
        ...colors.headerOptions,
        title: i18n.t('registerUser.newUserRegistration'),
        headerBackTitleVisible: false,
      }}
      name="RegisterInformationFinished"
      component={RegisterInformationFinished}
    />
    <AuthStack.Screen
      options={{
        ...colors.headerOptions,
        title: i18n.t('registerUser.newUserRegistration'),
        headerBackTitleVisible: false,
      }}
      name="RegisterUserInformation"
      component={RegisterUserInformation}
    />
    <AuthStack.Screen
      options={{
        ...colors.headerOptions,
        title: i18n.t('registerUser.newUserRegistration'),
        headerBackTitleVisible: false,
      }}
      name="CertificateUpload"
      component={CertificateUpload}
    />
  </AuthStack.Navigator>
);

export default AuthStackScreen;
