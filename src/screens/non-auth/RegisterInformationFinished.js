import React from 'react';
import { View, StatusBar } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview';
import { VerticalContainer, TextWrapper } from '../../styles/styledComponent';
import colors from '../../styles/colors';
import styles from '../../styles/non-auth/registerInformationFinished';
import ButtonComponent from '../../components/ButtonComponent';
import StepIndicatorComponent from '../../styles/component/StepIndicatorComponent';
import i18n from '../../translations';

function RegisterInformationFinished({ navigation }) {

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
        <VerticalContainer style={styles.paddingHorizontal_15}>
          <View style={styles.headerContainer}>
            <View style={styles.wrapperSteps}>
              <StepIndicatorComponent
                currentPosition={5}
              />
            </View>
            <TextWrapper marginTop="0" fontWeight="bold" fontSize={18}>
              {i18n.t('registerInformationFinished.registerInformationFinished')}
            </TextWrapper>
          </View>
          <View style={styles.wrapperItemContainer}>
            <TextWrapper textAlign='left' marginTop="0" fontSize={14}>
              {i18n.t('registerInformationFinished.messThankYouRegistration')}
            </TextWrapper>
            <TextWrapper textAlign='left' marginTop="5" fontSize={14}>
              {i18n.t('registerInformationFinished.messSentEmailToYourRegisteredAddress')}
            </TextWrapper>
            <TextWrapper textAlign='left' marginTop="5" fontSize={14}>
              {i18n.t('registerInformationFinished.pleaseConfirm')}
            </TextWrapper>
            <View style={styles.horizontalLine}>
              <View style={styles.hideTopLine} />
              <View style={styles.hideLeftLine} />
            </View>
            <TextWrapper textAlign='left' fontSize={14}>
              {i18n.t('registerInformationFinished.messtemporaryRegistration')}
            </TextWrapper>
            <TextWrapper textAlign='left' marginTop="5" fontSize={14}>
              {i18n.t('registerInformationFinished.messRegistrationOfCustomerInformationCompleted')}
            </TextWrapper>
            <TextWrapper textAlign='left' marginTop="5" fontSize={14}>
              {i18n.t('registerInformationFinished.messRegisteredEmailAddress')}
            </TextWrapper>
            <TextWrapper textAlign='left' marginTop="5" fontSize={14}>
              {i18n.t('registerInformationFinished.messSendYouTheRequiredUsageID')}
            </TextWrapper>
            <TextWrapper textAlign='left' marginTop="5" fontSize={14}>
              {i18n.t('registerInformationFinished.messReturnloggin')}
            </TextWrapper>
            <TextWrapper textAlign='left' marginTop="5" fontSize={14}>
              {i18n.t('registerInformationFinished.messLast')}
            </TextWrapper>
          </View>
        </VerticalContainer>
        <View style={styles.alignItems_center}>
          <ButtonComponent
            fontSize="18"
            paddingLeft="80"
            paddingRight="80"
            height="60"
            marginTop="60"
            borderRadius="30"
            backgroundColor={colors.yellowColor}
            title={i18n.t('resetPasswords.ReturnLoginScreen')}
            onPress={() => navigation.navigate('SignInScreen')}
          />
        </View>
      </KeyboardAwareScrollView>
    </>
  );
}

export default RegisterInformationFinished;
