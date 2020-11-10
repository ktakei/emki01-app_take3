import React, { useEffect, useState } from 'react';
import {
  View,
  StatusBar,
} from 'react-native';
import { VerticalContainer, TextWrapper } from '../../styles/styledComponent';
import colors from '../../styles/colors';
import styles from '../../styles/sign-in/registerInformationFinished';
import ButtonComponent from '../../components/ButtonComponent';
import StepIndicatorComponent from '../../styles/component/StepIndicatorComponent';
import i18n from '../../translations';


function RegisterInformationFinished(props){
  const { navigation } = props;

    return (
      <>
        <StatusBar barStyle="dark-content" />
        <VerticalContainer backgroundColor={colors.yellow} style={styles.container}>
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
              <View
                style={{ 
                    height: 20,
                    backgroundColor: 'white',
                    borderWidth: 1,
                    borderColor: 'rgba(16, 16, 16, 1)',
                    borderRadius: 1,
                    borderStyle: 'dashed',
                    zIndex: 0
                }}
              >
                <View style={{ position: 'absolute', left: -1, top: -1, width: '100%', height: '100%', backgroundColor: 'white', zIndex: 1 }} />
                <View style={{ position: 'absolute', left: -1, top: -1, width: 1, height: '100%', backgroundColor: 'white', zIndex: 1 }} />
                <View style={{ position: 'absolute', right: -1, top: -1, width: 1, height: '100%', backgroundColor: 'white', zIndex: 1 }} />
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
            </View>
          </View>
          <View style={styles.wrapperButton}>
            <ButtonComponent
              fontSize="25"
              height="45"
              width="220"
              backgroundColor={colors.lightBlue}
              title={i18n.t('resetPasswords.return')}
              onPress={() => navigation.navigate('SignInScreen')}
            />
          </View>
        </VerticalContainer>
      </>
    );
}

export default RegisterInformationFinished;