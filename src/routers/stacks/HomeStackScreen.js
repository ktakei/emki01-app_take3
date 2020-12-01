import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import i18n from '../../translations';
import HomePage from '../../screens/home/HomePage';
import DetailEvent from '../../screens/home/DetailEvent';
import { headerOptions } from '../../styles/common';

const Stack = createStackNavigator();

function HomeStackScreen({ route, navigation }) {
  navigation.setOptions({
    tabBarVisible:
      !route.state ||
      (route.state &&
        route.state.routes[route.state.index].name !== 'DetailEvent'),
  });

  return (
    <Stack.Navigator>
      <Stack.Screen
        options={{
          ...headerOptions,
          title: i18n.t('tab.home'),
          headerBackTitleVisible: false,
        }}
        name="HomePage"
        component={HomePage}
      />
      <Stack.Screen
        options={{
          ...headerOptions,
          title: i18n.t('home.eventDetails'),
          headerBackTitleVisible: false,
        }}
        name="DetailEvent"
        component={DetailEvent}
      />
    </Stack.Navigator>
  );
}

export default HomeStackScreen;
