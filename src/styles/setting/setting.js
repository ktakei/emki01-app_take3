import { StyleSheet } from 'react-native';
import colors from "../colors";

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    flex: 1,
    backgroundColor: colors.white,
  },
  copyRightContainer: {
    paddingVertical: 10,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  copyRightText: {
    fontSize: 13,
    color: colors.gray,
  },
});

export default styles;
