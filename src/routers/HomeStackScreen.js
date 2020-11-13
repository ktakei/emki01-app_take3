import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import i18n from '../translations';
import colors from '../styles/colors';
import HomePage from '../screens/HomePage';

const Stack = createStackNavigator();

function HomeStackScreen(props) {
    return (
      <Stack.Navigator>
        <Stack.Screen
          options={{
        ...colors.headerOptions,
        title: i18n.t('resetPasswords.forgotPassword'),
        headerBackTitleVisible: false,
      }}
          name="HomePage"
          component={HomePage}
        />
      </Stack.Navigator>
    );
}

export default HomeStackScreen;
