import { StyleSheet } from 'react-native';

const signInScreen = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFEF6C',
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
    color: '#000000',
    borderWidth: 1,
    backgroundColor: '#E6E6E6',
    height: 35,
    borderColor: '#BBBBBB',
  },

  textForgetYourPassword: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 25,
    textDecorationLine: 'underline',
    color: '#3F51B5',
  },

  textEmail: {
    fontSize: 16,
    color: '#000000',
    marginBottom: 10,
    fontWeight: 'bold',
  },

  kitchenCarOwnerLogin: {
    fontSize: 28,
    textAlign: 'center',
    color: '#ffffff',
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
    backgroundColor: '#3F51B5',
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
    backgroundColor: '#f40a51',
    padding: 10,
  }
});

export default signInScreen;
