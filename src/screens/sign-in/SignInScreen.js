import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  StatusBar,
  TouchableOpacity,
  Linking,
} from 'react-native';
// eslint-disable-next-line import/no-extraneous-dependencies
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scrollview';
import InputText from '../../components/TextInput';
import { Button } from '../../components';
import i18n from '../../translations';

const SignInScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    //
  }, []);

  const onLogin = () => {
    // eslint-disable-next-line no-console
    console.log(1);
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
        <StatusBar barStyle="dark-content" />
        <Image
          style={styles.backgroundImage}
          // source={require('../../../assets/images/background.png')}
        />
        <View style={styles.col_1}>
          <View style={styles.headerLogo}>
            <Image
              style={styles.logoImage}
              source={require('../../../assets/images/kitchen_car_login.png')}
              resizeMode="contain"
            />
          </View>

          <View style={styles.width_100_row}>
            <View style={styles.width_10} />
            <View style={styles.width_80_padding_10}>
              <Text style={styles.kitchenCarOwnerLogin}>
                {i18n.t('loginScreen.kitchenCarOwnerLogin')}
              </Text>
            </View>
            <View style={styles.width_10} />
          </View>

          <View style={[styles.inputContainer, styles.marginTop_20]}>
            <Text style={styles.textEmail}>
              {i18n.t('loginScreen.mailAddress')}
            </Text>
            <InputText
              style={styles.textInput}
              placeholderTextColor="#ffffff"
              value={email}
              onChangeText={text => setEmail(text)}
            />
          </View>

          <View style={[styles.inputContainer, styles.marginTop_20]}>
            <Text style={styles.textEmail}>
              {i18n.t('loginScreen.password')}
            </Text>
            <InputText
              style={styles.textInput}
              placeholderTextColor="#ffffff"
              value={password}
              onChangeText={text => setPassword(text)}
              secureTextEntry
            />
          </View>

          <View style={styles.loginButton}>
            <View style={styles.width_30} />
            <Button
              style={[styles.demoButton]}
              // secondary
              caption={i18n.t('loginScreen.login')}
              onPress={() => onLogin}
            />
            <View style={styles.width_30} />
          </View>

          <View style={styles.width_100_row}>
            <View style={styles.width_10} />
            <View style={styles.width_80}>
              <TouchableOpacity
                // onPress={() => navigation.navigate('????')}
              >
                <Text
                  style={styles.textForgetYourPassword}
                  // onPress={() => Linking.openURL('#')}
                >
                  {i18n.t('loginScreen.clickHereIfYouForgetYourPassword')}
                </Text>
              </TouchableOpacity>
            </View>
            <View style={styles.width_10} />
          </View>

          <View style={styles.width_100_row}>
            <View style={styles.width_10} />
            <View style={styles.width_80}>
              <TouchableOpacity
                // onPress={() => navigation.navigate('????')}
              >
                <Text
                  style={styles.textForgetYourPassword}
                  // onPress={() => Linking.openURL('#')}
                >
                  {i18n.t('loginScreen.newUserRegistration')}
                </Text>
              </TouchableOpacity>
            </View>
            <View style={styles.width_10} />
          </View>

        </View>
      </KeyboardAwareScrollView>
    </>
  );
};

export default SignInScreen;

const styles = StyleSheet.create({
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
