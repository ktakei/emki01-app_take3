import { StyleSheet } from 'react-native';
import styled from 'styled-components/native';
import colors from "../colors";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightYellow,
  },

  col_1: {
    flex: 1,
    paddingVertical: 2,
  },

  paddingHorizontal_10: {
    paddingHorizontal: 10,
    backgroundColor: colors.lightYellow,
  },

  paddingVertical_15: {
    paddingVertical: 15,
    backgroundColor: colors.borderColorBottom,
  },

  wrapperButton: {
    backgroundColor: colors.lightYellow,
    justifyContent: 'center',
    display: 'flex',
    flexDirection: 'row',
    paddingBottom: 20,
  },

  iconRequire: {
    color: colors.red
  },

  checkboxContainer: {
    backgroundColor: colors.white,
    padding: 10,
    paddingTop: 0,
  },

  wrapperItemInformation: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
    flex: 1
  },

  iconStyle: {
    top: 5,
    right: 5,
  },

  wrapperCheckbox: {
    marginTop: 10,
  },

  labelGender: {
    fontSize: 12,
    marginLeft: -5,
    marginRight: 20,
  },

  other_row: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center'
  },

  marginTop_20: {
    marginTop: 20,
  },

  alignItems_center: {
    alignItems: 'center',
  },

  viewRegistration: {
    flexDirection: 'row',
    marginTop: 5,
    marginBottom: 10,
    justifyContent: 'space-between',
  },

  textRegistration: {
    fontSize: 16,
    color: colors.black,
  },

  textRequiredItem: {
    fontSize: 13,
    color: colors.red,
  },

  viewItem: {
    flexDirection: 'row',
    height: 'auto',
    backgroundColor: colors.white,
    justifyContent: 'space-between',
    borderBottomWidth: 0.5,
    borderColor: colors.borderColorBottom,
  },

  col_2_start: {
    flex: 2,
    justifyContent: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
  },

  col_2_center: {
    flex: 2,
    justifyContent: 'center',
  },

  textTitle: {
    paddingLeft: 10,
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.darkGrey,
  },

  iconStart: {
    fontWeight: 'bold',
    fontSize: 14,
    color: colors.red,
  },

  viewInput: {
    flex: 3,
    paddingBottom: 5,
    marginTop: -5,
  },

  viewSelectPicker: {
    flex: 3,
    paddingHorizontal: 10,
    borderWidth: 0,
  },

  stylesInput: {
    borderColor: colors.white,
    color: colors.textInputColor,
    height: 40,
    fontSize: 12,
  },

  paddingVertical_10: {
    paddingVertical: 10,
  },

  paddingBottom_0: {
    paddingBottom: 0,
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

  viewDate: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingVertical: 5,
  },

  colorDropdownText: {
    fontSize: 12,
    color: colors.textInputColor,
    right: 0,
    marginTop: 2,
  },

  colorDateText: {
    fontSize: 12,
    color: colors.textInputColor,
    right: 10,
    marginTop: 2,
  },

  col_3_center: {
    flex: 3,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },

  textEmail: {
    color: colors.placeholderDate,
    fontSize: 12,
    paddingRight: 10,
  },

  paddingVertical_5: {
    paddingVertical: 5,
  },

  paddingVertical_9: {
    paddingVertical: 9,
  },

  styleRadio: {
    height: 40,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    marginRight: -10,
  },

  justifyContent_center: {
    justifyContent: 'center'
  },

  row: {
    flexDirection: 'row',
  },

  marginBottom_15: {
    marginBottom: 15,
  },

  marginBottom_5: {
    marginBottom: 5,
  },

  marginLeft_10: {
    marginLeft: 10,
  },

  col_1_row: {
    flex: 1,
    flexDirection: 'row',
  },

  height_150: {
    height: 150,
  },

  viewInputProduct: {
    paddingHorizontal: 10
  },

  buttonRemove: {
    right: 10,
    marginLeft: 5,
  },

  marginRight_10: {
    marginRight: 10,
  },
});

export const InputTextElement = styled.TextInput({
  borderRadius: 4,
  padding: 0,
  fontSize: (props) => props.fontSize || 16,
  backgroundColor: (props) => props.backgroundColor || colors.white,
  borderColor: (props) => props.borderColor || colors.colorDisabled,
  borderWidth: 1,
  position: 'relative',
  paddingLeft: (props) => props.paddingLeft || 6,
  marginTop: (props) => props.marginTop || 10,
  height: 32,
  width: (props) => props.width || '100%',
  color: colors.black
});

export default (styles);
