import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  Image,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scrollview';
import { SafeAreaView } from 'react-native-safe-area-context';
import InputText from '../../components/TextInput';
import i18n from '../../translations';
import signInScreen from '../../styles/sign-in/signInScreen';
import colors from '../../styles/colors';
import ButtonComponent from '../../components/ButtonComponent';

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
    <SafeAreaView style={signInScreen.container}>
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
            <View style={signInScreen.width_5} />
            <View style={signInScreen.width_90_padding_10}>
              <Text style={signInScreen.kitchenCarOwnerLogin}>
                {i18n.t('loginScreen.kitchenCarOwner')}
              </Text>
              <Text style={signInScreen.kitchenCarOwnerLogin}>
                {i18n.t('loginScreen.login')}
              </Text>
            </View>
            <View style={signInScreen.width_5} />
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
            <ButtonComponent
              fontSize="30"
              height="55"
              width="180"
              backgroundColor={colors.lightBlue}
              title={i18n.t('loginScreen.login')}
              onPress={() => onLogin}
            />
          </View>

          <View style={signInScreen.width_100_row}>
            <View style={signInScreen.width_5} />
            <View style={signInScreen.width_90}>
              <TouchableOpacity onPress={() => navigation.navigate('ResetPassword')}>
                <Text style={signInScreen.textForgetYourPassword}>
                  {i18n.t('loginScreen.clickHereIfYouForgetYourPassword')}
                </Text>
              </TouchableOpacity>
            </View>
            <View style={signInScreen.width_5} />
          </View>

          <View style={signInScreen.width_100_row}>
            <View style={signInScreen.width_5} />
            <View style={signInScreen.width_90}>
              <TouchableOpacity onPress={() => navigation.navigate('RegisterUser')}>
                <Text style={signInScreen.textForgetYourPassword}>
                  {i18n.t('loginScreen.newUserRegistration')}
                </Text>
              </TouchableOpacity>
            </View>
            <View style={signInScreen.width_5} />
          </View>

        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default SignInScreen;
