import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import i18n from '../../translations';
import colors from '../../styles/colors';
import HomePage from '../../screens/home/HomePage';

const Stack = createStackNavigator();

function HomeStackScreen() {
    return (
      <Stack.Navigator>
        <Stack.Screen
          options={{
        ...colors.headerOptions,
        title: i18n.t('tab.home'),
        headerBackTitleVisible: false,
      }}
          name="HomePage"
          component={HomePage}
        />
      </Stack.Navigator>
    );
}

export default HomeStackScreen;
