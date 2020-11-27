import GridsScreen from '../grids/GridsViewContainer';
import PagesScreen from '../pages/PagesViewContainer';
import ComponentsScreen from '../components/ComponentsViewContainer';
import HomeStackScreen from '../../routers/HomeStackScreen';
import i18n from '../../translations';

const tabNavigationData = [
  {
    name: i18n.t('tab.home'),
    component: HomeStackScreen,
    icon: 'home-variant-outline',
  },
  {
    name: i18n.t('tab.map'),
    component: GridsScreen,
    icon: 'map-marker-radius-outline',
  },
  {
    name: i18n.t('tab.chat'),
    component: PagesScreen,
    icon: 'message-outline',
  },
  {
    name: i18n.t('tab.setting'),
    component: ComponentsScreen,
    icon: 'cog-outline',
  },
];

export default tabNavigationData;
