import * as React from 'react';
import { Platform, StatusBar } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import database, { firebase } from '@react-native-firebase/database';
import { SvgUri } from 'react-native-svg';
import { colors } from '../styles';

import tabNavigationData from './tabNavigationData';
import { updateUnreadMessage } from '../store/actions/messageCountAction';
import configs, { appEnv } from '../constants/configs';

const Tab = createBottomTabNavigator();

const databaseInstance = appEnv === 'prod' ? firebase.app().database(configs.FIREBASE_PROD_HOST) : database();

export default function BottomTabs() {
  const user = useSelector((state) => state.authReducer.user);
  const unreadCount = useSelector((state) => state.messageCount.unread);
  const dispatch = useDispatch();

  useEffect(() => {
    let onValueChange = null;
    if (user) {
      onValueChange = databaseInstance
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
        databaseInstance
          .ref(`users/${user.id}`)
          .off('value', onValueChange);
      }
    };
  }, [user]);

  return (
    <>
      <StatusBar
        barStyle="light-content"
        backgroundColor={colors.yellowColor}
      />
      <Tab.Navigator
        tabBarOptions={{
          style: { height: 60 },
          labelStyle: {
            fontSize: 12,
            marginBottom: Platform.OS === 'ios' ? 8 : 5,
          },
          activeTintColor: colors.yellow,
        }}
      >
        {tabNavigationData.map((item, idx) => (
          <Tab.Screen
            key={`tab_item${idx+1}`}
            name={item.name}
            component={item.component}
            options={{
              tabBarBadge: unreadCount > 0 && item.name === "ChatTab" ? unreadCount : null,
              tabBarIcon: ({ focused }) => (
                focused
                  ? (
                    <SvgUri
                      width="70%"
                      height="70%"
                      uri={item.highLightIcon}
                    />
              )
                  : (
                    <SvgUri
                      width="70%"
                      height="70%"
                      uri={item.icon}
                    />
              )
              ),
              tabBarLabel: item.title,
            }}
          />
        ))}
      </Tab.Navigator>
    </>
  );
};
