import React, { useState } from 'react';
import {
  View,
  Text,
  StatusBar,
} from 'react-native';
import { VerticalContainer, TextWrapper } from '../../styles/styledComponent';
import colors from '../../styles/colors';
import resetPasswordStyle, { InputTextElement } from '../../styles/sign-in/resetPasswords';
import ButtonComponent from '../../components/ButtonComponent';
import i18n from '../../translations';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview';

const ResetPassword = ({ navigation }) => {
  const [mailAddress, setMailAddress] = useState('');

  return (
    <>
      <KeyboardAwareScrollView
        style={resetPasswordStyle.container}
        scrollEnabled={true}
        enableOnAndroid={true}
        enableAutomaticScroll={true}
        showsVerticalScrollIndicator={false}
      >
        <StatusBar barStyle="dark-content" />
        <VerticalContainer style={resetPasswordStyle.paddingHorizontal_15}>
          <TextWrapper>{i18n.t('resetPasswords.pleaseEnterYourEmailAddress')}</TextWrapper>
          <TextWrapper marginTop={50} textAlign="left">{i18n.t('resetPasswords.mailAddress')}
            <Text style={resetPasswordStyle.iconRequire}>{'  '}※</Text>
          </TextWrapper>
          <InputTextElement
            placeholder={i18n.t('resetPasswords.enterYourEmail')}
            returnKeyType="done"
            autoCapitalize="none"
            value={mailAddress}
            onChangeText={(text) => setMailAddress(text)}
          />
          <View style={resetPasswordStyle.wrapperButton}>
            <ButtonComponent
              title={i18n.t('resetPasswords.passwordReissueEmail')}
              backgroundColor={colors.lightBlue}
              // onPress={() => navigation.navigate('ResetPasswordSuccess')}
            />
          </View>
          <View style={resetPasswordStyle.stylesHr} />
          <TextWrapper fontWeight="bold" marginTop={30} textAlign="left">{i18n.t('resetPasswords.notReceiveTheEmail')}</TextWrapper>
          <TextWrapper fontSize={14} textAlign="left">
            ※{' '}{i18n.t('resetPasswords.noteTextConfirm')}
          </TextWrapper>
          <TextWrapper marginTop="10" fontSize={14} textAlign="left">
            ※{' '}{i18n.t('resetPasswords.noteTextAseAMobileEmailAddress')}
          </TextWrapper>
        </VerticalContainer>
        <View style={resetPasswordStyle.marginTop_20}/>
      </KeyboardAwareScrollView>
    </>
  );
}

export default ResetPassword;
