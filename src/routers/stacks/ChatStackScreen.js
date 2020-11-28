import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import i18n from '../../translations';
import Chat from '../../screens/chat/Chat';
import { headerOptions } from '../../styles/common';

const Stack = createStackNavigator();

function ChatStackScreen() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        options={{
          ...headerOptions,
          title: i18n.t('tab.chat'),
          headerBackTitleVisible: false,
        }}
        name="Chat"
        component={Chat}
      />
    </Stack.Navigator>
  );
}

export default ChatStackScreen;
