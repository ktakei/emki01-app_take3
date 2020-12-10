import React, { useLayoutEffect } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import i18n from '../../translations';
import Setting from '../../screens/setting/Setting';
import { headerOptions } from '../../styles/common';
import FavouriteEvents from '../../screens/setting/FavouriteEvents';
import TermsOfService from '../../screens/setting/TermsOfService';
import PrivacyPolicy from '../../screens/setting/PrivacyPolicy';
import Inquiries from '../../screens/setting/Inquiries';
import Notice from '../../screens/setting/Notice';
import NoticeDetail from '../../screens/setting/NoticeDetail';
import DetailEvent from '../../screens/home/event/DetailEvent';

const Stack = createStackNavigator();

const tabHiddenRoutes = ["FavouriteEvents", "TermsOfService", "PrivacyPolicy", "Inquiries", "Notice", "DetailEvent", 'NoticeDetail'];

function SettingStackScreen({navigation, route}) {
  useLayoutEffect(() => {
    const tabBarVisible = !tabHiddenRoutes.includes(getFocusedRouteNameFromRoute(route));
    navigation.setOptions({tabBarVisible});
  }, [route]);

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
          title: i18n.t('setting.termsOfService'),
          headerBackTitleVisible: false,
        }}
        name="TermsOfService"
        component={TermsOfService}
      />
      <Stack.Screen
        options={{
          ...headerOptions,
          title: i18n.t('setting.privacyPolicy'),
          headerBackTitleVisible: false,
        }}
        name="PrivacyPolicy"
        component={PrivacyPolicy}
      />
      <Stack.Screen
        options={{
          ...headerOptions,
          title: i18n.t('setting.inquiries'),
          headerBackTitleVisible: false,
        }}
        name="Inquiries"
        component={Inquiries}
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
          title: i18n.t('home.eventDetails'),
          headerBackTitleVisible: false,
        }}
        name="DetailEvent"
        component={DetailEvent}
      />
    </Stack.Navigator>
  );
}

export default SettingStackScreen;
