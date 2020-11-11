import React, { useEffect, useState } from 'react';
import {
  View,
  StatusBar,
  StyleSheet,
  ScrollView,
} from 'react-native';
import RNPickerSelect from 'react-native-picker-select';
import Icon from 'react-native-vector-icons/FontAwesome';
import { VerticalContainer, TextWrapper } from '../../styles/styledComponent';
import colors from '../../styles/colors';
import styles, {InputTextElement} from '../../styles/sign-in/registerActivityField';
import ButtonComponent from '../../components/ButtonComponent';
import StepIndicatorComponent from '../../styles/component/StepIndicatorComponent';
import i18n from '../../translations';


function RegisterActivityField(props){
  const { navigation } = props;

    return (
      <>
        <StatusBar barStyle="dark-content" />
        <VerticalContainer backgroundColor={colors.yellow} style={styles.container}>
          <View style={styles.headerContainer}>
            <View style={styles.wrapperSteps}>
              <StepIndicatorComponent
                currentPosition={3}
              />
            </View>
            <TextWrapper marginTop="0" fontSize={25} fontWeight="bold">{i18n.t('registerActivityField.registerActivityField')}</TextWrapper>
          </View>
          <View style={styles.wrapperItemContainer}>
            <ScrollView>
              <View style={styles.wrapperMessage}>
                <TextWrapper textAlign='left' marginTop="0" fontSize="18" fontWeight="bold">
                  {i18n.t('registerActivityField.ActivityFieldInformationRegistration')}
                </TextWrapper>
                <TextWrapper textAlign='left' marginTop="10" color={colors.red}>
                  ※{i18n.t('registerActivityField.requiredItem')}
                </TextWrapper>
                <TextWrapper textAlign='left' fontWeight="bold">
                  {i18n.t('registerActivityField.postalCode')}
                </TextWrapper>
                <InputTextElement placeholder={i18n.t('registerActivityField.EnterYourZipCode')} />
            
                <TextWrapper textAlign='left' fontWeight="bold">
                  {i18n.t('registerActivityField.Prefectures')}
                  <TextWrapper color={colors.red}> ※</TextWrapper>
                </TextWrapper>
                <RNPickerSelect
                  placeholder={{}}
                  items={[
                    { label: i18n.t('registerActivityField.Gifu'), value: 1 },
                    { label: i18n.t('registerActivityField.Osaka'), value: 2 },
                    { label: i18n.t('registerActivityField.Tokyo'), value: 3 },
                ]}
                  onValueChange={(value) => console.log(value)}
                  style={pickerSelectStyles}
                  useNativeAndroidPickerStyle={false}
                  Icon={() => <Icon name="chevron-down" size={20} style={styles.iconStyle} color={colors.colorDisabled} />}
                />
                <TextWrapper textAlign='left' fontWeight="bold">
                  {i18n.t('registerActivityField.metropolitanArea')}
                  <TextWrapper color={colors.red}> ※</TextWrapper>
                </TextWrapper>
                <RNPickerSelect
                  placeholder={{}}
                  items={[
                    { label: i18n.t('registerActivityField.GifuCity'), value: 4 },
                    { label: i18n.t('registerActivityField.HozumiCity'), value: 5 },
                    { label: i18n.t('registerActivityField.NagoyaCity'), value: 6 },
                ]}
                  onValueChange={(value) => console.log(value)}
                  style={pickerSelectStyles}
                  useNativeAndroidPickerStyle={false}
                  Icon={() => <Icon name="chevron-down" size={20} style={styles.iconStyle} color={colors.colorDisabled} />}
                />
                <View style={styles.buttonAddAddress}>
                  <ButtonComponent
                    fontSize="22"
                    height="65"
                    backgroundColor={colors.red}
                    title={i18n.t('registerActivityField.addAddress')}
                  />
                </View>
              </View>
            </ScrollView>
          </View>
          <View style={styles.wrapperButton}>
            <ButtonComponent
              fontSize="25"
              height="45"
              width="100"
              backgroundColor={colors.lightBlue}
              title={i18n.t('resetPasswords.return')}
            />
            <View style={{ marginLeft: 50 }}>
              <ButtonComponent
                fontSize="25"
                height="45"
                width="100"
                backgroundColor={colors.lightBlue}
                title={i18n.t('registerItem.next')}
                onPress={() => navigation.navigate('CertificateUpload')}
              />
            </View>
          </View>
        </VerticalContainer>
      </>
    );
}

const pickerSelectStyles = StyleSheet.create({
    inputIOS: {
      fontSize: 14,
      paddingVertical: 5,
      paddingHorizontal: 10,
      backgroundColor: colors.white,
      borderRadius: 4,
      color: colors.black,
      paddingRight: 30,
      borderColor: colors.colorDisabled,
      borderWidth: 1,
      height: 30,
      marginTop: 10,
    },
    inputAndroid: {
      fontSize: 14,
      paddingHorizontal: 10,
      paddingVertical: 5,
      color: colors.black,
      paddingRight: 30,
      backgroundColor: colors.white,
      borderRadius: 4,
      height: 30,
      borderColor: colors.colorDisabled,
      borderWidth: 1,
      marginTop: 10,
    },
  });

export default RegisterActivityField;