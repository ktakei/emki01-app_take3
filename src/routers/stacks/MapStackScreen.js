import React, { useLayoutEffect } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import i18n from '../../translations';
import Map from '../../screens/map/Map';
import { headerOptions } from '../../styles/common';
import DetailEvent from '../../screens/home/event/DetailEvent';

const Stack = createStackNavigator();

const tabHiddenRoutes = ["DetailEvent"];

function MapStackScreen({ route, navigation }) {
  useLayoutEffect(() => {
    const tabBarVisible = !tabHiddenRoutes.includes(getFocusedRouteNameFromRoute(route));
    navigation.setOptions({tabBarVisible});
  }, [route]);

  return (
    <Stack.Navigator>
      <Stack.Screen
        options={{
          ...headerOptions,
          title: i18n.t('tab.map'),
          headerBackTitleVisible: false,
        }}
        name="Map"
        component={Map}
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

export default MapStackScreen;
