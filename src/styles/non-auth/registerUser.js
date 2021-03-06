import { StyleSheet } from 'react-native';
import styled from 'styled-components/native';
import colors from "../colors";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.yellow,
  },

  paddingHorizontal_15: {
    paddingHorizontal: 15,
    backgroundColor: colors.yellow,
  },

  wrapperButton: {
    backgroundColor: colors.yellow,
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
  textTitle: {
    fontSize: 14,
    fontWeight: 'bold',
  },

  errorInput: {
    color: colors.red,
    fontSize: 12,
    marginTop: 6,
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
