import { StyleSheet } from 'react-native';
import colors from "../colors";

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    flex: 1,
    backgroundColor: colors.lightYellow,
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
    borderBottomColor: colors.borderColorBottom,
    paddingLeft: 20,
    paddingBottom: 20,
    backgroundColor: colors.white,
  },
  userInfo: {
    paddingLeft: 20,
    alignSelf: 'center',
  },
  star: {
    alignSelf: 'center',
    paddingLeft: 5,
    fontSize: 16,
    color: colors.labelColorGrey,
  },
});

export default styles;
