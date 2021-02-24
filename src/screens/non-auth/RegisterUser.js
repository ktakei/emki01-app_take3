import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StatusBar,
  Platform,
  Keyboard,
  ScrollView,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview';
import CheckBox from 'react-native-check-box';
import { useDispatch, useSelector } from 'react-redux';
import { VerticalContainer, TextWrapper } from '../../styles/styledComponent';
import colors from '../../styles/colors';
import styles  from '../../styles/non-auth/registerUser';
import ButtonComponent from '../../components/ButtonComponent';
import StepIndicatorComponent from '../../styles/component/StepIndicatorComponent';
import i18n from '../../translations';
import Validator from '../../utils/validation';
import { asyncCheckEmailAction, registerUserLoadingAction } from '../../store/actions/createUserActions';
import InputText from '../../components/TextInput';
import LoadingComponent from '../../components/LoadingComponent';
import delay from '../../utils/delay';
import ModalTermsOfService from './ModalTermsOfService';

function RegisterUser () {
  const dispatch = useDispatch();
  const isLoading = useSelector((state) => state.createUser.isLoading);

  const [isSelected, setIsSelected] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const [checkPrecautions, setCheckPrecautions] = useState(false);
  const [modalPrecautions, setModalPrecautions] = useState(false);

  const [mailAddress, setMailAddress] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [validationErrors, setValidationErrors] = useState('');
  const [messageError, setMessageError] = useState('');

  let onSubmitting = false;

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
    await dispatch(registerUserLoadingAction(true));
    await delay(1500);
    Keyboard.dismiss();
    if (onSubmitting) {
      return;
    }
    onSubmitting = true;
    if (!isInvalid()) {
      onSubmitting = false;
      const data ={email: mailAddress, password, password_confirmation: confirmPassword};
      dispatch(asyncCheckEmailAction(data));
      setMessageError('');
    }
    await dispatch(registerUserLoadingAction(false));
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
        <LoadingComponent loading={isLoading} />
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
            <TextWrapper fontSize="16" textAlign="left" fontWeight="bold">
              {i18n.t('resetPasswords.mailAddress')} {' '}
              <Text style={styles.iconRequire}>
                ※
              </Text>
            </TextWrapper>
            <InputText
              autoCapitalize="none"
              value={mailAddress}
              onChangeText={text => setMailAddress(text.replace(/\s/g, ''))}
              error={validationErrors.mailAddress}
            />
            <TextWrapper fontSize="16" textAlign="left" fontWeight="bold">
              {i18n.t('registerUser.passwordRequired')} {' '}
              <Text style={styles.iconRequire}>
                ※
              </Text>
            </TextWrapper>
            <InputText
              secureTextEntry
              value={password}
              onChangeText={text => setPassword(text.replace(/\s/g, ''))}
              error={validationErrors.password}
            />
            <TextWrapper fontSize="16" textAlign="left" fontWeight="bold">
              {i18n.t('registerUser.passwordRequiredConfirm')} {' '}
              <Text style={styles.iconRequire}>
                ※
              </Text>
            </TextWrapper>
            <InputText
              secureTextEntry
              value={confirmPassword}
              onChangeText={text => setConfirmPassword(text.replace(/\s/g, ''))}
              error={validationErrors.confirmPassword ? validationErrors.confirmPassword : messageError}
            />
          </View>

          <View style={styles.checkboxContainer}>
            <CheckBox
              style={styles.marginRight_5}
              checkBoxColor={colors.lightBlue}
              onClick={() => setIsSelected(!isSelected)}
              isChecked={isSelected}
            />
            <TouchableOpacity
              style={styles.alignSelf_start}
              onPress={() => setModalVisible(true)}
            >
              <TextWrapper
                textDecorationLine="underline"
                marginTop={Platform.OS === 'ios' ? 5 : 2}
                color={colors.colorButtonBack}
              >{i18n.t('registerUser.acceptTheTermsOfUse')}
              </TextWrapper>
            </TouchableOpacity>
          </View>

          <View style={styles.checkboxContainer}>
            <CheckBox
              style={styles.marginRight_5}
              checkBoxColor={colors.lightBlue}
              onClick={() => setCheckPrecautions(!checkPrecautions)}
              isChecked={checkPrecautions}
            />
            <TouchableOpacity
              style={styles.alignSelf_start}
              onPress={() => setModalPrecautions(true)}
            >
              <TextWrapper
                textDecorationLine="underline"
                marginTop={Platform.OS === 'ios' ? 5 : 2}
                color={colors.colorButtonBack}
              >
                {i18n.t('registerUser.precautions')}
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
            backgroundColor={!isSelected || !checkPrecautions || isLoading ? colors.colorDisabled : colors.lightBlue}
            disabled={!isSelected || !checkPrecautions || isLoading}
          />
        </View>
      </View>

      <ModalTermsOfService
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
      />

      <Modal
        animationType="none"
        transparent
        visible={modalPrecautions}
      >
        <View style={styles.centeredView}>
          <View style={[styles.modalView, styles.height_40]}>
            <ScrollView>
              <Text style={styles.textTermsOfService}>
                {i18n.t('registerUser.precautions')}
              </Text>
              <Text>
                {'   '}①　営業許可書に記載されている営業所所在地と
                活動場情報が照合できない場合に、新規登録
                を拒否することがあります
                {'\n'}{'\n'}
                {'   '}②　登録頂いた活動場の「都道府県」イベントのみ
                閲覧できます。
              </Text>
            </ScrollView>

            <TouchableOpacity
              style={{ ...styles.openButton }}
              onPress={() => { setModalPrecautions(false) }}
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
