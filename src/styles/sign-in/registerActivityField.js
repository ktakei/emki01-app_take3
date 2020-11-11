import { StyleSheet } from 'react-native';
import styled from 'styled-components/native';
import colors from "../colors";

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 15,
  },
  wrapperButton: {
    justifyContent: 'center',
    display: 'flex',
    flexDirection: 'row',
    flex: 0.6,
    alignItems: 'center',
  },
  wrapperSteps: {
    marginTop: 20,
    marginBottom: 25
  },
  wrapperMessage: {
    backgroundColor: "white",
    marginHorizontal: 15,
    paddingHorizontal: 10,
    paddingVertical: 20,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: {
        width: 0,
        height: 3,
    },
    shadowOpacity: 0.29,
    shadowRadius: 4.65,

    elevation: 7,
  },
  wrapperItemContainer: {
    display: 'flex',
    flex: 3,
    justifyContent: 'center',
  },
  iconStyle: {
    top: 15,
    right: 100,
  },
  headerContainer: {
    display: 'flex', flex: 0.6,
  },
  buttonAddAddress: {
    marginTop: 40, paddingHorizontal: 85
  },
  alignItems_center: {
    alignItems: 'center',
  },
});

export const InputTextElement = styled.TextInput({
  borderRadius: 2,
  padding: 5,
  fontSize: 14,
  backgroundColor: colors.white,
  borderColor: colors.colorDisabled,
  borderWidth: 1,
  position: 'relative',
  marginTop: 10,
  width: props => props.width || "70%",
  height: 30,
  marginLeft: props => props.marginLeft || 0,
});

export default styles;
