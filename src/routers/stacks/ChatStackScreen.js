import React, { useLayoutEffect } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import i18n from '../../translations';
import Chat from '../../screens/chat/Chat';
import { headerOptions } from '../../styles/common';
import ChatMessage from '../../screens/chat/ChatMessage';

const Stack = createStackNavigator();

const tabHiddenRoutes = [
  "ChatMessage"
];

function ChatStackScreen({ route, navigation }) {
  useLayoutEffect(() => {
    const tabBarVisible = !tabHiddenRoutes.includes(getFocusedRouteNameFromRoute(route));
    navigation.setOptions({tabBarVisible});
  }, [route]);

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
      <Stack.Screen
        options={{
          ...headerOptions,
          headerBackTitleVisible: false,
        }}
        name="ChatMessage"
        component={ChatMessage}
      />
    </Stack.Navigator>
  );
}

export default ChatStackScreen;
