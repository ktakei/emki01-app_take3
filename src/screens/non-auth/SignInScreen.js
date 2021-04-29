import React, {useState} from 'react';
import {
  View,
  Text,
  Image,
  StatusBar,
  TouchableOpacity,
  Keyboard,
  Platform,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scrollview';
import { SafeAreaView } from 'react-native-safe-area-context';
import InputText from '../../components/TextInput';
import i18n from '../../translations';
import signInScreen from '../../styles/non-auth/signInScreen';
import colors from '../../styles/colors';
import ButtonComponent from '../../components/ButtonComponent';
import { asyncLoginAction } from '../../store/actions/authAction';
import Validator from '../../utils/validation';
import LoadingComponent from '../../components/LoadingComponent';
import delay from '../../utils/delay';
import { navigate } from '../../store/actions/navigationActions';

const logoIos = require('../../../assets/images/logo.png');
const logoAndroid = require('../../../assets/images/logo-android.png');

const SignInScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const messageError = useSelector((state) => state.authReducer.messageError);

  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [validationErrors, setValidationErrors] = useState('');

  let onSubmitting = false;

  const isInvalid = () => {
    let isError = false;
    const validationInputErrors = {};
    const errorEmail = Validator.isInvalidEmail(email);
    const errorPassword = Validator.isInvalidPassword(password);

    if (errorEmail) {
      validationInputErrors.email = errorEmail;
      isError = true;
    }

    if (errorPassword) {
      validationInputErrors.password = errorPassword;
      isError = true;
    }
    setValidationErrors(validationInputErrors);
    onSubmitting = false;

    return isError;
  };

  const onLogin = async () => {
    await setIsLoading(true)
    delay(1500).then( async () => {
      Keyboard.dismiss();
      if (onSubmitting) {
        return;
      }
      onSubmitting = true;
      if (!isInvalid()) {
        onSubmitting = false;
        await dispatch(asyncLoginAction({email, password}))
        navigate('HomeTab', {
          screen: 'HomePage'
        });
      }
      await setIsLoading(false)
    });
  };

  return (
    <SafeAreaView style={signInScreen.container}>

      <LoadingComponent loading={isLoading} />
      <KeyboardAwareScrollView
        style={signInScreen.container}
        scrollEnabled
        enableOnAndroid
        showsVerticalScrollIndicator={false}
        enableAutomaticScroll
      >
        <StatusBar barStyle="dark-content" backgroundColor={colors.lightYellow} />
        <Image
          style={signInScreen.backgroundImage}
        />
        <View style={signInScreen.col_1}>
          <Image
            style={signInScreen.logoImage}
            source={Platform.OS === 'ios' ? logoIos : logoAndroid}
            resizeMode="contain"
          />

          <View style={signInScreen.col_1_row}>
            <View style={signInScreen.width_5} />
            <View style={signInScreen.col_1_align_center}>
              <Text style={signInScreen.fontSize_25}>|</Text>
              <Text style={signInScreen.kitchenCarOwner}>
                {i18n.t('loginScreen.kitchenCarOwner')}
              </Text>
            </View>
            <View style={signInScreen.width_5} />
          </View>

          <View style={[signInScreen.inputContainer, signInScreen.marginTop_20]}>
            <Text style={signInScreen.textEmail}>
              {i18n.t('loginScreen.mailAddress')}
            </Text>
            <InputText
              autoCapitalize="none"
              placeholder="例：12345667@8900.com"
              placeholderTextColor={colors.placeholderColor}
              value={email}
              onChangeText={text => setEmail(text.replace(/\s/g, ''))}
              error={validationErrors.email}
              keyboardType="email-address"
              multiline={false}
            />
          </View>

          <View style={[signInScreen.inputContainer, signInScreen.marginTop_20]}>
            <Text style={signInScreen.textEmail}>
              {i18n.t('loginScreen.password')}
            </Text>
            <InputText
              placeholder="例：1234567890"
              placeholderTextColor={colors.placeholderColor}
              value={password}
              onChangeText={text => setPassword(text.replace(/\s/g, ''))}
              secureTextEntry
              error={validationErrors.password ? validationErrors.password : messageError || ''}
              multiline={false}
            />
          </View>

          <View style={[signInScreen.col_1_row, signInScreen.marginTop_30]}>
            <View style={signInScreen.col_1_justify_center}>
              <TouchableOpacity
                style={signInScreen.alignSelf_start}
                onPress={() => navigation.navigate('RegisterUser')}
              >
                <Text style={signInScreen.textForgetYourPassword}>
                  {i18n.t('loginScreen.newUserRegistration')}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={[signInScreen.col_1_row, signInScreen.marginTop_10]}>
            <View style={signInScreen.col_1_justify_center}>
              <TouchableOpacity
                style={signInScreen.alignSelf_start}
                onPress={() => navigation.navigate('ResetPassword')}
              >
                <Text style={signInScreen.textForgetYourPassword}>
                  {i18n.t('loginScreen.clickHereIfYouForgetYourPassword')}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={signInScreen.loginButton}>
            <ButtonComponent
              fontSize="18"
              height="60"
              width="295"
              borderRadius="30"
              backgroundColor={isLoading ? colors.colorDisabled : colors.yellowColor}
              title={i18n.t('loginScreen.login')}
              onPress={() => onLogin()}
              disabled={isLoading}
            />
          </View>

        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default SignInScreen;
