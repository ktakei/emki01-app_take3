import * as React from 'react';
import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import database from '@react-native-firebase/database';
import { colors } from '../styles';

import tabNavigationData from './tabNavigationData';
import { updateUnreadMessage } from '../store/actions/messageCountAction';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  const user = useSelector((state) => state.authReducer.user);
  const unreadCount = useSelector((state) => state.messageCount.unread);
  const dispatch = useDispatch();

  useEffect(() => {
    let onValueChange = null;
    if (user) {
      onValueChange = database()
        .ref(`users/${user.id}`)
        .orderByChild('lastMessageAt')
        .limitToFirst(1000)
        .on('value', snapshot => {
          let countUnread = 0;
          snapshot.forEach(item => {
            if (item.val()?.unread) {
              countUnread += 1;
            }
          });
          dispatch(updateUnreadMessage(countUnread));
        });
    }

    return () => {
      if (user && onValueChange) {
        database()
          .ref(`users/${user.id}`)
          .off('value', onValueChange);
      }
    };
  }, [user]);

  return (
    <Tab.Navigator tabBarOptions={{style: {minHeight: 55, marginBottom: 2 }}}>
      {tabNavigationData.map((item, idx) => (
        <Tab.Screen
          key={`tab_item${idx+1}`}
          name={item.name}
          component={item.component}
          options={{
            tabBarBadge: unreadCount > 0 && item.name === "ChatTab" ? unreadCount : null,
            tabBarIcon: ({ focused }) => (
              <Icon name={item.icon} size={30} color={focused ? colors.darkYellow : colors.gray} />
            ),
            tabBarLabel: ({ focused }) => (
              <Text
                style={{ fontSize: 12, color: focused ? colors.darkYellow : colors.gray }}
              >
                {item.title}
              </Text>
            ),
          }}
        />
      ))}
    </Tab.Navigator>
  );
};
