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
    width: '90%',
  },

  inputContainer: {
    width: '90%',
    marginLeft: '5%',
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

  width_5: {
    width: '5%',
  },

  width_30: {
    width: '30%',
  },

  width_90: {
    width: '90%',
  },

  width_100: {
    width: '100%',
  },

  width_100_row: {
    width: '100%',
    flexDirection: 'row',
  },

  width_90_padding_10: {
    width: '90%',
    backgroundColor: colors.lightRed,
    padding: 10,
  }
});

export default signInScreen;
