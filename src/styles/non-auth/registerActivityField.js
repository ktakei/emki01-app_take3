import { StyleSheet } from 'react-native';
import styled from 'styled-components/native';
import colors from "../colors";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightYellow,
  },
  paddingHorizontal_10: {
    paddingHorizontal: 10,
    backgroundColor: colors.lightYellow,
  },
  wrapperButton: {
    justifyContent: 'center',
    display: 'flex',
    flexDirection: 'row',
    backgroundColor: colors.lightYellow,
    paddingBottom: 20,
  },
  wrapperSteps: {
    marginTop: 20,
    marginBottom: 25
  },
  wrapperMessage: {
    backgroundColor: colors.lightYellow,
    paddingBottom: 20,
  },
  wrapperItemContainer: {
    display: 'flex',
    flex: 3,
  },
  iconStyle: {
    top: 15,
    right: 5,
  },
  headerContainer: {
    display: 'flex',
    flex: 0.8,
    paddingBottom: 10,
  },
  buttonAddAddress: {
    marginTop: 30,
    alignItems: 'center',
  },
  alignItems_center: {
    alignItems: 'center',
  },
  wrapperTitle: {
    display: 'flex',
    flexDirection: 'row',
    marginTop: 20,
    marginBottom: 5,
  },
  verticalLine:{
    height: "100%",
    width: 3,
    backgroundColor: colors.yellowColor,
    marginRight: 10,
  },
  wrapperItem: {
    display: 'flex',
    flexDirection: 'row',
    marginTop: 8,
    alignItems: 'center',
    flex: 1,
  },
  wrapperImg: {
    marginLeft: 5,
    marginRight: 8,
    backgroundColor: '#e7e7e7',
    width: 40,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  wrapperImgFooter: {
    marginLeft: 5,
    marginRight: 8,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.blue,
    borderRadius: 20
  },
  iconDelete: {
    padding: 2,
    paddingBottom:0,
    position: 'absolute',
    left: 80,
    top: 0,
    borderWidth: 2,
    borderColor: colors.colorDisabled,
    textAlign: 'center',
    borderRadius: 10,
    backgroundColor: colors.white
  },
  imageStyle: {
    width: 100,
    height: 80,
    position: 'relative',
    marginTop: 10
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
  row: {
    flexDirection: 'row',
  },
  justifyContent_Between: {
    justifyContent: 'space-between',
  },
  viewItem: {
    flexDirection: 'row',
    height: 'auto',
    backgroundColor: colors.white,
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderRightWidth: 1,
    borderLeftWidth: 1,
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
  stylesInput: {
    borderColor: colors.white,
    color: colors.textInputColor,
    height: 40,
    fontSize: 12,
  },
  viewSelectPicker: {
    flex: 3,
    paddingHorizontal: 10,
    borderWidth: 0,
    marginBottom: 4,
  },
  marginBottom_5: {
    marginBottom: 5,
  },
});

export const InputTextElement = styled.TextInput({
  borderRadius: 4,
  padding: 5,
  fontSize: 16,
  backgroundColor: colors.white,
  borderColor: props => props.borderColor || colors.colorDisabled,
  borderWidth: 1,
  position: 'relative',
  marginTop: 10,
  height: 32,
  marginLeft: props => props.marginLeft || 0,
});

export default styles;
