import { StyleSheet } from 'react-native';
import colors from "../colors";

const resetPasswordStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightYellow,
  },

  paddingHorizontal_15: {
    paddingHorizontal: 15,
    backgroundColor: colors.lightYellow,
  },

  wrapperButton: {
    marginTop: 50,
    paddingHorizontal: 35,
  },

  stylesHr: {
    borderWidth: 1,
    borderColor: colors.borderColorBottom,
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
