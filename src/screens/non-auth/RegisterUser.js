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

const authService = require('../../repositories/remote/service/authService');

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
      const res = await authService.checkEmail({email: mailAddress});
      console.log(res);
      if(res.status === 422 && res.type === 'seller') {
        setValidationErrors({mailAddress: "このメールは既に「出店場（場所提供者）」に登録しました。"});
      } else if (res.status === 422 && res.type === 'user'){
        setValidationErrors({mailAddress: "このメールアドレスは既に登録済みです"});
      } else {
        dispatch(asyncCheckEmailAction(data));
        setMessageError('');
      }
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

        <VerticalContainer style={styles.paddingHorizontal_10}>
          <View style={styles.wrapperSteps}>
            <StepIndicatorComponent
              currentPosition={0}
            />
          </View>

          <View style={styles.viewRegistration}>
            <Text style={styles.textRegistration}>
              {i18n.t('registerUser.accountRegistration')}
            </Text>
            <Text style={styles.textRequiredItem}>
              * {i18n.t('registerUserInformation.isRequiredItem')}
            </Text>
          </View>
        </VerticalContainer>

        <VerticalContainer backgroundColor={colors.lightYellow}>
          <>
            <View style={styles.viewItem}>
              <View style={styles.col_2_start}>
                <Text style={styles.textTitle}>{i18n.t('resetPasswords.mailAddress')}</Text>
                <Text style={styles.iconStart}>*</Text>
              </View>

              <View style={styles.viewInput}>
                <InputText
                  style={styles.stylesInput}
                  placeholder={i18n.t("searchEvent.pleaseEnter")}
                  placeholderTextColor={colors.placeholderDate}
                  autoCapitalize="none"
                  value={mailAddress}
                  onChangeText={text => setMailAddress(text.replace(/\s/g, ''))}
                  error={validationErrors.mailAddress}
                  removeText={() => setMailAddress('')}
                  textAlign='right'
                  keyboardType="email-address"
                />
              </View>
            </View>
          </>

          <>
            <View style={styles.viewItem}>
              <View style={styles.col_2_center}>
                <View style={styles.row}>
                  <Text style={styles.textTitle}>{i18n.t('registerUser.password')}</Text>
                  <Text style={styles.iconStart}>*</Text>
                </View>

                <Text style={[styles.textTitle, styles.fontSize_10]}>
                  {i18n.t('registerUser.passwordRequired')}
                </Text>
              </View>

              <View style={styles.viewInput}>
                <InputText
                  style={styles.stylesInput}
                  placeholder={i18n.t("searchEvent.pleaseEnter")}
                  placeholderTextColor={colors.placeholderDate}
                  autoCapitalize="none"
                  value={password}
                  onChangeText={text => setPassword(text.replace(/\s/g, ''))}
                  error={validationErrors.password}
                  removeText={() => setPassword('')}
                  textAlign='right'
                  // secureTextEntry
                />
              </View>
            </View>
          </>

          <>
            <View style={styles.viewItem}>
              <View style={styles.col_2_center}>
                <View style={styles.row}>
                  <Text style={styles.textTitle}>{i18n.t('registerUser.password')}</Text>
                  <Text style={styles.textCharacters}>{i18n.t('registerUser.forConfirmation')}</Text>
                  <Text style={styles.iconStart}>*</Text>
                </View>

                <Text style={[styles.textTitle, styles.fontSize_10]}>
                  {i18n.t('registerUser.passwordRequired')}
                </Text>
              </View>

              <View style={styles.viewInput}>
                <InputText
                  style={styles.stylesInput}
                  placeholder={i18n.t("searchEvent.pleaseEnter")}
                  placeholderTextColor={colors.placeholderDate}
                  autoCapitalize="none"
                  value={confirmPassword}
                  onChangeText={text => setConfirmPassword(text.replace(/\s/g, ''))}
                  error={validationErrors.confirmPassword ? validationErrors.confirmPassword : messageError}
                  removeText={() => setConfirmPassword('')}
                  textAlign='right'
                  // secureTextEntry
                />
              </View>
            </View>
          </>

          <View style={styles.paddingHorizontal_10}>
            <View style={styles.checkboxContainer}>
              <CheckBox
                style={styles.marginRight_5}
                checkBoxColor={colors.blurYellow}
                onClick={() => setIsSelected(!isSelected)}
                isChecked={isSelected}
                checkedCheckBoxColor={colors.yellowColor}
              />

              <TouchableOpacity
                style={styles.alignSelf_start}
                onPress={() => setModalVisible(true)}
              >
                <TextWrapper
                  textDecorationLine="underline"
                  marginTop={Platform.OS === 'ios' ? 5 : 2}
                  color={colors.lightPrimary}
                  fontWeight="bold"
                >
                  {i18n.t('registerUser.acceptTheTermsOfUse')}
                </TextWrapper>
              </TouchableOpacity>
            </View>

            <View style={styles.checkboxContainer}>
              <CheckBox
                style={styles.marginRight_5}
                checkBoxColor={colors.blurYellow}
                onClick={() => setCheckPrecautions(!checkPrecautions)}
                isChecked={checkPrecautions}
                checkedCheckBoxColor={colors.yellowColor}
              />

              <TouchableOpacity
                style={styles.alignSelf_start}
                onPress={() => setModalPrecautions(true)}
              >
                <TextWrapper
                  textDecorationLine="underline"
                  marginTop={Platform.OS === 'ios' ? 5 : 2}
                  color={colors.lightPrimary}
                  fontWeight="bold"
                >
                  {i18n.t('registerUser.iAgreeWithTheNotes')}
                </TextWrapper>
              </TouchableOpacity>
            </View>
          </View>

        </VerticalContainer>
        <View style={[styles.wrapperButton, styles.marginTop_70]}>
          <View style={styles.alignItems_center}>
            <ButtonComponent
              fontSize="18"
              height="60"
              paddingLeft="140"
              paddingRight="140"
              borderRadius="30"
              onPress={() => onNextPress()}
              title={i18n.t('registerItem.next')}
              backgroundColor={!isSelected || !checkPrecautions || isLoading ? colors.colorDisabled : colors.yellowColor}
              disabled={!isSelected || !checkPrecautions || isLoading}
            />
          </View>
        </View>
      </KeyboardAwareScrollView>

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
                {'   '}①　営業許可書に記載されている営業所所在地と活動場情報が照合できない場合に、新規登録を拒否することがあります。
                {'\n'}{'\n'}
                {'   '}②　登録頂いた活動場の「都道府県」イベントのみ閲覧できます。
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
