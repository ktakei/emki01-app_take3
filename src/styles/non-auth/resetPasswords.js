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
});

export default resetPasswordStyle;
