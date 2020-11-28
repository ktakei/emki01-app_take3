import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import i18n from '../../translations';
import Map from '../../screens/map/Map';
import { headerOptions } from '../../styles/common';

const Stack = createStackNavigator();

function MapStackScreen() {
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
    </Stack.Navigator>
  );
}

export default MapStackScreen;
