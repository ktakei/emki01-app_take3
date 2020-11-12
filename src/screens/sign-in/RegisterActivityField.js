import React, { useEffect, useState } from 'react';
import {
  View,
  StatusBar,
  StyleSheet,
  ScrollView,
} from 'react-native';
import RNPickerSelect from 'react-native-picker-select';
import Icon from 'react-native-vector-icons/FontAwesome';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview';
import { VerticalContainer, TextWrapper } from '../../styles/styledComponent';
import colors from '../../styles/colors';
import styles, {InputTextElement} from '../../styles/sign-in/registerActivityField';
import ButtonComponent from '../../components/ButtonComponent';
import StepIndicatorComponent from '../../styles/component/StepIndicatorComponent';
import i18n from '../../translations';

function RegisterActivityField(props){
  const { navigation } = props;
  const [selectIndividual, setSelectIndividual] = useState(props.route.params.individual);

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
                  currentPosition={3}
                />
              </View>
              <TextWrapper marginTop="0" fontSize={25} fontWeight="bold">{i18n.t('registerActivityField.registerActivityField')}</TextWrapper>
            </View>
            <View style={styles.wrapperItemContainer}>
              <View style={styles.wrapperMessage}>
                <TextWrapper textAlign='left' marginTop="0" fontSize="18" fontWeight="bold">
                  {i18n.t('registerActivityField.ActivityFieldInformationRegistration')}
                </TextWrapper>
                <TextWrapper textAlign='left' marginTop="10" color={colors.red}>
                  ※ {i18n.t('registerActivityField.requiredItem')}
                </TextWrapper>
                <>
                  <TextWrapper marginTop='15' color={colors.lightBlue} fontSize='16' textAlign='left' fontWeight="bold">
                    {i18n.t('registerActivityField.address')} 1
                  </TextWrapper>
                  <TextWrapper marginTop='20' textAlign='left' fontWeight="bold">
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
                </>
                <View style={styles.buttonAddAddress}>
                  <ButtonComponent
                    fontSize="30"
                    height="55"
                    backgroundColor={colors.red}
                    title={i18n.t('registerActivityField.addAddress')}
                  />
                </View>
              </View>
            </View>
          </VerticalContainer>
        </KeyboardAwareScrollView>
        <View style={styles.wrapperButton}>
          <View style={styles.alignItems_center}>
            <ButtonComponent
              fontSize="30"
              height="55"
              width="130"
              isArrowRight
              backgroundColor={colors.lightBlue}
              title={i18n.t('registerItem.next')}
              onPress={() => navigation.navigate('CertificateUpload', {
                selectIndividual
              })}
            />
          </View>
        </View>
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
