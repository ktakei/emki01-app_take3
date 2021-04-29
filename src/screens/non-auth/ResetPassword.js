import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StatusBar,
  Keyboard,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview';
import { VerticalContainer, TextWrapper } from '../../styles/styledComponent';
import colors from '../../styles/colors';
import resetPasswordStyle  from '../../styles/non-auth/resetPasswords';
import ButtonComponent from '../../components/ButtonComponent';
import i18n from '../../translations';
import Validator from '../../utils/validation';
import { asyncResetPasswordAction, resetPasswordErrorAction } from '../../store/actions/resetPasswordAction';
import LoadingComponent from '../../components/LoadingComponent';
import InputText from '../../components/TextInput';

const authService = require('../../repositories/remote/service/authService');

const ResetPassword = ({ navigation }) => {
  const [mailAddress, setMailAddress] = useState('');
  const [validationErrors, setValidationErrors] = useState('');
  const isLoading = useSelector((state) => state.resetPassword.isLoading);
  const hasError = useSelector((state) => state.resetPassword.hasError);
  let onSubmitting = false;
  const dispatch = useDispatch();

  useEffect(() => {
    navigation.addListener('focus', () => {
      setMailAddress('');
      dispatch(resetPasswordErrorAction(false));
      onSubmitting = false;
    });
  }, []);

  const isInvalid = () => {
    let isError = false;
    const validationInputErrors = {};
    const errorEmail = Validator.isInvalidEmailResetPass(mailAddress);

    if (errorEmail) {
      validationInputErrors.mailAddress = errorEmail;
      isError = true;
    }
    setValidationErrors(validationInputErrors);
    onSubmitting = false;

    return isError;
  };

  const submitResetPassword = async () => {
    Keyboard.dismiss();
    if (onSubmitting) {
      return;
    }
    onSubmitting = true;
    if (!isInvalid()) {
      onSubmitting = false;
      const res = await authService.checkEmail({email: mailAddress});
      if (res.status === 422 && res.type === 'seller') {
        setValidationErrors({mailAddress: 'このメールは既に「出店場（場所提供者）」に登録しました。'});
      } else {
        dispatch(asyncResetPasswordAction({email: mailAddress}));
      }
    }
  }

  return (
    <>
      <KeyboardAwareScrollView
        style={resetPasswordStyle.container}
        scrollEnabled
        enableOnAndroid
        enableAutomaticScroll
        showsVerticalScrollIndicator={false}
      >
        <LoadingComponent loading={isLoading} />
        <StatusBar barStyle="light-content" backgroundColor={colors.yellowColor} />
        <VerticalContainer style={resetPasswordStyle.paddingHorizontal_15}>
          <TextWrapper textAlign="left">{i18n.t('resetPasswords.pleaseEnterYourEmailAddress')}</TextWrapper>
          <TextWrapper marginTop={50} textAlign="left" fontWeight="bold">{i18n.t('resetPasswords.mailAddress')}
            <Text style={resetPasswordStyle.iconRequire}>*</Text>
          </TextWrapper>
          <InputText
            placeholder={i18n.t('resetPasswords.enterYourEmail')}
            placeholderTextColor={colors.borderColor}
            returnKeyType="done"
            autoCapitalize="none"
            value={mailAddress}
            onChangeText={text => setMailAddress(text.replace(/\s/g, ''))}
            error={validationErrors.mailAddress ? validationErrors.mailAddress :
             (hasError ? i18n.t('resetPasswords.userNotFound') : null)}
            multiline={false}
          />
          <View style={resetPasswordStyle.wrapperButton}>
            <ButtonComponent
              title={i18n.t('resetPasswords.passwordReissueEmail')}
              backgroundColor={colors.yellowColor}
              onPress={() => submitResetPassword()}
              borderRadius={25}
              height={40}
            />
          </View>
          <View style={resetPasswordStyle.stylesHr} />
          <TextWrapper fontWeight="bold" marginTop={30} textAlign="left">{i18n.t('resetPasswords.notReceiveTheEmail')}</TextWrapper>
          <TextWrapper fontSize={14} textAlign="left">
            *{' '}{i18n.t('resetPasswords.noteTextConfirm')}
          </TextWrapper>
          <TextWrapper marginTop="10" fontSize={14} textAlign="left">
            *{' '}{i18n.t('resetPasswords.noteTextAseAMobileEmailAddress')}
          </TextWrapper>
        </VerticalContainer>
        <View style={resetPasswordStyle.marginTop_20} />
      </KeyboardAwareScrollView>
    </>
  );
}

export default ResetPassword;
