/* eslint-disable no-nested-ternary, prefer-promise-reject-errors, array-callback-return */
import React, { useEffect, useState } from 'react';
import {
  Keyboard,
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
import i18n from '../../../translations';
import InputText from '../../../components/TextInput';
import colors from '../../../styles/colors';
import common from '../../../constants/common';
import { HorizontalContainer, TextWrapper, VerticalContainer } from '../../../styles/styledComponent';
import companyBusiness from '../../../constants/companyBusiness';
import { styles, InputTextElement } from '../../../styles/non-auth/registerUserInformation';
import { stylesSelect, stylesSelectError } from '../../non-auth/RegisterUserInformation';

const currentDate = moment()
  .utcOffset('+08:00')
  .format('YYYY/MM/DD');

function EditUserInformation ({ route, navigation }) {
  // step 2
  const dispatch = useDispatch();
  const user = useSelector((state) => state.editProfileReducer.user);

  const [selectIndividual] = useState(user?.info?.user_type);

  const [birthdayVisibility, setBirthdayVisibility] = useState(false);
  const [name, setName] = useState(user?.name);
  const [furiName, setFuriName] = useState(user?.info?.furigana);
  const [phone, setPhone] = useState(user?.phone);
  const [selectGender, setSelectGender] = useState(user?.info?.gender);
  const [birthday, setBirthday] = useState(user?.info?.birthday);
  const [streetAddress, setStreetAddress] = useState(user?.info?.address);
  const [selectBusiness, setSelectBusiness] = useState(parseInt(user?.info?.occupation));

  const [companyName, setCompanyName] = useState(user?.info?.company_name);
  const [representativeName, setRepresentativeName] = useState(user?.info?.representative_name);
  const [representativeFuriName, setRepresentativeFuriName] = useState(user?.info?.representative_name_furigana);
  const [representativePhone, setRepresentativePhone] = useState(user?.info?.representative_phone_number);
  const [curator, setCurator] = useState(user?.info?.curator);
  const [curatorFurigana, setCuratorFurigana] = useState(user?.info?.curator_furigana);
  const [landlineNumber, setLandlineNumber] = useState(user?.info?.landline_number);
  const [selectCompany, setSelectCompany] = useState(parseInt(user?.info?.occupation));

  const [sns, setSns] = useState(user?.info?.type_know[1]);
  const [signboard, setSignboard] = useState(user?.info?.type_know[2]);
  const [acquaintances, setAcquaintances] = useState(user?.info?.type_know[3]);
  const [relationship, setRelationship] = useState(user?.info?.type_know[4]);
  const [other, setOther] = useState(user?.info?.type_know[5]);

  const [openStoreTime, setOpenStoreTime] = useState(null);
  const [storeDesc, setStoreDesc] = useState(user?.info?.store_description);
  const [typeKnowOther, setTypeKnowOther] = useState(user?.info?.type_know_other);
  const [prProduct, setPrProduct] = useState(user?.info?.pro_product);

  const [validationErrorsIndividual, setValidationErrorsIndividual] = useState('');
  const [validationErrorsCorporation, setValidationErrorsCorporation] = useState('');

  useEffect(() => {
    //
  }, []);


  const handleConfirmBirthday = (date) => {
    setBirthdayVisibility(false);
    setBirthday(moment(date).format('YYYY/MM/DD'))
  };

  const renderInformationRegister = () => (
    <>
      {user?.info?.user_type === 0 ? (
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
                  value={user?.name}
                  onChangeText={setName}
                  error={validationErrorsIndividual.name}
                  removeText={() => setName('')}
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
                  value={user?.info?.furigana}
                  onChangeText={setFuriName}
                  error={validationErrorsIndividual.furiName}
                  removeText={() => setFuriName('')}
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
                  {user?.email}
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
                  value={user?.phone}
                  keyboardType="phone-pad"
                  onChangeText={setPhone}
                  error={validationErrorsIndividual.phone}
                  removeText={() => setPhone('')}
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
                <Text style={styles.iconStart}>*</Text>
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
                  initial={parseInt(user?.info?.gender)}
                  formHorizontal
                  labelHorizontal
                  onPress={(item) => setSelectGender(item)}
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
                <Text style={styles.iconStart}>*</Text>
              </View>

              <View style={[styles.viewInput, styles.paddingBottom_0 ]}>
                <View style={styles.col_1}>
                  {birthday === null ? (
                    <TouchableOpacity
                      style={[styles.placeholderDate, styles.paddingVertical_10]}
                      activeOpacity={0.8}
                      onPress={() => setBirthdayVisibility(true)}
                    >
                      <Text style={styles.placeholderDateText}>
                        {i18n.t("searchEvent.pleaseSelectADateAndTime")}
                      </Text>
                    </TouchableOpacity>
                  ) : (
                    <View style={styles.viewDate}>
                      <TouchableOpacity activeOpacity={0.8} onPress={() => setBirthdayVisibility(true)}>
                        <Text style={styles.colorDateText}>{user?.info?.birthday}</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>

                <DateTimePickerModal
                  date={new Date(birthday)}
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
                  value={user?.info?.address}
                  onChangeText={setStreetAddress}
                  error={validationErrorsIndividual.streetAddress}
                  removeText={() => setStreetAddress('')}
                  textAlign='right'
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
                  doneText={i18n.t('common.confirm')}
                  items={common.mainBusiness}
                  onValueChange={setSelectBusiness}
                  value={selectBusiness}
                  style={validationErrorsIndividual.selectBusiness ? stylesSelectError : stylesSelect}
                  useNativeAndroidPickerStyle={false}
                  textInputProps={{
                    paddingRight: 0,
                    borderWidth: 0,
                    color: !selectBusiness === null ? colors.placeholderDate : colors.textInputColor
                  }}
                />
                {validationErrorsIndividual.selectBusiness ? (
                  <TextWrapper
                    marginTop="6"
                    fontSize="10"
                    color={colors.red}
                    textAlign="right"
                    fontWeight="normal"
                  >
                    {validationErrorsIndividual.selectBusiness}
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
                  value={user?.info?.company_name}
                  onChangeText={setCompanyName}
                  error={validationErrorsCorporation.companyName}
                  removeText={() => setCompanyName('')}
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
                  value={user?.info?.representative_name}
                  onChangeText={setRepresentativeName}
                  error={validationErrorsCorporation.representativeName}
                  removeText={() => setRepresentativeName('')}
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
                  value={user?.info?.representative_name_furigana}
                  onChangeText={setRepresentativeFuriName}
                  error={validationErrorsCorporation.representativeFuriName}
                  removeText={() => setRepresentativeFuriName('')}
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
                  value={user?.info?.address}
                  onChangeText={setStreetAddress}
                  error={validationErrorsCorporation.streetAddress}
                  removeText={() => setStreetAddress('')}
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
                  value={user?.info?.representative_phone_number}
                  onChangeText={setRepresentativePhone}
                  error={validationErrorsCorporation.representativePhone}
                  removeText={() => setRepresentativePhone('')}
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
                  value={user?.info?.curator}
                  onChangeText={setCurator}
                  error={validationErrorsCorporation.curator}
                  removeText={() => setCurator('')}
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
                  value={user?.info?.curator_furigana}
                  onChangeText={setCuratorFurigana}
                  error={validationErrorsCorporation.curatorFurigana}
                  removeText={() => setCuratorFurigana('')}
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
                  value={user?.info?.landline_number}
                  onChangeText={setLandlineNumber}
                  error={validationErrorsCorporation.landlineNumber}
                  removeText={() => setLandlineNumber('')}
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
                  {user?.email}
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
                  doneText={i18n.t('common.confirm')}
                  items={companyBusiness}
                  onValueChange={(value) => setSelectCompany(value)}
                  value={selectCompany}
                  style={validationErrorsCorporation.selectCompany ? stylesSelectError : stylesSelect}
                  useNativeAndroidPickerStyle={false}
                  textInputProps={{
                    paddingRight: 0,
                    borderWidth: 0,
                    color: selectCompany === null ? colors.placeholderDate : colors.textInputColor
                  }}
                />
                {validationErrorsCorporation.selectCompany ? (
                  <TextWrapper
                    marginTop="6"
                    fontSize="10"
                    color={colors.red}
                    textAlign="right"
                    fontWeight="normal"
                  >
                    {validationErrorsCorporation.selectCompany}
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
              doneText={i18n.t('common.confirm')}
              items={common.annualIncomeInformation}
              style={stylesSelect}
              onValueChange={setOpenStoreTime}
              useNativeAndroidPickerStyle={false}
              textInputProps={{
                paddingRight: 0,
                borderWidth: 0,
                color: openStoreTime === null ? colors.placeholderDate : colors.textInputColor
              }}
            />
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
              value={user?.info?.store_description}
              onChangeText={setStoreDesc}
              removeText={() => setStoreDesc('')}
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
                onClick={() => setSns(!sns)}
                isChecked={user?.info?.type_know[1]}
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
                onClick={() => setSignboard(!signboard)}
                isChecked={user?.info?.store_description}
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
                onClick={() => setAcquaintances(!acquaintances)}
                isChecked={user?.info?.type_know[3]}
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
                onClick={() => setRelationship(!relationship)}
                isChecked={user?.info?.type_know[4]}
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
              onClick={() => setOther(!other)}
              isChecked={user?.info?.type_know[5]}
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
            editable={!!other}
            backgroundColor={other ? colors.white : colors.colorDisabled}
            onChangeText={setTypeKnowOther}
            value={user?.info?.type_know_other}
            placeholder={i18n.t('registerUserInformation.EntryField')}
            borderColor={selectIndividual === 0 ?
              (validationErrorsIndividual.other ? colors.red : colors.colorDisabled) :
              (validationErrorsCorporation.other ? colors.red : colors.colorDisabled)
            }
          />
        </HorizontalContainer>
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

        {validationErrorsCorporation.other ? (
          <TextWrapper
            marginTop="6"
            fontSize="10"
            color={colors.red}
            textAlign="right"
            fontWeight="normal"
          >
            {validationErrorsCorporation.other}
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
          onChangeText={setPrProduct}
          value={user?.info?.pro_product}
          error={validationErrorsIndividual.prProduct || validationErrorsCorporation.prProduct}
          style={[styles.stylesInput, styles.height_150]}
          autoCapitalize="none"
          removeText={() => setPrProduct('')}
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
