import { StyleSheet } from 'react-native';
import styled from 'styled-components/native';
import colors from "../colors";

const resetPasswordStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.yellow,
  },

  paddingHorizontal_15: {
    paddingHorizontal: 15,
    backgroundColor: colors.yellow,
  },

  wrapperButton: {
    marginTop: 50,
    paddingHorizontal: 35,
  },

  stylesHr: {
    borderWidth: 1,
    borderColor: colors.colorDisabled,
    marginTop: 50,
  },

  iconRequire: {
    color: colors.red,
    fontWeight: 'bold',
  },

  marginTop_20: {
    marginTop: 20,
  },

  errorInput: {
    color: colors.red,
    fontSize: 12,
    marginTop: 6,
  },
});

export const InputTextElement = styled.TextInput({
  borderRadius: 4,
  padding: 6,
  fontSize: 16,
  backgroundColor: colors.white,
  borderColor: (props) => props.borderColor || colors.colorDisabled,
  borderWidth: 1,
  position: 'relative',
  paddingLeft: (props) => props.paddingLeft || 6,
  marginTop: 10
});

export default resetPasswordStyle;
