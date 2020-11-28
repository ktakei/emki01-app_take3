import { StyleSheet, StatusBar, Platform } from 'react-native';
import colors from './colors';

const headerOptions = {
  headerTintColor: '#000',
  headerTitleAlign: 'center',
  headerTitleStyle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  headerStyle: {
    backgroundColor: '#eacf64',
  },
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
