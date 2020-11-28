import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import i18n from '../../translations';
import colors from '../../styles/colors';
import Setting from '../../screens/setting/Setting';

const Stack = createStackNavigator();

function SettingStackScreen() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        options={{
          ...colors.headerOptions,
          title: i18n.t('tab.setting'),
          headerBackTitleVisible: false,
        }}
        name="Setting"
        component={Setting}
      />
    </Stack.Navigator>
  );
}

export default SettingStackScreen;
