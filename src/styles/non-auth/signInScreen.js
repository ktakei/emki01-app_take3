import { Platform, StyleSheet } from 'react-native';
import colors from '../colors';

const signInScreen = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightYellow,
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

  logoImage: {
    width: Platform.OS === 'ios' ? 180 : 200,
    height: Platform.OS === 'ios' ? 180 : 200,
    marginVertical: 10,
    borderRadius:  Platform.OS === 'ios' ? 5 : 200,
    marginTop: 40,
    alignSelf: 'center',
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
    fontSize: 14,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
    color: colors.lightPrimary,
  },

  textEmail: {
    fontSize: 14,
    color: colors.black,
    fontWeight: 'bold',
  },

  kitchenCarOwner: {
    fontSize: 20,
    textAlign: 'center',
    color:  colors.black,
    fontWeight: 'bold',
    marginTop: 5,
    marginLeft: 10,
  },

  loginButton: {
    flex: 1,
    flexDirection: 'row',
    paddingTop: 20,
    justifyContent: 'center',
  },

  marginTop_20: {
    marginTop: 20,
  },

  width_5: {
    width: '5%',
  },

  col_1_justify_center: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
  },

  col_1_row: {
    flex: 1,
    flexDirection: 'row',
  },

  col_1_align_center: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },

  alignSelf_start: {
    alignSelf: 'flex-start',
  },

  fontSize_25: {
    fontSize: 25,
    color:  colors.yellowColor,
    fontWeight: 'bold',
  },

  marginTop_30: {
    marginTop: 30,
  },

  marginTop_10: {
    marginTop: 10,
  }
});

export default signInScreen;
