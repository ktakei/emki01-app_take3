import React, { useEffect, useState } from 'react';
import {
  View,
  StatusBar,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview';
import { useSelector } from 'react-redux';
import { VerticalContainer, TextWrapper } from '../../styles/styledComponent';
import colors from '../../styles/colors';
import styles from '../../styles/sign-in/registerInformationFinished';
import ButtonComponent from '../../components/ButtonComponent';
import StepIndicatorComponent from '../../styles/component/StepIndicatorComponent';
import i18n from '../../translations';

function RegisterInformationFinished(props){
  const { navigation } = props;
  console.log('zzzz', useSelector((state) => state.createUser.imageData));
    return (
      <>
        <KeyboardAwareScrollView
          style={styles.container}
          scrollEnabled
          enableOnAndroid
          enableAutomaticScroll
          showsVerticalScrollIndicator={false}
        >
          <StatusBar barStyle="dark-content" />
          <VerticalContainer backgroundColor={colors.yellow} style={styles.paddingHorizontal_15}>
            <View style={styles.headerContainer}>
              <View style={styles.wrapperSteps}>
                <StepIndicatorComponent
                  currentPosition={5}
                />
              </View>
              <TextWrapper marginTop="0" fontSize={25} fontWeight="bold">{i18n.t('registerInformationFinished.registerInformationFinished')}</TextWrapper>
            </View>
            <View style={styles.wrapperItemContainer}>
              <View style={styles.wrapperMessage}>
                <TextWrapper textAlign='left' marginTop="0">
                  {i18n.t('registerInformationFinished.messThankYouRegistration')}
                </TextWrapper>
                <TextWrapper textAlign='left' marginTop="5">
                  {i18n.t('registerInformationFinished.messSentEmailToYourRegisteredAddress')}
                </TextWrapper>
                <TextWrapper textAlign='left' marginTop="5">
                  {i18n.t('registerInformationFinished.pleaseConfirm')}
                </TextWrapper>
                <View style={styles.horizontalLine}>
                  <View style={styles.hideTopLine} />
                  <View style={styles.hideLeftLine} />
                </View>
                <TextWrapper textAlign='left'>
                  {i18n.t('registerInformationFinished.messtemporaryRegistration')}
                </TextWrapper>
                <TextWrapper textAlign='left' marginTop="5">
                  {i18n.t('registerInformationFinished.messRegistrationOfCustomerInformationCompleted')}
                </TextWrapper>
                <TextWrapper textAlign='left' marginTop="5">
                  {i18n.t('registerInformationFinished.messRegisteredEmailAddress')}
                </TextWrapper>
                <TextWrapper textAlign='left' marginTop="5">
                  {i18n.t('registerInformationFinished.messSendYouTheRequiredUsageID')}
                </TextWrapper>
                <TextWrapper textAlign='left' marginTop="5">
                  {i18n.t('registerInformationFinished.messReturnloggin')}
                </TextWrapper>
                <TextWrapper textAlign='left' marginTop="5">
                  {i18n.t('registerInformationFinished.messLast')}
                </TextWrapper>
              </View>
            </View>
          </VerticalContainer>
        </KeyboardAwareScrollView>
        <View style={styles.wrapperButton}>
          <View style={styles.alignItems_center}>
            <ButtonComponent
              fontSize="30"
              height="55"
              width="280"
              backgroundColor={colors.lightBlue}
              title={i18n.t('resetPasswords.ReturnLoginScreen')}
              onPress={() => navigation.navigate('SignInScreen')}
            />
          </View>
        </View>
      </>
    );
}

export default RegisterInformationFinished;
