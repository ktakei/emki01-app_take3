import React from 'react';
import HomeStackScreen from './stacks/HomeStackScreen';
import i18n from '../translations';
import MapStackScreen from './stacks/MapStackScreen';
import ChatStackScreen from './stacks/ChatStackScreen';
import SettingStackScreen from './stacks/SettingStackScreen';
import IconHome from '../../assets/images/icons/iconHome';
import IconHomeHighlight from '../../assets/images/icons/iconHomeHighLight';
import IconMap from '../../assets/images/icons/iconMap';
import IconMapHighLight from '../../assets/images/icons/iconMapHighLight';
import IconMessage from '../../assets/images/icons/iconMessage';
import IconMessageHighLight from '../../assets/images/icons/iconMessageHighLight';
import IconSetting from '../../assets/images/icons/iconSetting';
import IconSettingHighLight from '../../assets/images/icons/iconSettingHighLight';

const tabNavigationData = [
  {
    name: "HomeTab",
    title: i18n.t('tab.home'),
    component: HomeStackScreen,
    icon: <IconHome />,
    highLightIcon: <IconHomeHighlight />
  },
  {
    name: "MapTab",
    title: i18n.t('tab.map'),
    component: MapStackScreen,
    icon: <IconMap />,
    highLightIcon: <IconMapHighLight />
  },
  {
    name: "ChatTab",
    title: i18n.t('tab.chat'),
    component: ChatStackScreen,
    icon: <IconMessage />,
    highLightIcon: <IconMessageHighLight />
  },
  {
    name: "SettingTab",
    title: i18n.t('tab.setting'),
    component: SettingStackScreen,
    icon: <IconSetting />,
    highLightIcon: <IconSettingHighLight />
  },
];

export default tabNavigationData;
