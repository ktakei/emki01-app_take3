import { StyleSheet } from 'react-native';
import styled from 'styled-components/native';
import colors from "../colors";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightYellow,
  },

  paddingHorizontal_15: {
    paddingHorizontal: 15,
    backgroundColor: colors.lightYellow,
  },

  wrapperButton: {
    marginTop: 30,
    paddingHorizontal: 30,
  },

  stylesHr: {
    borderWidth: 1,
    borderColor: colors.colorDisabled,
    marginTop: 50,
  },

  wrapperInput: {
    paddingHorizontal: 60,
    marginTop: 30
  },

  marginTop_20: {
    marginTop: 20,
  },
});

export const WrapperText = styled.Text({
  marginTop: (props) => props.marginTop || 25,
  textAlign: (props) => props.textAlign || 'center',
  color: (props) => props.color || colors.black,
  fontSize: (props) => props.fontSize || 14,
  fontWeight: (props) => props.fontWeight || '200',
});

export const InputTextElement = styled.TextInput({
  borderRadius: 4,
  padding: 6,
  fontSize: 16,
  backgroundColor: colors.colorDisabled,
  borderColor: colors.colorDisabled,
  borderWidth: 1,
  position: 'relative',
  paddingLeft: (props) => props.paddingLeft || 6,
  marginTop: 10,
  color: colors.black,
  textAlign: 'center',
});

export default styles;
