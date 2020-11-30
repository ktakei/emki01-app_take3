import HomeStackScreen from './stacks/HomeStackScreen';
import i18n from '../translations';
import MapStackScreen from './stacks/MapStackScreen';
import ChatStackScreen from './stacks/ChatStackScreen';
import SettingStackScreen from './stacks/SettingStackScreen';

const tabNavigationData = [
  {
    name: i18n.t('tab.home'),
    component: HomeStackScreen,
    icon: 'home-variant-outline',
  },
  {
    name: i18n.t('tab.map'),
    component: MapStackScreen,
    icon: 'map-marker-radius-outline',
  },
  {
    name: i18n.t('tab.chat'),
    component: ChatStackScreen,
    icon: 'message-outline',
  },
  {
    name: i18n.t('tab.setting'),
    component: SettingStackScreen,
    icon: 'cog-outline',
  },
];

export default tabNavigationData;
