import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import i18n from '../../translations';
import colors from '../../styles/colors';
import Map from '../../screens/map/Map';

const Stack = createStackNavigator();

function MapStackScreen() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        options={{
          ...colors.headerOptions,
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
