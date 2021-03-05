import { StyleSheet } from 'react-native';
import colors from "../colors";

const styles = StyleSheet.create({
  col_1: {
    flex: 1,
  },

  row: {
    flexDirection: 'row',
  },

  viewTitle: {
    justifyContent: 'center',
    backgroundColor: colors.lightYellow,
  },

  textTitle: {
    padding: 10,
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.darkGrey,
    left: 10,
  },

  fontSize_16: {
    fontSize: 16,
  },

  viewItem: {
    flexDirection: 'row',
    height: 'auto',
    backgroundColor: colors.white,
    justifyContent: 'space-between',
    borderBottomWidth: 0.5,
    borderColor: colors.borderColorBottom,
  },

  viewInput: {
    flex: 3,
    paddingHorizontal: 10,
    paddingBottom: 10,
  },

  viewButton: {
    flex: 1,
    paddingHorizontal: 10,
    paddingBottom: 10,
    justifyContent: 'center',
  },

  wrapperButton: {
    backgroundColor: colors.white,
    justifyContent: 'space-around',
    display: 'flex',
    flexDirection: 'row',
    paddingBottom: 20,
  },

  wrapperInputPrice: {
    width: '70%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  inputPrice: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },

  wrapperItemCheckBox: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    marginTop: 10,
    marginLeft: 10,
  },

  viewCheckBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  borderBottom: {
    borderBottomWidth: 1,
    borderColor: colors.colorDisabled,
  },

  marginRight_3: {
    marginRight: 3,
  },

  marginBottom_10: {
    marginBottom: 10,
  },

  marginLeft_15: {
    marginLeft: 15,
    right: 10,
  },

  width_100: {
    marginRight: 5,
    width: 100,
  },

  positionAbsolute: {
    position: 'absolute',
    right: 10,
    top: 26,
  },

  placeholderDate: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },

  placeholderDateText: {
    fontSize: 12,
    color: colors.placeholderDate,
  },

  colorDateText: {
    fontSize: 12,
    color: colors.textInputColor,
  },

  col_2_center: {
    flex: 2,
    justifyContent: 'center',
  },

  stylesInput: {
    borderColor: colors.white,
    color: colors.textInputColor,
    height: 40,
    fontSize: 12,
  },

  paddingBottom_0: {
    paddingBottom: 0,
  },

  paddingVertical_10: {
    paddingVertical: 10,
  },

  viewDate: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
});

export default styles;
