import React from 'react';
import { StatusBar, View, } from 'react-native';
import { VerticalContainer, TextWrapper } from '../../styles/styledComponent';
import colors from '../../styles/colors';
import styles, { InputTextElement } from '../../styles/non-auth/resetPasswordSuccess';
import ButtonComponent from '../../components/ButtonComponent';
import i18n from '../../translations';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview';
import { useDispatch, useSelector } from 'react-redux';

function ResetPasswordSuccess({ navigation }){
  const dataReset = useSelector((state) => state.resetPassword.dataReset);
  return (
    <>
      <KeyboardAwareScrollView
        style={styles.container}
        scrollEnabled={true}
        enableOnAndroid={true}
        enableAutomaticScroll={true}
        showsVerticalScrollIndicator={false}
      >
        <StatusBar barStyle="dark-content" />
        <VerticalContainer backgroundColor={colors.aquamarineBlue} style={styles.paddingHorizontal_15}>
          <TextWrapper
            marginTop={20}
          >{i18n.t('resetPasswords.notificationSendPassword')}
          </TextWrapper>
          <TextWrapper
            marginTop={10}
          >{i18n.t('resetPasswords.notificationClickInTheEmail')}
          </TextWrapper>
          <View style={styles.wrapperInput}>
            <InputTextElement editable={false} value={dataReset.data || ''} />
          </View>
          <View style={styles.wrapperButton}>
            <ButtonComponent
              backgroundColor={colors.lightBlue}
              title={i18n.t('resetPasswords.ReturnLoginScreen')}
              onPress={() => navigation.navigate("SignInScreen")}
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
          >※{i18n.t('resetPasswords.noteTextConfirm')}
          </TextWrapper>
          <TextWrapper
            textAlign='left'
            marginTop={10}
          >
            ※{i18n.t('resetPasswords.noteTextAseAMobileEmailAddress')}
          </TextWrapper>
        </VerticalContainer>
        <View style={styles.marginTop_20}/>
      </KeyboardAwareScrollView>
    </>
  );
}

export default ResetPasswordSuccess;
