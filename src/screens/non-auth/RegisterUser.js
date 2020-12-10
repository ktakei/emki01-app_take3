import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StatusBar,
  Platform,
  Keyboard,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview';
import CheckBox from 'react-native-check-box';
import { useDispatch } from 'react-redux';
import { VerticalContainer, TextWrapper } from '../../styles/styledComponent';
import colors from '../../styles/colors';
import styles, { InputTextElement } from '../../styles/non-auth/registerUser';
import ButtonComponent from '../../components/ButtonComponent';
import StepIndicatorComponent from '../../styles/component/StepIndicatorComponent';
import i18n from '../../translations';
import Validator from '../../utils/validation';
import { asyncCheckEmailAction } from '../../store/actions/createUserActions';

function RegisterUser (props){
  const { navigation } = props;

  const [isSelected, setIsSelected] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [mailAddress, setMailAddress] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  let onSubmitting = false;
  const dispatch = useDispatch();

  const [validationErrors, setValidationErrors] = useState('');

  const [messageError, setMessageError] = useState('');

  const isInvalid = () => {
    let isError = false;
    const validationInputErrors = {};
    const errorEmail = Validator.isInvalidEmailResetPass(mailAddress);
    const errorPassword = Validator.isInvalidPassword(password);
    const errorConfirmPassword = Validator.isInvalidPasswordConfirm(password, confirmPassword);
    if (errorEmail) {
      validationInputErrors.mailAddress = errorEmail;
      isError = true;
    }
    if (errorPassword) {
      validationInputErrors.password = errorPassword;
      isError = true;
    }
    if (errorConfirmPassword) {
      validationInputErrors.confirmPassword = errorConfirmPassword;
      isError = true;
    }
    setValidationErrors(validationInputErrors);
    onSubmitting = false;

    return isError;
  };

  const onNextPress = async () => {
    Keyboard.dismiss();
    if (onSubmitting) {
      return;
    }
    onSubmitting = true;
    if (!isInvalid()) {
      if(!isSelected) {
        setMessageError(i18n.t('registerUser.pleaseCheckTermsUse'))
      } else {
        onSubmitting = false;
        const data ={email: mailAddress, password, password_confirmation: confirmPassword};
        dispatch(asyncCheckEmailAction(data));
        setMessageError('');
      }
    }
  };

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

        <VerticalContainer backgroundColor={colors.aquamarineBlue} style={styles.paddingHorizontal_15}>

          <View style={styles.wrapperSteps}>
            <StepIndicatorComponent
              currentPosition={0}
            />
          </View>

          <View>
            <TextWrapper fontSize={20} fontWeight="bold">{i18n.t('registerUser.accountRegistration')}</TextWrapper>
            <TextWrapper marginTop="20" color={colors.red} textAlign="left">
              ※ {i18n.t('registerUserInformation.isRequiredItem')}
            </TextWrapper>
            <TextWrapper fontSize="18" textAlign="left" fontWeight="bold">
              {i18n.t('resetPasswords.mailAddress')} {' '}
              <Text style={styles.iconRequire}>
                ※
              </Text>
            </TextWrapper>
            <InputTextElement
              autoCapitalize="none"
              value={mailAddress}
              onChangeText={text => setMailAddress(text.replace(/\s/g, ''))}
              borderColor={validationErrors.mailAddress ? colors.red : colors.colorDisabled}
            />
            {validationErrors.mailAddress ? (
              <Text style={styles.errorInput}>※{validationErrors.mailAddress}</Text>
            ) : null}
            <TextWrapper fontSize="18" textAlign="left" fontWeight="bold">
              {i18n.t('registerUser.passwordRequired')} {' '}
              <Text style={styles.iconRequire}>
                ※
              </Text>
            </TextWrapper>
            <InputTextElement
              secureTextEntry
              value={password}
              onChangeText={text => setPassword(text.replace(/\s/g, ''))}
              borderColor={validationErrors.password ? colors.red : colors.colorDisabled}
            />
            {validationErrors.password ? (
              <Text style={styles.errorInput}>※{validationErrors.password}</Text>
            ) : null}
            <TextWrapper fontSize="17.5" textAlign="left" fontWeight="bold">
              {i18n.t('registerUser.passwordRequiredConfirm')} {' '}
              <Text style={styles.iconRequire}>
                ※
              </Text>
            </TextWrapper>
            <InputTextElement
              secureTextEntry
              value={confirmPassword}
              onChangeText={text => setConfirmPassword(text.replace(/\s/g, ''))}
              borderColor={validationErrors.confirmPassword ? colors.red : colors.colorDisabled}
            />

            {messageError ? (
              <Text style={styles.errorInput}>※{messageError}</Text>
            ) : null}
            {validationErrors.confirmPassword ? (
              <Text style={styles.errorInput}>※{validationErrors.confirmPassword}</Text>
            ) : null}
          </View>

          <View style={styles.checkboxContainer}>
            <CheckBox
              style={{marginRight: 5}}
              checkBoxColor={colors.lightBlue}
              onClick={() => setIsSelected(!isSelected)}
              isChecked={isSelected}
            />
            <TouchableOpacity>
              <TextWrapper
                textDecorationLine="underline"
                marginTop={Platform.OS === 'ios' ? 5 : 2}
                color={colors.colorButtonBack}
              >{i18n.t('registerUser.acceptTheTermsOfUse')}
              </TextWrapper>
            </TouchableOpacity>
          </View>

        </VerticalContainer>
        <View style={styles.wrapperSteps} />
      </KeyboardAwareScrollView>

      <View style={styles.wrapperButton}>
        <View style={styles.alignItems_center}>
          <ButtonComponent
            fontSize="30"
            height="55"
            width="130"
            isArrowRight
            onPress={() => onNextPress()}
            title={i18n.t('registerItem.next')}
            backgroundColor={colors.lightBlue}
          />
        </View>
      </View>

      <Modal
        animationType="slide"
        transparent
        visible={modalVisible}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalText}>
              Lorem Ipsumは、印刷および植字業界の単なるダミーテキストです。
              Lorem Ipsumは、1500秒以来、業界標準のダミーテキストです。
              未知の印刷業者がタイプのギャレーを取り、それをスクランブルしてタイプの見本帳を作成したとき。
              それは5世紀を生き延びただけでなく、電子植字への飛躍も本質的に変わらずに残っています。
              1960年代に、Lorem Ipsumのパッセージを含むLetrasetシートがリリースされ、最近では、LoremIpsumのバージョンを含むAldusPageMakerなどのデスクトップパブリッシングソフトウェアで普及しました 。
            </Text>

            <TouchableOpacity
              style={{ ...styles.openButton }}
              onPress={() => { setModalVisible(false) }}
            >
              <Text style={styles.textStyle}>
                OK
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

export default RegisterUser;
