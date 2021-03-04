import HomeStackScreen from './stacks/HomeStackScreen';
import i18n from '../translations';
import MapStackScreen from './stacks/MapStackScreen';
import ChatStackScreen from './stacks/ChatStackScreen';
import SettingStackScreen from './stacks/SettingStackScreen';
import HomeIcon from '../../assets/images/tabbar/home.svg';
import MapIcon from '../../assets/images/tabbar/map.svg';
import MessageIcon from '../../assets/images/tabbar/message.svg';
import SettingIcon from '../../assets/images/tabbar/setting.svg';
import HomeHighlightIcon from '../../assets/images/tabbar/home-highlight.svg';
import MapHighlightIcon from '../../assets/images/tabbar/map-highlight.svg';
import MessageHighlightIcon from '../../assets/images/tabbar/message-highlight.svg';
import SettingHighlightIcon from '../../assets/images/tabbar/setting-highlight.svg';
import { Image } from "react-native";

const tabNavigationData = [
  {
    name: "HomeTab",
    title: i18n.t('tab.home'),
    component: HomeStackScreen,
    icon: Image.resolveAssetSource(HomeIcon).uri,
    highLightIcon: Image.resolveAssetSource(HomeHighlightIcon).uri,
  },
  {
    name: "MapTab",
    title: i18n.t('tab.map'),
    component: MapStackScreen,
    icon: Image.resolveAssetSource(MapIcon).uri,
    highLightIcon: Image.resolveAssetSource(MapHighlightIcon).uri,
  },
  {
    name: "ChatTab",
    title: i18n.t('tab.chat'),
    component: ChatStackScreen,
    icon: Image.resolveAssetSource(MessageIcon).uri,
    highLightIcon: Image.resolveAssetSource(MessageHighlightIcon).uri,
  },
  {
    name: "SettingTab",
    title: i18n.t('tab.setting'),
    component: SettingStackScreen,
    icon: Image.resolveAssetSource(SettingIcon).uri,
    highLightIcon: Image.resolveAssetSource(SettingHighlightIcon).uri,
  },
];

export default tabNavigationData;
