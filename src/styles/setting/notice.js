import { StyleSheet } from 'react-native';
import colors from "../colors";

const styles = StyleSheet.create({
  container: {
    marginTop: 5,
    paddingVertical: 10,
    paddingHorizontal: 5,
    borderBottomWidth: 0.5,
    borderColor: colors.colorDisabled,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  textTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  marginTop_10: {
    marginTop: 10,
  },

  textTime: {
    marginLeft: 10,
    fontSize: 14,
  },

  fontWeight_bold: {
   fontWeight: 'bold',
  },

  unreadBadge: {
    alignSelf: 'center',
    paddingRight: 20,
  },
});

export default styles;
