import React, { useEffect, useState } from 'react';
import { View, StatusBar, Keyboard } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview';
import RadioForm from 'react-native-simple-radio-button';
import RNPickerSelect from 'react-native-picker-select';
import CheckBox from 'react-native-check-box';
import moment from 'moment';
import DatePicker from 'react-native-datepicker';
import { useDispatch, useSelector } from 'react-redux';
import { VerticalContainer, TextWrapper, HorizontalContainer } from '../../styles/styledComponent';
import colors from '../../styles/colors';
import { styles, InputTextElement } from '../../styles/non-auth/registerUserInformation';
import ButtonComponent from '../../components/ButtonComponent';
import StepIndicatorComponent from '../../styles/component/StepIndicatorComponent';
import i18n from '../../translations';
import DownBack from '../../../assets/images/icons/downBack';
import common from '../../constants/common';
import { updateUserData } from '../../store/actions/createUserActions';
import companyBusiness from '../../constants/companyBusiness';
import Validator from '../../utils/validation';

const currentDate = moment()
  .utcOffset('+08:00')
  .format('YYYY-MM-DD');

const RegisterUserInformation = ({ navigation }) => {
  const userData = useSelector((state) => state.createUser.userData);

  const [name, setName] = useState('');
  const [furiName, setFuriName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectGender, setSelectGender] = useState(0);
  const [birthday, setBirthday] = useState(currentDate);
  const [streetAddress, setStreetAddress] = useState('');
  const [selectBusiness, setSelectBusiness] = useState('');

  const [selectIndividual, SetSelectIndividual] = useState(0);

  const [companyName, setCompanyName] = useState('');
  const [representativeName, setRepresentativeName] = useState('');
  const [representativeFuriName, setRepresentativeFuriName] = useState('');
  const [representativePhone, setRepresentativePhone] = useState('');
  const [curator, setCurator] = useState('');
  const [curatorFurigana, setCuratorFurigana] = useState('');
  const [landlineNumber, setLandlineNumber] = useState('');
  const [selectCompany, setSelectCompany] = useState('');

  const [worksHomepage, setWorksHomepage] = useState(false);
  const [sns, setSns] = useState(false);
  const [signboard, setSignboard] = useState(false);
  const [acquaintances, setAcquaintances] = useState(false);
  const [relationship, setRelationship] = useState(false);
  const [other, setOther] = useState(false);

  const [openStoreTime, setOpenStoreTime] = useState(null);
  const [storeDesc, setStoreDesc] = useState('');
  const [typeKnowOther, setTypeKnowOther] = useState('');
  const [prProduct, setPrProduct] = useState('');

  const dispatch = useDispatch();

  const [validationErrorsIndividual, setValidationErrorsIndividual] = useState('');
  let onSubmittingIndividual = false;

  const [validationErrorsCorporation, setValidationErrorsCorporation] = useState('');
  let onSubmittingCorporation = false;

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
    const errorStoreTime = Validator.isInvalidStoreTime(openStoreTime);
    const errorStoreDesc = Validator.isInvalidStoreDesc(storeDesc);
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
    if (errorStoreTime) {
      validationInputErrors.openStoreTime = errorStoreTime;
      isError = true;
    }
    if (errorStoreDesc) {
      validationInputErrors.storeDesc = errorStoreDesc;
      isError = true;
    }
    if (!(worksHomepage || sns || signboard || acquaintances || relationship || other)) {
      validationInputErrors.messageQuestionError = '出店場を知ったきっかけを選択してください。';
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
    const errorStoreTime = Validator.isInvalidStoreTime(openStoreTime);
    const errorStoreDesc = Validator.isInvalidStoreDesc(storeDesc);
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
    if (errorStoreTime) {
      validationInputErrors.openStoreTime = errorStoreTime;
      isError = true;
    }
    if (errorStoreDesc) {
      validationInputErrors.storeDesc = errorStoreDesc;
      isError = true;
    }
    if (!(worksHomepage || sns || signboard || acquaintances || relationship || other)) {
      validationInputErrors.messageQuestionError = '出店場を知ったきっかけを選択してください。';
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

  const onSubmit = () => {
    if (selectIndividual === 0) {
      Keyboard.dismiss();
      if (onSubmittingIndividual) {
        return;
      }
      onSubmittingIndividual = true;
      if (!isInvalidIndividual()) {
        let info = {
          open_store_times: common.annualIncomeInformation.find(item => item.value === openStoreTime).label,
          store_description: storeDesc,
          type_know: [worksHomepage, sns, signboard, acquaintances, relationship, other],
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
            birthday,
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
          open_store_times: common.annualIncomeInformation.find(item => item.value === openStoreTime).label,
          store_description: storeDesc,
          type_know: [worksHomepage, sns, signboard, acquaintances, relationship, other],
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
}
  const renderInformationRegister = () => (
    <>
      {selectIndividual === 0 ? (
        <>
          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontSize="18" fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.name')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
          </HorizontalContainer>
          <InputTextElement
            value={name}
            onChangeText={setName}
            borderColor={validationErrorsIndividual.name ? colors.red : colors.colorDisabled}
          />
          {validationErrorsIndividual.name ? (
            <TextWrapper
              marginTop="10"
              color={colors.red}
              textAlign="left"
            >※ {validationErrorsIndividual.name}
            </TextWrapper>
          ) : null}

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontSize="18" fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.furiName')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
          </HorizontalContainer>
          <InputTextElement
            value={furiName}
            onChangeText={setFuriName}
            borderColor={validationErrorsIndividual.furiName ? colors.red : colors.colorDisabled}
          />
          {validationErrorsIndividual.furiName ? (
            <TextWrapper
              marginTop="10"
              color={colors.red}
              textAlign="left"
            >※ {validationErrorsIndividual.furiName}
            </TextWrapper>
          ) : null}

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontSize="18" fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.mailAddress')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
          </HorizontalContainer>
          <InputTextElement
            defaultValue={userData.email}
            backgroundColor={colors.colorDisabled}
            value={userData.email}
            onFocus={() => Keyboard.dismiss()}
          />

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontSize="18" fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.phoneNumber')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
          </HorizontalContainer>
          <InputTextElement
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            borderColor={validationErrorsIndividual.phone ? colors.red : colors.colorDisabled}
          />
          {validationErrorsIndividual.phone ? (
            <TextWrapper
              marginTop="10"
              color={colors.red}
              textAlign="left"
            >※ {validationErrorsIndividual.phone}
            </TextWrapper>
          ) : null}

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontSize="18" fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.gender')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <View>
              <RadioForm
                style={styles.width_215_px}
                buttonSize={15}
                selectedButtonColor={colors.lightBlue}
                selectedLabelColor={colors.lightBlue}
                labelStyle={styles.labelGender}
                buttonColor={colors.colorDisabled}
                labelColor={colors.colorDisabled}
                radio_props={common.genderData}
                initial={0}
                formHorizontal
                labelHorizontal
                onPress={(item) => setSelectGender(item)}
              />
            </View>
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontSize="18" fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.birthday')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
          </HorizontalContainer>
          <View style={styles.wrapperCheckbox} />
          <DatePicker
            style={styles.calendarStyles}
            date={birthday}
            mode="date"
            locale="ja"
            placeholder="yyyy/mm/dd"
            confirmBtnText="確認"
            cancelBtnText="キャンセル"
            format="YYYY/MM/DD"
            minDate="1900-01-01"
            maxDate={currentDate}
            customStyles={{
              dateIcon: {
                position: 'absolute',
                right: 0,
                top: 4,
                marginLeft: 0
              },
            }}
            onDateChange={setBirthday}
          />

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontSize="18" fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.streetAddress')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
          </HorizontalContainer>
          <InputTextElement
            value={streetAddress}
            onChangeText={setStreetAddress}
            borderColor={validationErrorsIndividual.streetAddress ? colors.red : colors.colorDisabled}
          />
          {validationErrorsIndividual.streetAddress ? (
            <TextWrapper
              marginTop="10"
              color={colors.red}
              textAlign="left"
            >※ {validationErrorsIndividual.streetAddress}
            </TextWrapper>
          ) : null}

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontSize="18" fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.currentOccupation')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
          </HorizontalContainer>
          <View style={styles.wrapperCheckbox}>
            <RNPickerSelect
              placeholder={{
                label: i18n.t('registerUserInformation.pleaseSelect'),
                value: null,
              }}
              items={common.mainBusiness}
              onValueChange={setSelectBusiness}
              value={selectBusiness}
              style={styles}
              useNativeAndroidPickerStyle={false}
              Icon={() => <DownBack style={styles.iconStyle} />}
            />
          </View>
          {validationErrorsIndividual.selectBusiness ? (
            <TextWrapper
              marginTop="10"
              color={colors.red}
              textAlign="left"
            >※ {validationErrorsIndividual.selectBusiness}
            </TextWrapper>
          ) : null}
        </>
      ) : (
        <>
          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontSize="18" fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.company_name')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
          </HorizontalContainer>
          <InputTextElement
            value={companyName}
            onChangeText={setCompanyName}
            borderColor={validationErrorsCorporation.companyName ? colors.red : colors.colorDisabled}
          />
          {validationErrorsCorporation.companyName ? (
            <TextWrapper
              marginTop="10"
              color={colors.red}
              textAlign="left"
            >※ {validationErrorsCorporation.companyName}
            </TextWrapper>
          ) : null}

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontSize="18" fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.representative_name')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
          </HorizontalContainer>
          <InputTextElement
            value={representativeName}
            onChangeText={setRepresentativeName}
            borderColor={validationErrorsCorporation.representativeName ? colors.red : colors.colorDisabled}
          />
          {validationErrorsCorporation.representativeName ? (
            <TextWrapper
              marginTop="10"
              color={colors.red}
              textAlign="left"
            >※ {validationErrorsCorporation.representativeName}
            </TextWrapper>
          ) : null}

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontSize="18" fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.representative_furi_name')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
          </HorizontalContainer>
          <InputTextElement
            value={representativeFuriName}
            onChangeText={setRepresentativeFuriName}
            borderColor={validationErrorsCorporation.representativeFuriName ? colors.red : colors.colorDisabled}
          />
          {validationErrorsCorporation.representativeFuriName ? (
            <TextWrapper
              marginTop="10"
              color={colors.red}
              textAlign="left"
            >※ {validationErrorsCorporation.representativeFuriName}
            </TextWrapper>
          ) : null}

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontSize="18" fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.streetAddress')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
          </HorizontalContainer>
          <InputTextElement
            value={streetAddress}
            onChangeText={setStreetAddress}
            borderColor={validationErrorsCorporation.streetAddress ? colors.red : colors.colorDisabled}
          />
          {validationErrorsCorporation.streetAddress ? (
            <TextWrapper
              marginTop="10"
              color={colors.red}
              textAlign="left"
            >※ {validationErrorsCorporation.streetAddress}
            </TextWrapper>
          ) : null}

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontSize="18" fontWeight="bold" marginTop="0" textAlign="left">
              {i18n.t('registerUserInformation.representative_phone')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
          </HorizontalContainer>
          <InputTextElement
            keyboardType="phone-pad"
            value={representativePhone}
            onChangeText={setRepresentativePhone}
            borderColor={validationErrorsCorporation.representativePhone ? colors.red : colors.colorDisabled}
          />
          {validationErrorsCorporation.representativePhone ? (
            <TextWrapper
              marginTop="10"
              color={colors.red}
              textAlign="left"
            >※ {validationErrorsCorporation.representativePhone}
            </TextWrapper>
          ) : null}

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontSize="18" fontWeight="bold" marginTop="0" textAlign="left">
              {i18n.t('registerUserInformation.person_in_charge_name')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
          </HorizontalContainer>
          <InputTextElement
            value={curator}
            onChangeText={setCurator}
            borderColor={validationErrorsCorporation.curator ? colors.red : colors.colorDisabled}
          />
          {validationErrorsCorporation.curator ? (
            <TextWrapper
              marginTop="10"
              color={colors.red}
              textAlign="left"
            >※ {validationErrorsCorporation.curator}
            </TextWrapper>
          ) : null}

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontSize="18" fontWeight="bold" marginTop="0" textAlign="left">
              {i18n.t('registerUserInformation.person_in_charge_furi_name')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
          </HorizontalContainer>
          <InputTextElement
            value={curatorFurigana}
            onChangeText={setCuratorFurigana}
            borderColor={validationErrorsCorporation.curatorFurigana ? colors.red : colors.colorDisabled}
          />
          {validationErrorsCorporation.curatorFurigana ? (
            <TextWrapper
              marginTop="10"
              color={colors.red}
              textAlign="left"
            >※ {validationErrorsCorporation.curatorFurigana}
            </TextWrapper>
          ) : null}

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontSize="18" fontWeight="bold" marginTop="0" textAlign="left">
              {i18n.t('registerUserInformation.contact_phone')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
          </HorizontalContainer>
          <InputTextElement
            keyboardType="phone-pad"
            value={landlineNumber}
            onChangeText={setLandlineNumber}
            borderColor={validationErrorsCorporation.landlineNumber ? colors.red : colors.colorDisabled}
          />
          {validationErrorsCorporation.landlineNumber ? (
            <TextWrapper
              marginTop="10"
              color={colors.red}
              textAlign="left"
            >※ {validationErrorsCorporation.landlineNumber}
            </TextWrapper>
          ) : null}

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontSize="18" fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.mailAddress')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
          </HorizontalContainer>
          <InputTextElement
            editable={false}
            defaultValue={userData.email}
            backgroundColor={colors.colorDisabled}
          />

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontSize="18" fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.occupation')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
          </HorizontalContainer>
          <View style={styles.wrapperCheckbox}>
            <RNPickerSelect
              placeholder={{
                label: i18n.t('registerUserInformation.pleaseSelect'),
                value: null,
              }}
              items={companyBusiness}
              onValueChange={(value) => setSelectCompany(value)}
              value={selectCompany}
              style={styles}
              useNativeAndroidPickerStyle={false}
              Icon={() => <DownBack style={styles.iconStyle} />}
            />
          </View>
          {validationErrorsCorporation.selectCompany ? (
            <TextWrapper
              marginTop="10"
              color={colors.red}
              textAlign="left"
            >※ {validationErrorsCorporation.selectCompany}
            </TextWrapper>
          ) : null}
        </>
      )}

      <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
        <TextWrapper fontSize="18" fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.aboutStoreOpeningExperience')}
          <TextWrapper color={colors.red}> ※</TextWrapper>
        </TextWrapper>
      </HorizontalContainer>

      <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
        <TextWrapper fontSize="18" fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.howManyTimesHaveYouOpenedAStore')}
          <TextWrapper color={colors.red}> ※</TextWrapper>
        </TextWrapper>
      </HorizontalContainer>

      <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
        <View style={styles.col_1}>
          <RNPickerSelect
            placeholder={{
              label: i18n.t('registerUserInformation.none'),
              value: null,
            }}
            items={common.annualIncomeInformation}
            style={styles}
            onValueChange={setOpenStoreTime}
            useNativeAndroidPickerStyle={false}
            Icon={() => <DownBack style={styles.iconStyle} />}
          />
        </View>
      </HorizontalContainer>
      {validationErrorsIndividual.openStoreTime ? (
        <TextWrapper
          marginTop="10"
          color={colors.red}
          textAlign="left"
        >※ {validationErrorsIndividual.openStoreTime}
        </TextWrapper>
      ) : null}

      {validationErrorsCorporation.openStoreTime ? (
        <TextWrapper
          marginTop="10"
          color={colors.red}
          textAlign="left"
        >※ {validationErrorsCorporation.openStoreTime}
        </TextWrapper>
      ) : null}

      <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
        <TextWrapper fontSize="18" fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.pleaseExplainTheDetailsOfTheStoreOpening')}
          <TextWrapper color={colors.red}> ※</TextWrapper>
        </TextWrapper>
      </HorizontalContainer>

      <TextWrapper marginTop="5" fontSize='14'>
        {i18n.t('registerUserInformation.ifThereIsNoEventNamePleaseEnterNone')}
      </TextWrapper>

      <InputTextElement
        value={storeDesc}
        onChangeText={setStoreDesc}
        placeholder={i18n.t('registerUserInformation.pleaseFillIn')}
        borderColor={selectIndividual === 0 ?
          (validationErrorsIndividual.storeDesc ? colors.red : colors.colorDisabled) :
          (validationErrorsCorporation.storeDesc ? colors.red : colors.colorDisabled)
        }
      />
      {validationErrorsIndividual.storeDesc ? (
        <TextWrapper
          marginTop="10"
          color={colors.red}
          textAlign="left"
        >※ {validationErrorsIndividual.storeDesc}
        </TextWrapper>
      ) : null}

      {validationErrorsCorporation.storeDesc ? (
        <TextWrapper
          marginTop="10"
          color={colors.red}
          textAlign="left"
        >※ {validationErrorsCorporation.storeDesc}
        </TextWrapper>
      ) : null}

      <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
        <TextWrapper fontSize="18" fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.questionOpenAStore')}
          <TextWrapper color={colors.red}> ※</TextWrapper>
        </TextWrapper>
      </HorizontalContainer>

      <HorizontalContainer style={styles.wrapperCheckbox} backgroundColor={colors.yellow}>
        <CheckBox
          onClick={() => setWorksHomepage(!worksHomepage)}
          isChecked={worksHomepage}
          checkBoxColor={colors.lightBlue}
        />
        <TextWrapper fontSize="18" fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.EWorksHomepage')}</TextWrapper>
      </HorizontalContainer>

      <HorizontalContainer style={styles.wrapperCheckbox} backgroundColor={colors.yellow}>
        <CheckBox
          onClick={() => setSns(!sns)}
          isChecked={sns}
          checkBoxColor={colors.lightBlue}
        />
        <TextWrapper fontSize="18" fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.SNS')}</TextWrapper>
      </HorizontalContainer>

      <HorizontalContainer style={styles.wrapperCheckbox} backgroundColor={colors.yellow}>
        <CheckBox
          onClick={() => setSignboard(!signboard)}
          isChecked={signboard}
          checkBoxColor={colors.lightBlue}
        />
        <TextWrapper fontSize="18" fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.Signboard')}</TextWrapper>
      </HorizontalContainer>

      <HorizontalContainer style={styles.wrapperCheckbox} backgroundColor={colors.yellow}>
        <CheckBox
          onClick={() => setAcquaintances(!acquaintances)}
          isChecked={acquaintances}
          checkBoxColor={colors.lightBlue}
        />
        <TextWrapper fontSize="18" fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.FamilyFriendsAcquaintances')}</TextWrapper>
      </HorizontalContainer>

      <HorizontalContainer style={styles.wrapperCheckbox} backgroundColor={colors.yellow}>
        <CheckBox
          onClick={() => setRelationship(!relationship)}
          isChecked={relationship}
          checkBoxColor={colors.lightBlue}
        />
        <TextWrapper fontSize="18" fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.flyer')}</TextWrapper>
      </HorizontalContainer>

      <HorizontalContainer style={styles.wrapperItemInformation} backgroundColor={colors.yellow}>
        <View style={styles.other_row}>
          <CheckBox
            onClick={() => setOther(!other)}
            isChecked={other}
            checkBoxColor={colors.lightBlue}
          />
          <TextWrapper fontSize="18" fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.Other')}</TextWrapper>
        </View>
        <InputTextElement
          width="65%"
          marginTop="0"
          editable={!!other}
          backgroundColor={other ? colors.white : colors.colorDisabled}
          onChangeText={setTypeKnowOther}
          value={typeKnowOther}
          placeholder={i18n.t('registerUserInformation.EntryField')}
          borderColor={selectIndividual === 0 ?
            (validationErrorsIndividual.other ? colors.red : colors.colorDisabled) :
            (validationErrorsCorporation.other ? colors.red : colors.colorDisabled)
          }
        />
      </HorizontalContainer>
      {validationErrorsIndividual.messageQuestionError ? (
        <TextWrapper
          marginTop="10"
          color={colors.red}
          textAlign="left"
        >※{ validationErrorsIndividual.messageQuestionError}
        </TextWrapper>
      ) : null}

      {validationErrorsCorporation.messageQuestionError ? (
        <TextWrapper
          marginTop="10"
          color={colors.red}
          textAlign="left"
        >※ {validationErrorsCorporation.messageQuestionError}
        </TextWrapper>
      ) : null}

      {validationErrorsIndividual.other ? (
        <TextWrapper
          marginTop="10"
          color={colors.red}
          textAlign="left"
        >※{validationErrorsIndividual.other}
        </TextWrapper>
      ) : null}

      {validationErrorsCorporation.other ? (
        <TextWrapper
          marginTop="10"
          color={colors.red}
          textAlign="left"
        >※{validationErrorsCorporation.other}
        </TextWrapper>
      ) : null}

      <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
        <TextWrapper fontSize="18" fontWeight="bold" marginTop="20">{i18n.t('registerUserInformation.pRAboutProductsForSale')}</TextWrapper>
      </HorizontalContainer>

      <InputTextElement
        placeholder={i18n.t('registerUserInformation.pleaseExplainTheProduct')}
        onChangeText={setPrProduct}
        value={prProduct}
        borderColor={selectIndividual === 0 ?
          (validationErrorsIndividual.prProduct ? colors.red : colors.colorDisabled) :
          (validationErrorsCorporation.prProduct ? colors.red : colors.colorDisabled)
        }
      />
      {validationErrorsIndividual.prProduct ? (
        <TextWrapper
          marginTop="10"
          color={colors.red}
          textAlign="left"
        >※{validationErrorsIndividual.prProduct}
        </TextWrapper>
      ) : null}

      {validationErrorsCorporation.prProduct ? (
        <TextWrapper
          marginTop="10"
          color={colors.red}
          textAlign="left"
        >※{validationErrorsCorporation.prProduct}
        </TextWrapper>
      ) : null}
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
        <StatusBar barStyle="dark-content" />
        <VerticalContainer style={styles.paddingHorizontal_15}>
          <View style={styles.wrapperSteps}>
            <StepIndicatorComponent
              currentPosition={1}
            />
          </View>
          <TextWrapper marginTop="0" fontSize={20} fontWeight="bold">
            {i18n.t('registerUserInformation.basicInformationRegistration')}
          </TextWrapper>
          <TextWrapper color={colors.red} textAlign="left">
            ※ {i18n.t('registerUserInformation.isRequiredItem')}
          </TextWrapper>
          {selectIndividual === 0 ? (
            <></>
          ) : (
            <></>
          )}
          <View>
            <RadioForm
              style={styles.width_100_space_around}
              buttonSize={20}
              selectedButtonColor={colors.lightBlue}
              selectedLabelColor={colors.lightBlue}
              labelStyle={styles.fontSize_20}
              buttonColor={colors.colorDisabled}
              labelColor={colors.colorDisabled}
              radio_props={common.individualOrCorporation}
              initial={0}
              formHorizontal
              labelHorizontal
              onPress={(item) => SetSelectIndividual(item)}
            />
          </View>

          {renderInformationRegister()}

        </VerticalContainer>
        <View style={styles.marginTop_20} />
      </KeyboardAwareScrollView>
      <View style={styles.wrapperButton}>
        <View style={styles.alignItems_center}>
          <ButtonComponent
            fontSize="30"
            height="55"
            width="130"
            isArrowRight
            backgroundColor={colors.lightBlue}
            title={i18n.t('registerUserInformation.next')}
            onPress={() => onSubmit()}
          />
        </View>
      </View>
    </>
  );
}

export default RegisterUserInformation;
