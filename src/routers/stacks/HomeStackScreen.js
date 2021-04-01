import React, { useLayoutEffect } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import i18n from '../../translations';
import HomePage from '../../screens/home/HomePage';
import DetailEvent from '../../screens/home/event/DetailEvent';
import SearchEvent from '../../screens/home/event/SearchEvent';
import { headerOptions } from '../../styles/common';
import BookingEvents from '../../screens/home/BookingEvents';
import ListRankingEvent from '../../screens/home/ListRankingEvent';
import NoticeEvent from '../../screens/home/notice-event/NoticeEvent';
import FavouriteEvents from '../../screens/home/event/FavouriteEvents';
import NoticeDetail from '../../screens/setting/notice/NoticeDetail';
import ChatMessage from '../../screens/chat/ChatMessage';
import RatingEvent from '../../screens/home/event/RatingEvent';
import DataSearchEvent from '../../screens/home/event/DataSearchEvent';
import RegisterSales from '../../screens/home/RegisterSales';
import ListCheckinCheckout from '../../screens/home/event/ListCheckinCheckout';
import CancelEvent from '../../screens/home/event/CancelEvent';
import ListSeenEvents from '../../screens/home/event/ListSeenEvents';

const Stack = createStackNavigator();

const tabHiddenRoutes = [
  "DetailEvent",
  "SearchEvent",
  "BookingEvents",
  "NoticeDetail",
  "NoticeEvent",
  "FavouriteEvents",
  "ChatMessage",
  "RatingEvent",
  "RegisterSales",
  "ListCheckinCheckout",
  "CancelEvent",
  "ListSeenEvents",
  "DataSearchEvent",
  "ListRankingEvent",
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
          title: i18n.t('setting.seenEvents'),
          headerBackTitleVisible: false,
          tabBarVisible: false,
        }}
        name="ListSeenEvents"
        component={ListSeenEvents}
      />
      <Stack.Screen
        options={{
          ...headerOptions,
          title: i18n.t('home.newArrival'),
          headerBackTitleVisible: false,
        }}
        name="NoticeEvent"
        component={NoticeEvent}
      />
      <Stack.Screen
        options={{
          ...headerOptions,
          headerBackTitleVisible: false,
        }}
        name="ChatMessage"
        component={ChatMessage}
      />
      <Stack.Screen
        options={{
          ...headerOptions,
          title: i18n.t('rateEvent.listOfComments'),
          headerBackTitleVisible: false,
        }}
        name="RatingEvent"
        component={RatingEvent}
      />
      <Stack.Screen
        options={{
          ...headerOptions,
          title: i18n.t('home.eventSearchResults'),
          headerBackTitleVisible: false,
        }}
        name="DataSearchEvent"
        component={DataSearchEvent}
      />
      <Stack.Screen
        options={{
          ...headerOptions,
          title: i18n.t('SalesRegistration'),
          headerBackTitleVisible: false,
        }}
        name="RegisterSales"
        component={RegisterSales}
      />
      <Stack.Screen
        options={{
          ...headerOptions,
          title: i18n.t('home.listCheckinCheckout'),
          headerBackTitleVisible: false,
        }}
        name="ListCheckinCheckout"
        component={ListCheckinCheckout}
      />
      <Stack.Screen
        options={{
          ...headerOptions,
          title: i18n.t('home.cancelEvent'),
          headerBackTitleVisible: false,
        }}
        name="CancelEvent"
        component={CancelEvent}
      />
      <Stack.Screen
        options={{
          ...headerOptions,
          title: i18n.t('home.popularEventRanking'),
          headerBackTitleVisible: false,
        }}
        name="ListRankingEvent"
        component={ListRankingEvent}
      />
    </Stack.Navigator>
  );
}

export default HomeStackScreen;
