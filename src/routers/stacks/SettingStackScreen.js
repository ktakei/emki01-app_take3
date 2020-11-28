import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import i18n from '../../translations';
import Setting from '../../screens/setting/Setting';
import { headerOptions } from '../../styles/common';

const Stack = createStackNavigator();

function SettingStackScreen() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        options={{
          ...headerOptions,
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
