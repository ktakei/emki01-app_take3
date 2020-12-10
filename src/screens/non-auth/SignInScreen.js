import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  Image,
  StatusBar,
  TouchableOpacity,
  Keyboard,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scrollview';
import { SafeAreaView } from 'react-native-safe-area-context';
import InputText from '../../components/TextInput';
import i18n from '../../translations';
import signInScreen from '../../styles/non-auth/signInScreen';
import colors from '../../styles/colors';
import ButtonComponent from '../../components/ButtonComponent';
import {asyncLoginAction} from "../../store/actions/authAction";
import Validator from '../../utils/validation';
import LoadingComponent from '../../components/LoadingComponent';

const SignInScreen = ({ navigation }) => {
  const isLoading = useSelector((state) => state.authReducer.isLoading);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [validationErrors, setValidationErrors] = useState('');
  const dispatch = useDispatch();
  let onSubmitting = false;

  const messageError = useSelector((state) => state.authReducer.messageError);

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

  useEffect(() => {
    //
  }, []);

  const onLogin = () => {
    Keyboard.dismiss();
    if (onSubmitting) {
      return;
    }
    onSubmitting = true;
    if (!isInvalid()) {
      onSubmitting = false;
      dispatch(asyncLoginAction({email, password}))
    }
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
        <StatusBar barStyle="dark-content" />
        <Image
          style={signInScreen.backgroundImage}
          // source={require('../../../assets/images/background.png')}
        />
        <View style={signInScreen.col_1}>
          <View style={signInScreen.headerLogo}>
            <Image
              style={signInScreen.logoImage}
              source={require('../../../assets/images/logo.jpg')}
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
              style={[signInScreen.textInput, {
                borderColor: validationErrors.email ? colors.red : colors.colorDisabled
              }]}
              placeholderTextColor="#ffffff"
              value={email}
              onChangeText={text => setEmail(text.replace(/\s/g, ''))}
            />
            {validationErrors.email ? (
              <Text style={signInScreen.errorInput}>{validationErrors.email}</Text>
            ) : null}
          </View>

          <View style={[signInScreen.inputContainer, signInScreen.marginTop_20]}>
            <Text style={signInScreen.textEmail}>
              {i18n.t('loginScreen.password')}
            </Text>
            <InputText
              style={[signInScreen.textInput, {
                borderColor: validationErrors.password ? colors.red : colors.colorDisabled
              }]}
              placeholderTextColor="#ffffff"
              value={password}
              onChangeText={text => setPassword(text.replace(/\s/g, ''))}
              secureTextEntry
            />
            {validationErrors.password ? (
              <Text style={signInScreen.errorInput}>
                {validationErrors.password}
              </Text>
            ) : null}
            {messageError ? (
              <Text style={signInScreen.errorInput}>
                {messageError}
              </Text>
            ) : null}
          </View>

          <View style={signInScreen.loginButton}>
            <ButtonComponent
              fontSize="30"
              height="55"
              width="180"
              backgroundColor={colors.lightBlue}
              title={i18n.t('loginScreen.login')}
              onPress={() => onLogin()}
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
