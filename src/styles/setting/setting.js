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
  wrapperButton: {
    borderBottomWidth: 1,
    borderBottomColor: colors.grey,
    paddingLeft: 20,
    paddingBottom: 15,
  }
});

export default styles;
