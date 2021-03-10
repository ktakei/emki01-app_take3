import { StyleSheet, StatusBar, Platform } from 'react-native';
import {TransitionPresets} from '@react-navigation/stack';
import colors from './colors';

const headerOptions = {
  headerTintColor: colors.white,
  headerTitleAlign: 'center',
  headerTitleStyle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.white,
  },
  headerStyle: {
    backgroundColor: colors.yellowColor,
    elevation: 0,
    shadowOpacity: 0,
    borderBottomWidth: 0,
  },
  ...TransitionPresets.SlideFromRightIOS,
};

export {
  headerOptions,
};

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.white,
    paddingTop: Platform.select({ ios: 0, android: StatusBar.currentHeight }),
  },
});
