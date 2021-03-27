import { StyleSheet } from 'react-native';
import colors from './colors';

const mainNavigatorStyle = StyleSheet.create({
  avatar: {
    borderRadius: 80,
    height: 80,
    marginBottom: 8,
    width: 80,
  },
  borderAvatar: {
    borderWidth: 1,
    borderColor: colors.aquamarineBlue,
    borderRadius: 80,
    marginBottom: 8,
    height: 82,
    width: 82,
  },
  blockAvatar: {
    alignItems: 'center',
    marginBottom: 24,
  },
  blockIconMenu: {
    marginRight: 12,
  },
  blockItemMenu: {
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderColor: colors.aquamarineBlue,
    flexDirection: 'row',
    marginBottom: 16,
    paddingBottom: 8,
  },
  blockMenu: {
    flex: 1,
    padding: 12,
  },
  iconMenu: {
    marginRight: 20,
  },

  container: {
    flex: 1,
  },
  tabBar: {
    backgroundColor: colors.aquamarineBlue,
    height: 55,
  },
  topSafeArea: {
    backgroundColor: colors.yellowColor,
    flex: 0,
  },
  bottomSafeArea: {
    backgroundColor: colors.yellowColor,
    flex: 1,
  },
  versionStyle: {
    alignItems: 'center',
    marginBottom: 10,
  },
});

export default mainNavigatorStyle;
