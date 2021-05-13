import React, { useEffect, useState } from 'react';
import { View, StatusBar, Keyboard, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview';
import RadioForm from 'react-native-simple-radio-button';
import RNPickerSelect from 'react-native-picker-select';
import CheckBox from 'react-native-check-box';
import moment from 'moment';
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { useDispatch, useSelector } from 'react-redux';
import { SceneMap, TabView } from 'react-native-tab-view';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { VerticalContainer, TextWrapper, HorizontalContainer } from '../../styles/styledComponent';
import colors from '../../styles/colors';
import { styles, InputTextElement } from '../../styles/non-auth/registerUserInformation';
import ButtonComponent from '../../components/ButtonComponent';
import StepIndicatorComponent from '../../styles/component/StepIndicatorComponent';
import i18n from '../../translations';
import common from '../../constants/common';
import { registerUserLoadingAction, updateUserData } from '../../store/actions/createUserActions';
import companyBusiness from '../../constants/companyBusiness';
import Validator from '../../utils/validation';
import InputText from '../../components/TextInput';
import LoadingComponent from '../../components/LoadingComponent';
import delay from '../../utils/delay';
import TabBar from '../../components/TabBar';

const currentDate = moment()
  .utcOffset('+08:00')
  .format('YYYY/MM/DD');

const RegisterUserInformation = ({ navigation }) => {
  const dispatch = useDispatch();
  const isLoading = useSelector((state) => state.createUser.isLoading);
  const userData = useSelector((state) => state.createUser.userData);

  const [birthdayVisibility, setBirthdayVisibility] = useState(false);
  const [name, setName] = useState('');
  const [furiName, setFuriName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectGender, setSelectGender] = useState(null);
  const [birthday, setBirthday] = useState(null);
  const [streetAddress, setStreetAddress] = useState('');
  const [selectBusiness, setSelectBusiness] = useState(null);

  const [selectIndividual, SetSelectIndividual] = useState(0);

  const [companyName, setCompanyName] = useState('');
  const [representativeName, setRepresentativeName] = useState('');
  const [representativeFuriName, setRepresentativeFuriName] = useState('');
  const [representativePhone, setRepresentativePhone] = useState('');
  const [curator, setCurator] = useState('');
  const [curatorFurigana, setCuratorFurigana] = useState('');
  const [landlineNumber, setLandlineNumber] = useState('');
  const [selectCompany, setSelectCompany] = useState(null);

  const [sns, setSns] = useState(false);
  const [signboard, setSignboard] = useState(false);
  const [acquaintances, setAcquaintances] = useState(false);
  const [relationship, setRelationship] = useState(false);
  const [other, setOther] = useState(false);

  const [openStoreTime, setOpenStoreTime] = useState(null);
  const [storeDesc, setStoreDesc] = useState('');
  const [typeKnowOther, setTypeKnowOther] = useState('');
  const [prProduct, setPrProduct] = useState('');

  const [validationErrorsIndividual, setValidationErrorsIndividual] = useState('');
  let onSubmittingIndividual = false;

  const [validationErrorsCorporation, setValidationErrorsCorporation] = useState('');
  let onSubmittingCorporation = false;

  const [routes] = useState([
    { key: 'personal', title: '個人' },
    { key: 'legalPerson', title: '法人' },
  ]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setValidationErrorsIndividual('')
    setValidationErrorsCorporation('')
  }, [selectIndividual]);

  const isInvalidCorporation = () => {
    let isError = false;
    const validationInputErrors = {};
    const errorCompanyName = Validator.isInvalidCompanyNameName(companyName);
    const errorRepresentativeName = Validator.isInvalidRepresentativeName(representativeName);
    const errorRepresentativeFuriName = Validator.isInvalidRepresentativeNameFrigana(representativeFuriName);
    const errorStreetAddress = Validator.isInvalidAddress(streetAddress);
    const errorRepresentativePhone = Validator.isInvalidRepresentativePhone(representativePhone);
    const errorCurator = Validator.isInvalidCurator(curator);
    const errorCuratorFurigana = Validator.isInvalidCuratorFurigana(curatorFurigana);
    const errorLandlineNumber = Validator.isInvalidSmartPhone(landlineNumber);
    const errorSelectCompany = Validator.isInvalidSelectCompany(selectCompany);
    const errorTypeKnowOther = Validator.isInvalidOther(typeKnowOther);
    const errorPrProduct = Validator.isInvalidPrProduct(prProduct);

      if (errorCompanyName) {
      validationInputErrors.companyName = errorCompanyName;
      isError = true;
    }
    if (errorRepresentativeName) {
      validationInputErrors.representativeName = errorRepresentativeName;
      isError = true;
    }
    if (errorRepresentativeFuriName) {
      validationInputErrors.representativeFuriName = errorRepresentativeFuriName;
      isError = true;
    }
    if (errorStreetAddress) {
      validationInputErrors.streetAddress = errorStreetAddress;
      isError = true;
    }
    if (errorRepresentativePhone) {
      validationInputErrors.representativePhone = errorRepresentativePhone;
      isError = true;
    }
    if (errorCuratorFurigana) {
      validationInputErrors.curatorFurigana = errorCuratorFurigana;
      isError = true;
    }
    if (errorCurator) {
      validationInputErrors.curator = errorCurator;
      isError = true;
    }
    if (errorLandlineNumber) {
      validationInputErrors.landlineNumber = errorLandlineNumber;
      isError = true;
    }
    if (errorSelectCompany) {
      validationInputErrors.selectCompany = errorSelectCompany;
      isError = true;
    }
    if (other) {
      if (errorTypeKnowOther) {
        validationInputErrors.other = errorTypeKnowOther;
        isError = true;
      }
    }
    if (prProduct.length > 255) {
      if (errorPrProduct) {
        validationInputErrors.prProduct = errorPrProduct;
        isError = true;
      }
    }

    setValidationErrorsCorporation(validationInputErrors);
    onSubmittingCorporation = false;

    return isError;
  };

  const isInvalidIndividual = () => {
    let isError = false;
    const validationInputErrors = {};
    const errorName = Validator.isInvalidName(name);
    const errorFrigana = Validator.isInvalidFrigana(furiName);
    const errorPhone = Validator.isInvalidPhone(phone);
    const errorStreetAddress = Validator.isInvalidAddress(streetAddress);
    const errorSelectBusiness = Validator.isInvalidMainBusiness(selectBusiness);
    const errorTypeKnowOther = Validator.isInvalidOther(typeKnowOther);
    const errorPrProduct = Validator.isInvalidPrProduct(prProduct);

    if (errorName) {
      validationInputErrors.name = errorName;
      isError = true;
    }
    if (errorFrigana) {
      validationInputErrors.furiName = errorFrigana;
      isError = true;
    }
    if (errorPhone) {
      validationInputErrors.phone = errorPhone;
      isError = true;
    }
    if (errorStreetAddress) {
      validationInputErrors.streetAddress = errorStreetAddress;
      isError = true;
    }
    if (errorSelectBusiness) {
      validationInputErrors.selectBusiness = errorSelectBusiness;
      isError = true;
    }
    if (other) {
      if (errorTypeKnowOther) {
        validationInputErrors.other = errorTypeKnowOther;
        isError = true;
      }
    }
    if (prProduct.length > 255) {
      if (errorPrProduct) {
        validationInputErrors.prProduct = errorPrProduct;
        isError = true;
      }
    }

    setValidationErrorsIndividual(validationInputErrors);
    onSubmittingIndividual = false;

    return isError;
  };

  const onSubmit = async () => {
    await dispatch(registerUserLoadingAction(true));
    delay(1000).then( async () => {
      if (selectIndividual === 0) {
        Keyboard.dismiss();
        if (onSubmittingIndividual) {
          return;
        }
        onSubmittingIndividual = true;
        if (!isInvalidIndividual()) {
          let info = {
            open_store_times: openStoreTime,
            store_description: storeDesc,
            type_know: [sns, signboard, acquaintances, relationship, other],
            type_know_other: typeKnowOther,
            pro_product: prProduct,
            user_type: selectIndividual,
          };
          if (selectIndividual === 0) {
            userData.name = name;
            userData.phone = phone;
            info = {
              furigana: furiName,
              gender: selectGender,
              birthday: birthday ? moment(birthday).format('YYYY/MM/DD') : null,
              address: streetAddress,
              occupation: common.mainBusiness.find(item => item.value === selectBusiness).label,
              ...info
            };
          }
          userData.info = info;
          dispatch(updateUserData(userData));
          navigation.navigate('RegisterItem', {
            selectIndividual,
          });
        }
      } else {
        Keyboard.dismiss();
        if (onSubmittingCorporation) {
          return;
        }
        onSubmittingCorporation = true;
        if (!isInvalidCorporation()) {
          let info = {
            open_store_times: openStoreTime,
            store_description: storeDesc,
            type_know: [sns, signboard, acquaintances, relationship, other],
            type_know_other: typeKnowOther,
            pro_product: prProduct,
            user_type: selectIndividual,
          };
          info = {
            company_name: companyName,
            representative_name: representativeName,
            representative_name_furigana: representativeFuriName,
            address: streetAddress,
            representative_phone_number: representativePhone,
            curator,
            curator_furigana: curatorFurigana,
            landline_number: landlineNumber,
            occupation: companyBusiness.find(item => item.value === selectCompany).label,
            ...info
          };
          userData.info = info;
          dispatch(updateUserData(userData));
          navigation.navigate('RegisterItem', {
            selectIndividual,
          });
        }
      }
      await dispatch(registerUserLoadingAction(false));
    })
  }

  const handleConfirmBirthday = (date) => {
    setBirthdayVisibility(false);
    setBirthday(moment(date).format('YYYY/MM/DD'))
  };

  const PersonalRoute = () => null;

  const LegalPersonRoute = () => null;

  const renderScene = SceneMap({
    personal: PersonalRoute,
    legalPerson: LegalPersonRoute,
  });

  const renderTabBar = () => (
    <TabBar
      routes={routes}
      setIndex={SetSelectIndividual}
      currentIndex={selectIndividual}
    />
  );

  const renderInformationRegister = () => (
    <>
      {selectIndividual === 0 ? (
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
                  value={name}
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
                  value={furiName}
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
                  {userData.email}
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
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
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
                  initial={selectGender}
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
                {/* <Text style={styles.iconStart}>*</Text> */}
              </View>

              <View style={[styles.viewInput, styles.paddingBottom_0 ]}>
                <View style={styles.col_1}>
                  {birthday === null ? (
                    <TouchableOpacity
                      style={[styles.placeholderDate, styles.paddingVertical_10, styles.marginRight_10]}
                      activeOpacity={0.8}
                      onPress={() => {
                        setBirthdayVisibility(true);
                        setBirthday(new Date());
                      }}
                    >
                      <Text style={styles.placeholderDateText}>
                        {i18n.t("searchEvent.pleaseSelectADateAndTime")}
                      </Text>
                    </TouchableOpacity>
                  ) : (
                    <View style={styles.viewDate}>
                      <TouchableOpacity activeOpacity={0.8} onPress={() => setBirthdayVisibility(true)}>
                        <Text style={styles.colorDateText}>{moment(birthday).format('YYYY/MM/DD')}</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.buttonRemove}
                        onPress={() => setBirthday(null)}
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                      >
                        <AntDesign name="closecircle" color={colors.blurYellow} size={20} />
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
                  value={streetAddress}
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
                  value={selectBusiness}
                  onValueChange={setSelectBusiness}
                  items={common.mainBusiness}
                  touchableWrapperProps={{
                    accessible: true,
                    accessibilityLabel: 'Favorite sport',
                    accessibilityHint: 'Double tap to select an option.',
                    accessibilityRole: "combobox",
                  }}
                >
                  {selectBusiness === null ? (
                    <View style={styles.viewDate}>
                      <Text style={styles.placeholderDateText}>
                        {i18n.t("registerUserInformation.pleaseSelect")}
                      </Text>
                    </View>
                  ) : (
                    <View style={styles.viewDate}>
                      <Text numberOfLines={1} style={styles.colorDropdownText}>{selectBusiness}</Text>
                    </View>
                  )}
                </RNPickerSelect>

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
                  value={companyName}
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
                  value={representativeName}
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
                  value={representativeFuriName}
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
                  value={streetAddress}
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
                  value={representativePhone}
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
                  value={curator}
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
                  value={curatorFurigana}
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
                  value={landlineNumber}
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
                  {userData.email}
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
                  value={selectCompany}
                  onValueChange={(value) => setSelectCompany(value)}
                  items={companyBusiness}
                  touchableWrapperProps={{
                    accessible: true,
                    accessibilityLabel: 'Favorite sport',
                    accessibilityHint: 'Double tap to select an option.',
                    accessibilityRole: "combobox",
                  }}
                >
                  {selectCompany === null ? (
                    <View style={styles.viewDate}>
                      <Text style={styles.placeholderDateText}>
                        {i18n.t("registerUserInformation.pleaseSelect")}
                      </Text>
                    </View>
                  ) : (
                    <View style={styles.viewDate}>
                      <Text numberOfLines={1} style={styles.colorDropdownText}>{selectCompany}</Text>
                    </View>
                  )}
                </RNPickerSelect>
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
              value={openStoreTime}
              onValueChange={setOpenStoreTime}
              items={common.annualIncomeInformation}
              touchableWrapperProps={{
                    accessible: true,
                    accessibilityLabel: 'Favorite sport',
                    accessibilityHint: 'Double tap to select an option.',
                    accessibilityRole: "combobox",
                  }}
            >
              {openStoreTime === null ? (
                <View style={styles.viewDate}>
                  <Text style={styles.placeholderDateText}>
                    {i18n.t("registerUserInformation.pleaseSelect")}
                  </Text>
                </View>
                  ) : (
                    <View style={styles.viewDate}>
                      <Text numberOfLines={1} style={styles.colorDropdownText}>{openStoreTime}</Text>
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
              value={storeDesc}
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
                isChecked={sns}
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
                isChecked={signboard}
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
                isChecked={acquaintances}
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
                isChecked={relationship}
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
              isChecked={other}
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
            value={typeKnowOther}
            placeholder={i18n.t('registerUserInformation.EntryField')} // eslint-disable-next-line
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
          value={prProduct}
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
        <LoadingComponent loading={isLoading} />
        <StatusBar barStyle="light-content" />

        <VerticalContainer style={styles.paddingHorizontal_10}>
          <View style={styles.marginTop_20}>
            <StepIndicatorComponent
              currentPosition={1}
            />
          </View>

          <TabView
            renderTabBar={renderTabBar}
            navigationState={{ index, routes }}
            renderScene={renderScene}
            onIndexChange={setIndex}
          />

          <View style={styles.viewRegistration}>
            <Text style={styles.textRegistration}>
              {i18n.t('registerUserInformation.basicInformation')}
            </Text>
            <Text style={styles.textRequiredItem}>
              * {i18n.t('registerUserInformation.isRequiredItem')}
            </Text>
          </View>
        </VerticalContainer>

        <VerticalContainer backgroundColor={colors.lightYellow}>

          {renderInformationRegister()}

        </VerticalContainer>
        <View style={styles.wrapperButton}>
          <View style={styles.alignItems_center}>
            <ButtonComponent
              fontSize="18"
              height="60"
              paddingLeft="140"
              paddingRight="140"
              borderRadius="30"
              backgroundColor={isLoading ? colors.colorDisabled : colors.yellowColor}
              title={i18n.t('registerUserInformation.next')}
              onPress={() => onSubmit()}
              disabled={isLoading}
            />
          </View>
        </View>
      </KeyboardAwareScrollView>
    </>
  );
}

export const stylesSelect = StyleSheet.create({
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
    height: 32,
    alignSelf: 'flex-end'
  },

  inputAndroid: {
    fontSize: 14,
    paddingVertical: 5,
    paddingHorizontal: 10,
    backgroundColor: colors.white,
    borderRadius: 4,
    color: colors.black,
    paddingRight: 30,
    borderColor: colors.colorDisabled,
    borderWidth: 1,
    height: 32,
    alignSelf: 'flex-end'
  },
})

export const stylesSelectError = StyleSheet.create({
  inputIOS: {
    fontSize: 14,
    paddingVertical: 5,
    paddingHorizontal: 10,
    backgroundColor: colors.white,
    borderRadius: 4,
    color: colors.black,
    paddingRight: 30,
    borderColor: colors.red,
    borderWidth: 1,
    height: 32,
    alignSelf: 'flex-end'
  },

  inputAndroid: {
    fontSize: 14,
    paddingVertical: 5,
    paddingHorizontal: 10,
    backgroundColor: colors.white,
    borderRadius: 4,
    color: colors.black,
    paddingRight: 30,
    borderColor: colors.red,
    borderWidth: 1,
    height: 32,
    alignSelf: 'flex-end'
  },
})

export default RegisterUserInformation;
