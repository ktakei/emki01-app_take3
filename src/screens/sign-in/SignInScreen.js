import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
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
import signInScreen from '../../styles/sign-in/signInScreen';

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
        style={signInScreen.container}
        scrollEnabled
        enableOnAndroid
        showsVerticalScrollIndicator={false}
        enableAutomaticScroll
      >
        <StatusBar barStyle="dark-content" />
        <Image
          style={signInScreen.backgroundImage}
          // source={require('../../../assets/images/background.png')}
        />
        <View style={signInScreen.col_1}>
          <View style={signInScreen.headerLogo}>
            <Image
              style={signInScreen.logoImage}
              source={require('../../../assets/images/kitchen_car_login.png')}
              resizeMode="contain"
            />
          </View>

          <View style={signInScreen.width_100_row}>
            <View style={signInScreen.width_10} />
            <View style={signInScreen.width_80_padding_10}>
              <Text style={signInScreen.kitchenCarOwnerLogin}>
                {i18n.t('loginScreen.kitchenCarOwnerLogin')}
              </Text>
            </View>
            <View style={signInScreen.width_10} />
          </View>

          <View style={[signInScreen.inputContainer, signInScreen.marginTop_20]}>
            <Text style={signInScreen.textEmail}>
              {i18n.t('loginScreen.mailAddress')}
            </Text>
            <InputText
              style={signInScreen.textInput}
              placeholderTextColor="#ffffff"
              value={email}
              onChangeText={text => setEmail(text)}
            />
          </View>

          <View style={[signInScreen.inputContainer, signInScreen.marginTop_20]}>
            <Text style={signInScreen.textEmail}>
              {i18n.t('loginScreen.password')}
            </Text>
            <InputText
              style={signInScreen.textInput}
              placeholderTextColor="#ffffff"
              value={password}
              onChangeText={text => setPassword(text)}
              secureTextEntry
            />
          </View>

          <View style={signInScreen.loginButton}>
            <View style={signInScreen.width_30} />
            <Button
              style={[signInScreen.demoButton]}
              // secondary
              caption={i18n.t('loginScreen.login')}
              onPress={() => onLogin}
            />
            <View style={signInScreen.width_30} />
          </View>

          <View style={signInScreen.width_100_row}>
            <View style={signInScreen.width_10} />
            <View style={signInScreen.width_80}>
              <TouchableOpacity
                // onPress={() => navigation.navigate('????')}
              >
                <Text
                  style={signInScreen.textForgetYourPassword}
                  // onPress={() => Linking.openURL('#')}
                >
                  {i18n.t('loginScreen.clickHereIfYouForgetYourPassword')}
                </Text>
              </TouchableOpacity>
            </View>
            <View style={signInScreen.width_10} />
          </View>

          <View style={signInScreen.width_100_row}>
            <View style={signInScreen.width_10} />
            <View style={signInScreen.width_80}>
              <TouchableOpacity
                // onPress={() => navigation.navigate('????')}
              >
                <Text
                  style={signInScreen.textForgetYourPassword}
                  // onPress={() => Linking.openURL('#')}
                >
                  {i18n.t('loginScreen.newUserRegistration')}
                </Text>
              </TouchableOpacity>
            </View>
            <View style={signInScreen.width_10} />
          </View>

        </View>
      </KeyboardAwareScrollView>
    </>
  );
};

export default SignInScreen;
