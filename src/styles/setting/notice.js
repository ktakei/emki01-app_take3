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

  fontSize_18: {
    fontSize: 18,
  },

  marginTop_10: {
    marginTop: 10,
  },

  marginTop_5: {
    marginTop: 5,
  },

  textTime: {
    marginLeft: 10,
    fontSize: 14,
  },

  fontWeight_bold: {
   fontWeight: 'bold',
  },

  unreadBadge: {
    flex: 1,
    alignSelf: 'center',
    paddingRight: 20,
  },

  col_5: {
    flex: 5,
  },
});

export default styles;
