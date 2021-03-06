import { StyleSheet } from 'react-native';
import colors from "../colors";

const styles = StyleSheet.create({
  container: {
    marginTop: 5,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderColor: colors.borderColorBottom,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  textTitle: {
    fontSize: 12,
    color: colors.labelColorGrey,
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
    fontSize: 12,
  },

  fontWeight_bold: {
   fontWeight: 'bold',
  },

  unreadBadge: {
    flex: 1,
    paddingTop: 15,
  },

  col_5: {
    flex: 5,
    paddingRight: 10,
  },

  content: {
    fontWeight: 'bold',
    fontSize: 16,
    paddingTop: 15,
  },
});

export default styles;
