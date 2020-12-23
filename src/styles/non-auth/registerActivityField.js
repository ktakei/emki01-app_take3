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
    justifyContent: 'center',
    display: 'flex',
    flexDirection: 'row',
    backgroundColor: colors.yellow,
    paddingBottom: 20,
  },
  wrapperSteps: {
    marginTop: 20,
    marginBottom: 25
  },
  wrapperMessage: {
    backgroundColor: colors.yellow,
    marginHorizontal: 5,
    paddingHorizontal: 10,
    paddingVertical: 20,
  },
  wrapperItemContainer: {
    display: 'flex',
    flex: 3,
    // justifyContent: 'center',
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
    paddingHorizontal: 85
  },
  alignItems_center: {
    alignItems: 'center',
  },
});

export const InputTextElement = styled.TextInput({
  borderRadius: 4,
  padding: 5,
  fontSize: props => props.fontSize || 14,
  backgroundColor: colors.white,
  borderColor: props => props.borderColor || colors.colorDisabled,
  borderWidth: 1,
  position: 'relative',
  marginTop: 10,
  height: props => props.height || 30,
  marginLeft: props => props.marginLeft || 0,
});

export default styles;
