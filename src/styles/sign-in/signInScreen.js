import { StyleSheet } from 'react-native';
import colors from '../colors';

const signInScreen = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.yellow,
  },

  col_1: {
    flex: 1,
    marginBottom: 20,
  },

  backgroundImage: {
    position: 'absolute',
    resizeMode: 'contain',
    width: '100%',
    flexDirection: 'column',
  },

  headerLogo: {
    alignItems: 'center',
  },

  logoImage: {
    width: '80%',
  },

  inputContainer: {
    width: '80%',
    marginLeft: '10%',
  },

  textInput: {
    color: colors.black,
    borderWidth: 1,
    backgroundColor: colors.white,
    height: 35,
    borderColor: colors.borderColor,
  },

  textForgetYourPassword: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 25,
    textDecorationLine: 'underline',
    color: colors.lightBlue,
  },

  textEmail: {
    fontSize: 16,
    color: colors.black,
    marginBottom: 10,
    fontWeight: 'bold',
  },

  kitchenCarOwnerLogin: {
    fontSize: 28,
    textAlign: 'center',
    color:  colors.white,
    fontWeight: 'bold',
  },

  loginButton: {
    flexDirection: 'row',
    width: '100%',
    paddingTop: 20,
  },

  demoButton: {
    marginTop: 10,
    marginBottom: 10,
    width: '40%',
    backgroundColor: colors.lightBlue,
    borderRadius: 5,
  },

  marginTop_20: {
    marginTop: 20,
  },

  width_10: {
    width: '10%',
  },

  width_30: {
    width: '30%',
  },

  width_80: {
    width: '80%',
  },

  width_100: {
    width: '100%',
  },

  width_100_row: {
    width: '100%',
    flexDirection: 'row',
  },

  width_80_padding_10: {
    width: '80%',
    backgroundColor: colors.lightRed,
    padding: 10,
  }
});

export default signInScreen;
