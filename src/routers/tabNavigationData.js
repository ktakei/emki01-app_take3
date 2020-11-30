import HomeStackScreen from './stacks/HomeStackScreen';
import i18n from '../translations';
import MapStackScreen from './stacks/MapStackScreen';
import ChatStackScreen from './stacks/ChatStackScreen';
import SettingStackScreen from './stacks/SettingStackScreen';

const tabNavigationData = [
  {
    name: i18n.t('tab.home'),
    component: HomeStackScreen,
    icon: 'home',
  },
  {
    name: i18n.t('tab.map'),
    component: MapStackScreen,
    icon: 'map-marker-alt',
  },
  {
    name: i18n.t('tab.chat'),
    component: ChatStackScreen,
    icon: 'comment-alt',
  },
  {
    name: i18n.t('tab.setting'),
    component: SettingStackScreen,
    icon: 'cog',
  },
];

export default tabNavigationData;
