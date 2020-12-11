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
    width: '100%',
    height: 370,
    marginVertical: 20,
    borderRadius: 5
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
    borderRadius: 4,
  },

  textForgetYourPassword: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 25,
    textDecorationLine: 'underline',
    color: colors.lightBlue,
  },

  textEmail: {
    fontSize: 18,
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
    justifyContent: 'center',
  },

  marginTop_20: {
    marginTop: 20,
  },

  width_5: {
    width: '5%',
  },

  width_90: {
    width: '90%',
  },

  width_100_row: {
    width: '100%',
    flexDirection: 'row',
  },

  width_90_padding_10: {
    width: '90%',
    backgroundColor: colors.lightRed,
    padding: 10,
  },

  errorInput: {
    color: colors.red,
    fontSize: 12,
    marginTop: 6,
  },

  alignSelf_start: {
    alignSelf: 'flex-start',
  },
});

export default signInScreen;
