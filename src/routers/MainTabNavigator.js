import * as React from 'react';
import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../styles';

import tabNavigationData from './tabNavigationData';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator tabBarOptions={{style: {minHeight: 55, marginBottom: 5 }}}>
      {tabNavigationData.map((item, idx) => (
        <Tab.Screen
          key={`tab_item${idx+1}`}
          name={item.name}
          component={item.component}
          options={{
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
