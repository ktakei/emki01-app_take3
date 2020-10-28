import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  StatusBar,
} from 'react-native';
// eslint-disable-next-line import/no-extraneous-dependencies
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scrollview';
import InputText from '../../components/TextInput';
import { Button } from '../../components';
// import { useAuthContext } from '../../configs/context';
// import { loginAction } from '../../../actions/authActions';
// import { useHistory, useLocation } from "react-router-dom";

// eslint-disable-next-line no-empty-pattern
const SignInScreen = ({}) => {
  // const history = useHistory();
  // const location = useLocation();

  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // const [authState, authDispatch] = useAuthContext();
  // console.log(1111, 'authState', authState);

  // const { from } = location.state || { from: { pathname: "/" } };

  useEffect(() => {
    //
  }, []);

  const onLogin = (e) => {
    // eslint-disable-next-line no-console
    console.log(e)
    // e.preventDefault();
    //
    // const auth = {
    //   user: {
    //     userName: userName,
    //   },
    //   accessToken: "token",
    // };
    //
    // authDispatch(loginAction(auth));
    // localStorage.setItem('auth', JSON.stringify(auth));
    // history.replace(from);
  };

  return (
    <>
      <KeyboardAwareScrollView
        style={styles.container}
        scrollEnabled
        enableOnAndroid
        showsVerticalScrollIndicator={false}
        enableAutomaticScroll
      >
        <StatusBar barStyle="light-content" />
        <Image
          style={styles.backgroundImage}
          source={require('../../../assets/images/background.png')}
        />
        <View style={styles.col_1}>
          <View style={styles.headerLogo}>
            <Image
              style={styles.logoImage}
              source={require('../../../assets/images/white-logo.png')}
              resizeMode="contain"
            />
          </View>

          <View style={[styles.inputContainer]}>
            <InputText
              style={styles.textInput}
              placeholder="Username"
              placeholderTextColor="#ffffff"
              value={userName}
              onChangeText={text => setUserName(text)}
              autoFocus
            />
          </View>

          <View style={[styles.inputContainer, styles.marginTop_20]}>
            <InputText
              style={styles.textInput}
              placeholder="Email"
              placeholderTextColor="#ffffff"
              value={email}
              onChangeText={text => setEmail(text)}
            />
          </View>

          <View style={[styles.inputContainer, styles.marginTop_20]}>
            <InputText
              style={styles.textInput}
              placeholder="Password"
              placeholderTextColor="#ffffff"
              value={password}
              onChangeText={text => setPassword(text)}
              secureTextEntry
            />
          </View>

          <View style={styles.loginButton}>
            <Button
              style={[styles.demoButton]}
              secondary
              caption="REGISTER"
              onPress={() => onLogin}
            />
          </View>

          <Text style={styles.dontHaveAccText}>
            Already have an account? Login
          </Text>

        </View>
      </KeyboardAwareScrollView>
    </>
  );
};

export default SignInScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  col_1: {
    flex: 1,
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
    width: '50%',
    marginTop: '-10%',
  },
  inputContainer: {
    width: '80%',
    height: 40,
    marginLeft: '10%',
  },
  textInput: {
    color: '#ffffff',
    borderBottomWidth: 1,
    height: 35,
    borderColor: '#ffffff',
  },
  loginButton: {
    paddingTop: 50,
  },
  dontHaveAccText: {
    fontSize: 16,
    textAlign: 'center',
    paddingTop: 100
  },
  demoButton: {
    marginTop: 8,
    marginBottom: 8,
    width: '80%',
    marginLeft: '10%',
  },
  marginTop_20: {
    marginTop: 20,
  }
});
