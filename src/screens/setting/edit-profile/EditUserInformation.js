/* eslint-disable radix */
/* eslint-disable no-nested-ternary, prefer-promise-reject-errors, array-callback-return */
import React, { useEffect, useState } from 'react';
import {
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview';
import RadioForm from 'react-native-simple-radio-button';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import RNPickerSelect from 'react-native-picker-select';
import CheckBox from 'react-native-check-box';
import moment from 'moment';
import { useDispatch, useSelector } from 'react-redux';
import AntDesign from 'react-native-vector-icons/AntDesign';
import i18n from '../../../translations';
import InputText from '../../../components/TextInput';
import colors from '../../../styles/colors';
import common from '../../../constants/common';
import { HorizontalContainer, TextWrapper, VerticalContainer } from '../../../styles/styledComponent';
import companyBusiness from '../../../constants/companyBusiness';
import { styles, InputTextElement } from '../../../styles/non-auth/registerUserInformation';
import { disableButtonEditAction, editDataStepOneAction } from '../../../store/actions/editProfileActions';

function EditUserInformation () {
  // step 2
  const dispatch = useDispatch();
  const dataStepOne = useSelector((state) => state.editProfileReducer.dataStepOne);
  const validationErrorsIndividual = useSelector((state) => state.editProfileReducer.errors);

  const [birthdayVisibility, setBirthdayVisibility] = useState(false);

  useEffect(() => {
    //
  }, []);

  const handleConfirmBirthday = (date) => {
    dispatch(disableButtonEditAction(true));
    setBirthdayVisibility(false);
    dispatch(editDataStepOneAction({
      // birthday: moment(date).format('YYYY/MM/DD'),
      birthday: new Date(date),
    }, 'birthday'))
  };

  const renderInformationRegister = () => (
    <>
      {dataStepOne.selectInformation === 0 ? (
        <>
          <>
            <View style={styles.viewItem}>
              <View style={styles.col_2_start}>
                <Text style={styles.textTitle}>
                  {i18n.t('registerUserInformation.name')}
                </Text>
                <Text style={styles.iconStart}>*</Text>
              </View>

              <View style={styles.viewInput}>
                <InputText
                  style={styles.stylesInput}
                  placeholder={i18n.t("searchEvent.pleaseEnter")}
                  placeholderTextColor={colors.placeholderDate}
                  autoCapitalize="none"
                  value={dataStepOne.name}
                  onChangeText={text => {
                    dispatch(disableButtonEditAction(true));
                    dispatch(editDataStepOneAction({
                      name: text,
                    }, 'name'));
                  }}
                  error={validationErrorsIndividual.name}
                  removeText={() => {
                    dispatch(disableButtonEditAction(true));
                    dispatch(editDataStepOneAction({
                      name: '',
                    }, 'name'));
                  }}
                  textAlign='right'
                />
              </View>
            </View>
          </>

          <>
            <View style={styles.viewItem}>
              <View style={styles.col_2_start}>
                <Text style={styles.textTitle}>
                  {i18n.t('registerUserInformation.furiName')}
                </Text>
                <Text style={styles.iconStart}>*</Text>
              </View>

              <View style={styles.viewInput}>
                <InputText
                  style={styles.stylesInput}
                  placeholder={i18n.t("searchEvent.pleaseEnter")}
                  placeholderTextColor={colors.placeholderDate}
                  autoCapitalize="none"
                  value={dataStepOne.frigana}
                  onChangeText={text => {
                    dispatch(disableButtonEditAction(true));
                    dispatch(editDataStepOneAction({
                      frigana: text,
                    }, 'furigana'));
                  }}
                  error={validationErrorsIndividual.frigana}
                  removeText={() => {
                    dispatch(disableButtonEditAction(true));
                    dispatch(editDataStepOneAction({
                      frigana: '',
                    }, 'furigana'));
                  }}
                  textAlign='right'
                />
              </View>
            </View>
          </>

          <>
            <View style={[styles.viewItem, styles.paddingVertical_15]}>
              <View style={styles.col_2_start}>
                <Text style={styles.textTitle}>
                  {i18n.t('registerUserInformation.mailAddress')}
                </Text>
                <Text style={styles.iconStart}>*</Text>
              </View>

              <View style={styles.col_3_center}>
                <Text style={styles.textEmail}>
                  {dataStepOne.email}
                </Text>
              </View>
            </View>
          </>

          <>
            <View style={styles.viewItem}>
              <View style={styles.col_2_start}>
                <Text style={styles.textTitle}>
                  {i18n.t('registerUserInformation.phoneNumber')}
                </Text>
                <Text style={styles.iconStart}>*</Text>
              </View>

              <View style={styles.viewInput}>
                <InputText
                  style={styles.stylesInput}
                  placeholder={i18n.t("searchEvent.pleaseEnter")}
                  placeholderTextColor={colors.placeholderDate}
                  autoCapitalize="none"
                  value={dataStepOne.phoneNumber}
                  keyboardType="phone-pad"
                  onChangeText={text => {
                    dispatch(disableButtonEditAction(true));
                    dispatch(editDataStepOneAction({
                      phoneNumber: text,
                    }, 'phone'));
                  }}
                  error={validationErrorsIndividual.phoneNumber}
                  removeText={() => {
                    dispatch(disableButtonEditAction(true));
                    dispatch(editDataStepOneAction({
                      phoneNumber: '',
                    }, 'phone'));
                  }}
                  textAlign='right'
                />
              </View>
            </View>
          </>

          <>
            <View style={[styles.viewItem, styles.paddingVertical_5]}>
              <View style={styles.col_2_start}>
                <Text style={styles.textTitle}>
                  {i18n.t('registerUserInformation.gender')}
                </Text>
                {/* <Text style={styles.iconStart}>*</Text> */}
              </View>

              <View style={styles.viewInput}>
                <RadioForm
                  style={styles.styleRadio}
                  buttonSize={10}
                  selectedButtonColor={colors.yellowColor}
                  selectedLabelColor={colors.yellowColor}
                  labelStyle={styles.labelGender}
                  buttonColor={colors.labelColorGrey}
                  labelColor={colors.labelColorGrey}
                  radio_props={common.genderData}
                  initial={parseInt(dataStepOne.gender)}
                  formHorizontal
                  labelHorizontal
                  onPress={item => {
                    dispatch(disableButtonEditAction(true));
                    dispatch(editDataStepOneAction({
                      gender: item,
                    }, 'gender'));
                  }}
                />
              </View>
            </View>
          </>

          <>
            <View style={[styles.viewItem, styles.paddingVertical_10]}>
              <View style={styles.col_2_start}>
                <Text style={styles.textTitle}>
                  {i18n.t("registerUserInformation.birthday")}
                </Text>
                {/* <Text style={styles.iconStart}>*</Text> */}
              </View>

              <View style={[styles.viewInput, styles.paddingBottom_0 ]}>
                <View style={styles.col_1}>
                  {dataStepOne.birthday === null ? (
                    <TouchableOpacity
                      style={[styles.placeholderDate, styles.paddingVertical_10, styles.marginRight_10]}
                      activeOpacity={0.8}
                      onPress={() => {
                        setBirthdayVisibility(true);
                        dispatch(editDataStepOneAction({ birthday: new Date()}, 'birthday'));
                      }}
                    >
                      <Text style={styles.placeholderDateText}>
                        {i18n.t("searchEvent.pleaseSelectADateAndTime")}
                      </Text>
                    </TouchableOpacity>
                  ) : (
                    <View style={styles.viewDate}>
                      <TouchableOpacity activeOpacity={0.8} onPress={() => setBirthdayVisibility(true)}>
                        <Text style={styles.colorDateText}>{moment(dataStepOne.birthday).format('YYYY/MM/DD')}</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.buttonRemove}
                        onPress={() => {
                          dispatch(disableButtonEditAction(true));
                          dispatch(editDataStepOneAction({ birthday: null }, 'birthday'));
                        }}
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                      >
                        <AntDesign name="closecircle" color={colors.blurYellow} size={20} />
                      </TouchableOpacity>
                    </View>
                  )}
                </View>

                <DateTimePickerModal
                  date={new Date(dataStepOne.birthday)}
                  maximumDate={new Date()}
                  isVisible={birthdayVisibility}
                  mode="date"
                  format="YYYY/MM/DD"
                  onConfirm={handleConfirmBirthday}
                  onCancel={() => setBirthdayVisibility(false)}
                  cancelTextIOS={i18n.t('common.cancel')}
                  confirmTextIOS={i18n.t('common.confirm')}
                  locale="ja"
                  headerTextIOS={i18n.t('common.pickerADate')}
                />
              </View>
            </View>
          </>

          <>
            <View style={styles.viewItem}>
              <View style={styles.col_2_start}>
                <Text style={styles.textTitle}>
                  {i18n.t('registerUserInformation.streetAddress')}
                </Text>
                <Text style={styles.iconStart}>*</Text>
              </View>

              <View style={styles.viewInput}>
                <InputText
                  style={styles.stylesInput}
                  placeholder={i18n.t("searchEvent.pleaseEnter")}
                  placeholderTextColor={colors.placeholderDate}
                  autoCapitalize="none"
                  value={dataStepOne.streetAddress}
                  onChangeText={text => {
                    dispatch(disableButtonEditAction(true));
                    dispatch(editDataStepOneAction({
                      streetAddress: text,
                    }, 'address'));
                  }}
                  removeText={() => {
                    dispatch(disableButtonEditAction(true));
                    dispatch(editDataStepOneAction({
                      streetAddress: '',
                    }, 'address'));
                  }}
                  textAlign='right'
                  error={validationErrorsIndividual.streetAddress}
                />
              </View>
            </View>
          </>

          <>
            <View style={[styles.viewItem, styles.paddingVertical_10]}>
              <View style={styles.col_2_start}>
                <Text style={styles.textTitle}>
                  {i18n.t('registerUserInformation.currentOccupation')}
                </Text>
                <Text style={styles.iconStart}>*</Text>
              </View>

              <View style={styles.viewSelectPicker}>
                <RNPickerSelect
                  placeholder={{
                    label: i18n.t('registerUserInformation.pleaseSelect'),
                    value: null,
                  }}
                  items={common.mainBusiness}
                  onValueChange={(value) => {
                    dispatch(disableButtonEditAction(true));
                    dispatch(editDataStepOneAction({
                      mainBusiness: value,
                    }, 'mainBusiness'));
                  }}
                  value={dataStepOne.mainBusiness}
                  touchableWrapperProps={{
                    accessible: true,
                    accessibilityLabel: 'Favorite sport',
                    accessibilityHint: 'Double tap to select an option.',
                    accessibilityRole: "combobox",
                  }}
                >
                  {dataStepOne.mainBusiness === null ? (
                    <View style={styles.viewDate}>
                      <Text style={styles.placeholderDateText}>
                        {i18n.t("registerUserInformation.pleaseSelect")}
                      </Text>
                    </View>
                  ) : (
                    <View style={styles.viewDate}>
                      <Text numberOfLines={1} style={styles.colorDropdownText}>{dataStepOne.mainBusiness}</Text>
                    </View>
                  )}
                </RNPickerSelect>
                {validationErrorsIndividual.currentOccupation ? (
                  <TextWrapper
                    marginTop="6"
                    fontSize="10"
                    color={colors.red}
                    textAlign="right"
                    fontWeight="normal"
                  >
                    {validationErrorsIndividual.currentOccupation}
                  </TextWrapper>
                ) : null}
              </View>
            </View>
          </>
        </>
      ) : (
        <>
          <>
            <View style={styles.viewItem}>
              <View style={styles.col_2_start}>
                <Text style={styles.textTitle}>
                  {i18n.t('registerUserInformation.company_name')}
                </Text>
                <Text style={styles.iconStart}>*</Text>
              </View>

              <View style={styles.viewInput}>
                <InputText
                  style={styles.stylesInput}
                  placeholder={i18n.t("searchEvent.pleaseEnter")}
                  placeholderTextColor={colors.placeholderDate}
                  autoCapitalize="none"
                  value={dataStepOne.companyName}
                  onChangeText={text => {
                    dispatch(disableButtonEditAction(true));
                    dispatch(editDataStepOneAction({
                      companyName: text,
                    }, 'company_name'));
                  }}
                  error={validationErrorsIndividual.companyName}
                  removeText={() => {
                    dispatch(disableButtonEditAction(true));
                    dispatch(editDataStepOneAction({
                      companyName: '',
                    }, 'company_name'));
                  }}
                  textAlign='right'
                />
              </View>
            </View>
          </>

          <>
            <View style={styles.viewItem}>
              <View style={styles.col_2_start}>
                <Text style={styles.textTitle}>
                  {i18n.t('registerUserInformation.representative_name')}
                </Text>
                <Text style={styles.iconStart}>*</Text>
              </View>

              <View style={styles.viewInput}>
                <InputText
                  style={styles.stylesInput}
                  placeholder={i18n.t("searchEvent.pleaseEnter")}
                  placeholderTextColor={colors.placeholderDate}
                  autoCapitalize="none"
                  value={dataStepOne.representativeName}
                  onChangeText={text => {
                    dispatch(disableButtonEditAction(true));
                    dispatch(editDataStepOneAction({
                      representativeName: text,
                    }, 'representative_name'));
                  }}
                  error={validationErrorsIndividual.representativeName}
                  removeText={() => {
                    dispatch(disableButtonEditAction(true));
                    dispatch(editDataStepOneAction({
                      representativeName: '',
                    }, 'representative_name'));
                  }}
                  textAlign='right'
                />
              </View>
            </View>
          </>

          <>
            <View style={styles.viewItem}>
              <View style={styles.col_2_start}>
                <Text style={styles.textTitle}>
                  {i18n.t('registerUserInformation.representative_furi_name')}
                </Text>
                <Text style={styles.iconStart}>*</Text>
              </View>

              <View style={styles.viewInput}>
                <InputText
                  style={styles.stylesInput}
                  placeholder={i18n.t("searchEvent.pleaseEnter")}
                  placeholderTextColor={colors.placeholderDate}
                  autoCapitalize="none"
                  value={dataStepOne.representativeNameFrigana}
                  onChangeText={text => {
                    dispatch(disableButtonEditAction(true));
                    dispatch(editDataStepOneAction({
                      representativeNameFrigana: text,
                    }, 'representative_name_furigana'));
                  }}
                  error={validationErrorsIndividual.representativeNameFrigana}
                  removeText={() => {
                    dispatch(disableButtonEditAction(true));
                    dispatch(editDataStepOneAction({
                      representativeNameFrigana: '',
                    }, 'representative_name_furigana'));
                  }}
                  textAlign='right'
                />
              </View>
            </View>
          </>

          <>
            <View style={styles.viewItem}>
              <View style={styles.col_2_start}>
                <Text style={styles.textTitle}>
                  {i18n.t('registerUserInformation.streetAddress')}
                </Text>
                <Text style={styles.iconStart}>*</Text>
              </View>

              <View style={styles.viewInput}>
                <InputText
                  style={styles.stylesInput}
                  placeholder={i18n.t("searchEvent.pleaseEnter")}
                  placeholderTextColor={colors.placeholderDate}
                  autoCapitalize="none"
                  value={dataStepOne.streetAddress}
                  onChangeText={text => {
                    dispatch(disableButtonEditAction(true));
                    dispatch(editDataStepOneAction({
                      streetAddress: text,
                    }, 'address'));
                  }}
                  error={validationErrorsIndividual.streetAddress}
                  removeText={() => {
                    dispatch(disableButtonEditAction(true));
                    dispatch(editDataStepOneAction({
                      streetAddress: '',
                    }, 'address'));
                  }}
                  textAlign='right'
                />
              </View>
            </View>
          </>

          <>
            <View style={styles.viewItem}>
              <View style={styles.col_2_start}>
                <Text style={styles.textTitle}>
                  {i18n.t('registerUserInformation.representative_phone')}
                </Text>
                <Text style={styles.iconStart}>*</Text>
              </View>

              <View style={styles.viewInput}>
                <InputText
                  style={styles.stylesInput}
                  placeholder={i18n.t("searchEvent.pleaseEnter")}
                  placeholderTextColor={colors.placeholderDate}
                  autoCapitalize="none"
                  keyboardType="phone-pad"
                  value={dataStepOne.representativePhone}
                  onChangeText={text => {
                    dispatch(disableButtonEditAction(true));
                    dispatch(editDataStepOneAction({
                      representativePhone: text,
                    }, 'representative_phone_number'));
                  }}
                  error={validationErrorsIndividual.representativePhone}
                  removeText={() => {
                    dispatch(disableButtonEditAction(true));
                    dispatch(editDataStepOneAction({
                      representativePhone: '',
                    }, 'representative_phone_number'));
                  }}
                  textAlign='right'
                />
              </View>
            </View>
          </>

          <>
            <View style={styles.viewItem}>
              <View style={styles.col_2_start}>
                <Text style={styles.textTitle}>
                  {i18n.t('registerUserInformation.person_in_charge_name')}
                </Text>
                <Text style={styles.iconStart}>*</Text>
              </View>

              <View style={styles.viewInput}>
                <InputText
                  style={styles.stylesInput}
                  placeholder={i18n.t("searchEvent.pleaseEnter")}
                  placeholderTextColor={colors.placeholderDate}
                  autoCapitalize="none"
                  value={dataStepOne.personChargeName}
                  onChangeText={text => {
                    dispatch(disableButtonEditAction(true));
                    dispatch(editDataStepOneAction({
                      personChargeName: text,
                    }, 'curator'));
                  }}
                  error={validationErrorsIndividual.personChargeName}
                  removeText={() => {
                    dispatch(disableButtonEditAction(true));
                    dispatch(editDataStepOneAction({
                      personChargeName: '',
                    }, 'curator'));
                  }}
                  textAlign='right'
                />
              </View>
            </View>
          </>

          <>
            <View style={styles.viewItem}>
              <View style={styles.col_2_start}>
                <Text style={styles.textTitle}>
                  {i18n.t('registerUserInformation.person_in_charge_furi_name')}
                </Text>
                <Text style={styles.iconStart}>*</Text>
              </View>

              <View style={styles.viewInput}>
                <InputText
                  style={styles.stylesInput}
                  placeholder={i18n.t("searchEvent.pleaseEnter")}
                  placeholderTextColor={colors.placeholderDate}
                  autoCapitalize="none"
                  value={dataStepOne.personChargeFrigana}
                  onChangeText={text => {
                    dispatch(disableButtonEditAction(true));
                    dispatch(editDataStepOneAction({
                      personChargeFrigana: text,
                    }, 'curator_furigana'));
                  }}
                  error={validationErrorsIndividual.personChargeFrigana}
                  removeText={() => {
                    dispatch(disableButtonEditAction(true));
                    dispatch(editDataStepOneAction({
                      personChargeFrigana: '',
                    }, 'curator_furigana'));
                  }}
                  textAlign='right'
                />
              </View>
            </View>
          </>

          <>
            <View style={styles.viewItem}>
              <View style={styles.justifyContent_center}>
                <View style={[styles.row, styles.alignItems_center]}>
                  <Text style={styles.textTitle}>
                    {i18n.t('registerUserInformation.contact_phone')}
                  </Text>
                  <Text style={styles.iconStart}>*</Text>
                </View>
                <View>
                  <Text style={[styles.textTitle]}>
                    {i18n.t('registerUserInformation.Portable')}
                  </Text>
                </View>
              </View>

              <View style={styles.viewInput}>
                <InputText
                  style={styles.stylesInput}
                  placeholder={i18n.t("searchEvent.pleaseEnter")}
                  placeholderTextColor={colors.placeholderDate}
                  autoCapitalize="none"
                  keyboardType="phone-pad"
                  value={dataStepOne.personChargePhone}
                  onChangeText={text => {
                    dispatch(disableButtonEditAction(true));
                    dispatch(editDataStepOneAction({
                      personChargePhone: text,
                    }, 'landline_number'));
                  }}
                  error={validationErrorsIndividual.personChargePhone}
                  removeText={() => {
                    dispatch(disableButtonEditAction(true));
                    dispatch(editDataStepOneAction({
                      personChargePhone: '',
                    }, 'landline_number'));
                  }}
                  textAlign='right'
                />
              </View>
            </View>
          </>

          <>
            <View style={[styles.viewItem, styles.paddingVertical_15]}>
              <View style={styles.col_2_start}>
                <Text style={styles.textTitle}>
                  {i18n.t('registerUserInformation.mailAddress')}
                </Text>
                <Text style={styles.iconStart}>*</Text>
              </View>

              <View style={styles.col_3_center}>
                <Text style={styles.textEmail}>
                  {dataStepOne.email}
                </Text>
              </View>
            </View>
          </>

          <>
            <View style={[styles.viewItem, styles.paddingVertical_10]}>
              <View style={styles.col_2_start}>
                <Text style={styles.textTitle}>
                  {i18n.t('registerUserInformation.occupation')}
                </Text>
                <Text style={styles.iconStart}>*</Text>
              </View>

              <View style={styles.viewSelectPicker}>
                <RNPickerSelect
                  placeholder={{
                    label: i18n.t('registerUserInformation.pleaseSelect'),
                    value: null,
                  }}
                  items={companyBusiness}
                  onValueChange={(value) => {
                    dispatch(disableButtonEditAction(true));
                    dispatch(editDataStepOneAction({
                      currentOccupation: value,
                    }, 'currentOccupation'));
                  }}
                  value={dataStepOne.currentOccupation}
                  touchableWrapperProps={{
                    accessible: true,
                    accessibilityLabel: 'Favorite sport',
                    accessibilityHint: 'Double tap to select an option.',
                    accessibilityRole: "combobox",
                  }}
                >
                  {dataStepOne.currentOccupation === null ? (
                    <View style={styles.viewDate}>
                      <Text style={styles.placeholderDateText}>
                        {i18n.t("registerUserInformation.pleaseSelect")}
                      </Text>
                    </View>
                  ) : (
                    <View style={styles.viewDate}>
                      <Text numberOfLines={1} style={styles.colorDropdownText}>{dataStepOne.currentOccupation}</Text>
                    </View>
                  )}
                </RNPickerSelect>
                {validationErrorsIndividual.mainBusiness ? (
                  <TextWrapper
                    marginTop="6"
                    fontSize="10"
                    color={colors.red}
                    textAlign="right"
                    fontWeight="normal"
                  >
                    {validationErrorsIndividual.mainBusiness}
                  </TextWrapper>
                ) : null}
              </View>
            </View>
          </>
        </>
      )}

      <HorizontalContainer
        style={[styles.wrapperItemInformation, styles.marginBottom_15, styles.marginLeft_10]}
        backgroundColor={colors.lightYellow}
      >
        <TextWrapper fontSize="16" fontWeight="bold" marginTop="0" color={colors.darkGrey}>
          {i18n.t('registerUserInformation.aboutStoreOpeningExperience')}
        </TextWrapper>
      </HorizontalContainer>

      <>
        <View style={[styles.viewItem, styles.paddingVertical_10]}>
          <View style={styles.col_2_start}>
            <Text style={styles.textTitle}>
              {i18n.t('registerUserInformation.numberOfStoreOpenings')}
            </Text>
          </View>

          <View style={styles.viewSelectPicker}>
            <RNPickerSelect
              placeholder={{
                label: i18n.t('registerUserInformation.pleaseSelect'),
                value: null,
              }}
              items={common.annualIncomeInformation}
              onValueChange={(value) => {
                dispatch(editDataStepOneAction({
                  numberJoin: value,
                }, 'numberJoin'))
                dispatch(disableButtonEditAction(true))
              }}
              value={dataStepOne.numberJoin}
              touchableWrapperProps={{
                accessible: true,
                accessibilityLabel: 'Favorite sport',
                accessibilityHint: 'Double tap to select an option.',
                accessibilityRole: "combobox",
              }}
            >
              {dataStepOne.numberJoin === null ? (
                <View style={styles.viewDate}>
                  <Text style={styles.placeholderDateText}>
                    {i18n.t("registerUserInformation.pleaseSelect")}
                  </Text>
                </View>
                  ) : (
                    <View style={styles.viewDate}>
                      <Text numberOfLines={1} style={styles.colorDropdownText}>{dataStepOne.numberJoin}</Text>
                    </View>
                  )}
            </RNPickerSelect>
          </View>
        </View>
      </>

      <>
        <View style={styles.viewItem}>
          <View style={styles.col_2_start}>
            <Text style={styles.textTitle}>
              {i18n.t('registerUserInformation.detailedInformationOnStoreOpenings')}
            </Text>
          </View>

          <View style={styles.viewInput}>
            <InputText
              style={styles.stylesInput}
              placeholder={i18n.t("searchEvent.pleaseEnter")}
              placeholderTextColor={colors.placeholderDate}
              autoCapitalize="none"
              value={dataStepOne.storeDescription === null ? '' : dataStepOne.storeDescription}
              onChangeText={text => {
                dispatch(disableButtonEditAction(true));
                dispatch(editDataStepOneAction({
                  storeDescription: text,
                }, 'store_description'));
              }}
              removeText={() => {
                dispatch(disableButtonEditAction(true));
                dispatch(editDataStepOneAction({
                  storeDescription: '',
                }, 'store_description'));
              }}
              textAlign='right'
            />
          </View>
        </View>
      </>

      <HorizontalContainer
        style={[styles.wrapperItemInformation, styles.marginBottom_15, styles.marginLeft_10]}
        backgroundColor={colors.lightYellow}
      >
        <TextWrapper fontSize="16" fontWeight="bold" marginTop="0" color={colors.darkGrey}>
          {i18n.t('registerUserInformation.questionOpenAStore')}
        </TextWrapper>
      </HorizontalContainer>

      <View style={styles.checkboxContainer}>
        <View style={styles.col_1_row}>
          <View style={styles.col_1_row}>
            <HorizontalContainer style={styles.wrapperCheckbox} backgroundColor={colors.white}>
              <CheckBox
                onClick={() => {
                  dispatch(disableButtonEditAction(true));
                  dispatch(editDataStepOneAction({
                    sns: !dataStepOne.sns,
                  }, 'sns'));
                }}
                isChecked={dataStepOne.sns}
                checkBoxColor={colors.blurYellow}
                checkedCheckBoxColor={colors.yellowColor}
              />
              <TextWrapper fontSize="14" marginTop="4">
                {i18n.t('registerUserInformation.SNS')}
              </TextWrapper>
            </HorizontalContainer>
          </View>
          <View style={styles.col_1_row}>
            <HorizontalContainer style={styles.wrapperCheckbox} backgroundColor={colors.white}>
              <CheckBox
                onClick={() => {
                  dispatch(disableButtonEditAction(true));
                  dispatch(editDataStepOneAction({
                    signboard: !dataStepOne.signboard,
                  }, 'signboard'));
                }}
                isChecked={dataStepOne.signboard}
                checkBoxColor={colors.blurYellow}
                checkedCheckBoxColor={colors.yellowColor}
              />
              <TextWrapper fontSize="14" marginTop="5">
                {i18n.t('registerUserInformation.Signboard')}
              </TextWrapper>
            </HorizontalContainer>
          </View>
        </View>

        <View style={styles.col_1_row}>
          <View style={styles.col_1_row}>
            <HorizontalContainer style={styles.wrapperCheckbox} backgroundColor={colors.white}>
              <CheckBox
                onClick={() => {
                  dispatch(disableButtonEditAction(true));
                  dispatch(editDataStepOneAction({
                    acquaintances: !dataStepOne.acquaintances,
                  }, 'acquaintances'));
                }}
                isChecked={dataStepOne.acquaintances}
                checkBoxColor={colors.blurYellow}
                checkedCheckBoxColor={colors.yellowColor}
              />
              <TextWrapper fontSize="14" marginTop="5">
                {i18n.t('registerUserInformation.FamilyFriendsAcquaintances')}
              </TextWrapper>
            </HorizontalContainer>
          </View>
          <View style={styles.col_1_row}>
            <HorizontalContainer style={styles.wrapperCheckbox} backgroundColor={colors.white}>
              <CheckBox
                onClick={() => {
                  dispatch(disableButtonEditAction(true));
                  dispatch(editDataStepOneAction({
                    relationship: !dataStepOne.relationship,
                  }, 'relationship'));
                }}
                isChecked={dataStepOne.relationship}
                checkBoxColor={colors.blurYellow}
                checkedCheckBoxColor={colors.yellowColor}
              />
              <TextWrapper fontSize="14" marginTop="5">
                {i18n.t('registerUserInformation.flyer')}
              </TextWrapper>
            </HorizontalContainer>
          </View>
        </View>

        <HorizontalContainer style={styles.wrapperItemInformation} backgroundColor={colors.white}>
          <View style={styles.other_row}>
            <CheckBox
              onClick={() => {
                dispatch(disableButtonEditAction(true));
                dispatch(editDataStepOneAction({
                  other: !dataStepOne.other,
                }, 'other'));
              }}
              isChecked={dataStepOne.other}
              checkBoxColor={colors.blurYellow}
              checkedCheckBoxColor={colors.yellowColor}
            />
            <TextWrapper fontSize="14" marginTop="2">
              {i18n.t('registerUserInformation.Other')}
            </TextWrapper>
          </View>
          <InputTextElement
            width="65%"
            marginTop="0"
            fontSize="12"
            editable={dataStepOne.other}
            backgroundColor={dataStepOne.other ? colors.white : colors.colorDisabled}
            onChangeText={text => {
              dispatch(disableButtonEditAction(true));
              dispatch(editDataStepOneAction({
                otherInput: text,
              }, 'otherInput'));
            }}
            value={dataStepOne.otherInput}
            placeholder={i18n.t('registerUserInformation.EntryField')}
            borderColor={dataStepOne.selectInformation === 0 ?
              (validationErrorsIndividual.otherInput ? colors.red : colors.colorDisabled) :
              (validationErrorsIndividual.other ? colors.red : colors.colorDisabled)
            }
          />
        </HorizontalContainer>
        {validationErrorsIndividual.otherInput ? (
          <TextWrapper
            marginTop="6"
            fontSize="10"
            color={colors.red}
            textAlign="right"
            fontWeight="normal"
          >
            {validationErrorsIndividual.otherInput}
          </TextWrapper>
        ) : null}

        {validationErrorsIndividual.other ? (
          <TextWrapper
            marginTop="6"
            fontSize="10"
            color={colors.red}
            textAlign="right"
            fontWeight="normal"
          >
            {validationErrorsIndividual.other}
          </TextWrapper>
        ) : null}
      </View>

      <HorizontalContainer
        style={[styles.wrapperItemInformation, styles.marginBottom_5, styles.marginLeft_10]}
        backgroundColor={colors.lightYellow}
      >
        <TextWrapper fontSize="16" fontWeight="bold" marginTop="0" color={colors.darkGrey}>
          {i18n.t('registerUserInformation.pRAboutProductsForSale')}
        </TextWrapper>
      </HorizontalContainer>

      <View style={styles.paddingHorizontal_10}>
        <InputText
          placeholder={i18n.t('registerUserInformation.pleaseExplainTheProduct')}
          placeholderTextColor={colors.placeholderDate}
          onChangeText={text => {
            dispatch(disableButtonEditAction(true));
            dispatch(editDataStepOneAction({
              PRAboutProducts: text,
            }, 'pro_product'));
          }}
          value={dataStepOne.PRAboutProducts === null ? '' : dataStepOne.PRAboutProducts}
          error={validationErrorsIndividual.PRAboutProducts || validationErrorsIndividual.PRAboutProducts}
          style={[styles.stylesInput, styles.height_150]}
          autoCapitalize="none"
          removeText={() => {
            dispatch(disableButtonEditAction(true));
            dispatch(editDataStepOneAction({
              PRAboutProducts: '',
            }, 'pro_product'));
          }}
          multiline
          numberOfLines={10}
        />
      </View>
    </>
  )

  return (
    <>
      <KeyboardAwareScrollView
        style={styles.container}
        scrollEnabled
        enableOnAndroid
        enableAutomaticScroll
        showsVerticalScrollIndicator={false}
      >
        <>
          <VerticalContainer backgroundColor={colors.lightYellow}>

            {renderInformationRegister()}

          </VerticalContainer>
        </>
      </KeyboardAwareScrollView>
    </>
  );
}

export default EditUserInformation;
