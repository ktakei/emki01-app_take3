import React from 'react';
import { StatusBar, View, } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview';
import { useSelector } from 'react-redux';
import { VerticalContainer, TextWrapper } from '../../styles/styledComponent';
import colors from '../../styles/colors';
import styles  from '../../styles/non-auth/resetPasswordSuccess';
import ButtonComponent from '../../components/ButtonComponent';
import i18n from '../../translations';
import InputText from '../../components/TextInput';

function ResetPasswordSuccess({ navigation }){
  const dataReset = useSelector((state) => state.resetPassword.dataReset);
  return (
    <>
      <KeyboardAwareScrollView
        style={styles.container}
        scrollEnabled
        enableOnAndroid
        enableAutomaticScroll
        showsVerticalScrollIndicator={false}
      >
        <StatusBar barStyle="light-content" />
        <VerticalContainer backgroundColor={colors.aquamarineBlue} style={styles.paddingHorizontal_15}>
          <TextWrapper
            marginTop={20}
            textAlign="left"
          >{i18n.t('resetPasswords.notificationSendPassword')}
          </TextWrapper>
          <TextWrapper
            marginTop={10}
            textAlign="left"
          >{i18n.t('resetPasswords.notificationClickInTheEmail')}
          </TextWrapper>
          <View style={styles.wrapperInput}>
            <InputText
              editable={false}
              value={dataReset.data || ''}
              multiline={false}
            />
          </View>
          <View style={styles.wrapperButton}>
            <ButtonComponent
              backgroundColor={colors.yellowColor}
              title={i18n.t('resetPasswords.ReturnLoginScreen')}
              onPress={() => navigation.navigate("SignInScreen")}
              borderRadius={25}
              height={40}
            />
          </View>
          <View style={styles.stylesHr} />
          <TextWrapper
            textAlign='left'
            fontSize={16}
            marginTop={30}
            fontWeight="bold"
          >{i18n.t('resetPasswords.forgotPassword')}
          </TextWrapper>
          <TextWrapper
            textAlign='left'
            marginTop={20}
          >* {i18n.t('resetPasswords.noteTextConfirm')}
          </TextWrapper>
          <TextWrapper
            textAlign='left'
            marginTop={10}
          >
            * {i18n.t('resetPasswords.noteTextAseAMobileEmailAddress')}
          </TextWrapper>
        </VerticalContainer>
        <View style={styles.marginTop_20} />
      </KeyboardAwareScrollView>
    </>
  );
}

export default ResetPasswordSuccess;
