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
    backgroundColor: colors.lightYellow,
    justifyContent: 'center',
    display: 'flex',
    flexDirection: 'row',
    paddingBottom: 20,
  },

  alignItems_center: {
    alignItems: 'center',
  },

  iconRequire: {
    color: colors.red,
    fontWeight: 'bold',
  },

  checkboxContainer: {
    flexDirection: "row",
    marginTop: 25,
  },

  wrapperSteps: {
    marginTop: 20,
  },

  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  modalView: {
    height: '70%',
    margin: 20,
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },

  openButton: {
    backgroundColor: "#2196F3",
    borderRadius: 5,
    padding: 10,
    marginTop: 10,
    elevation: 2,
  },

  textStyle: {
    color: colors.white,
    fontWeight: "bold",
    textAlign: "right"
  },

  modalTextContainer: {
    marginBottom: 30,
    marginTop: 10,
  },

  modalText: {
    textAlign: "left",
    fontSize: 13,
    lineHeight: 15,
  },

  titleView: {
    borderLeftWidth: 4,
    borderLeftColor: colors.yellowColor,
    paddingVertical: 5,
    paddingLeft: 10,
  },

  alignSelf_start: {
    alignSelf: 'flex-start',
  },

  textTermsOfService: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 10
  },

  height_40: {
    height: '40%',
  },

  marginRight_5: {
    marginRight: 5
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

  fontSize_10: {
    fontSize: 10,
  },

  textCharacters: {
    paddingLeft: 0,
    fontSize: 10,
    marginTop: 3,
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
    paddingHorizontal: 10,
    paddingBottom: 5,
    marginTop: -5,
  },

  stylesInput: {
    borderColor: colors.white,
    color: colors.textInputColor,
    height: 40,
    fontSize: 12,
  },

  row: {
    flexDirection: 'row',
  },

  viewRegistration: {
    flexDirection: 'row',
    marginTop: 25,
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

  marginTop_70:{
    marginTop: 70,
  },

});

export const InputTextElement = styled.TextInput({
  borderRadius: 4,
  padding: 6,
  fontSize: 16,
  backgroundColor: colors.colorInput,
  borderColor: (props) => props.borderColor || colors.colorDisabled,
  borderWidth: 1,
  position: 'relative',
  paddingLeft: (props) => props.paddingLeft || 6,
  marginTop: 10
});

export default styles;
