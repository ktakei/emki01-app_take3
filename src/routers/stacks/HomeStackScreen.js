import React, { useLayoutEffect } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import i18n from '../../translations';
import HomePage from '../../screens/home/HomePage';
import DetailEvent from '../../screens/home/event/DetailEvent';
import SearchEvent from '../../screens/home/event/SearchEvent';
import { headerOptions } from '../../styles/common';
import BookingEvents from '../../screens/home/BookingEvents';
import NoticeEvent from '../../screens/home/notice-event/NoticeEvent';
import NoticeEventDetail from '../../screens/home/notice-event/NoticeEventDetail';
import FavouriteEvents from '../../screens/home/event/FavouriteEvents';
import Notice from '../../screens/setting/notice/Notice';
import NoticeDetail from '../../screens/setting/notice/NoticeDetail';

const Stack = createStackNavigator();

const tabHiddenRoutes = [
  "DetailEvent",
  "SearchEvent",
  "BookingEvents",
  "Notice",
  "NoticeDetail",
  "NoticeEvent",
  "NoticeEventDetail",
  "FavouriteEvents",
];

function HomeStackScreen({ route, navigation }) {
  useLayoutEffect(() => {
    const tabBarVisible = !tabHiddenRoutes.includes(getFocusedRouteNameFromRoute(route));
    navigation.setOptions({tabBarVisible});
  }, [route]);

  return (
    <Stack.Navigator>
      <Stack.Screen
        options={{
          ...headerOptions,
          title: i18n.t('tab.home'),
          headerBackTitleVisible: false,
        }}
        name="HomePage"
        component={HomePage}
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
      <Stack.Screen
        options={{
          ...headerOptions,
          title: i18n.t('searchEvent.eventSearch'),
          headerBackTitleVisible: false,
        }}
        name="SearchEvent"
        component={SearchEvent}
      />
      <Stack.Screen
        options={{
          ...headerOptions,
          title: i18n.t("bookingEvents.title"),
          headerBackTitleVisible: false,
        }}
        name="BookingEvents"
        component={BookingEvents}
      />
      <Stack.Screen
        options={{
          ...headerOptions,
          title: i18n.t('setting.notice'),
          headerBackTitleVisible: false,
        }}
        name="Notice"
        component={Notice}
      />
      <Stack.Screen
        options={{
          ...headerOptions,
          title: i18n.t('setting.notice'),
          headerBackTitleVisible: false,
        }}
        name="NoticeDetail"
        component={NoticeDetail}
      />
      <Stack.Screen
        options={{
          ...headerOptions,
          title: i18n.t('setting.eventFavourite'),
          headerBackTitleVisible: false,
          tabBarVisible: false,
        }}
        name="FavouriteEvents"
        component={FavouriteEvents}
      />
      <Stack.Screen
        options={{
          ...headerOptions,
          title: i18n.t('home.information'),
          headerBackTitleVisible: false,
        }}
        name="NoticeEvent"
        component={NoticeEvent}
      />
      <Stack.Screen
        options={{
          ...headerOptions,
          title: `${i18n.t('home.information')  }event-detail`,
          headerBackTitleVisible: false,
        }}
        name="NoticeEventDetail"
        component={NoticeEventDetail}
      />
    </Stack.Navigator>
  );
}

export default HomeStackScreen;
