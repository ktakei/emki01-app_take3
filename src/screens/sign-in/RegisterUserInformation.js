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
import { styles, InputTextElement } from '../../styles/sign-in/registerUserInformation';
import ButtonComponent from '../../components/ButtonComponent';
import StepIndicatorComponent from '../../styles/component/StepIndicatorComponent';
import i18n from '../../translations';
import DownBack from '../../../assets/images/icons/downBack';
import common from '../../constants/Common';
import { updateUserData } from '../../actions/createUserActions';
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

  const [canNext, setCanNext] = useState(false);

  const dispatch = useDispatch();

  const [validationErrorsIndividual, setValidationErrorsIndividual] = useState('');
  let onSubmittingIndividual = false;

  const [validationErrorsCorporation, setValidationErrorsCorporation] = useState('');
  let onSubmittingCorporation = false;

    const isInvalidCorporation = () => {
    let isError = false;
    const validationInputErrors = {};
    const errorCompanyName = Validator.isInvalidName(companyName);
    const errorRepresentativeName = Validator.isInvalidRepresentativeName(representativeName);
    const errorRepresentativeFuriName = Validator.isInvalidRepresentativeNameFrigana(representativeFuriName);
    const errorStreetAddress = Validator.isInvalidAddress(streetAddress);
    const errorRepresentativePhone = Validator.isInvalidPhone(representativePhone);
    const errorCurator = Validator.isInvalidCurator(curator);
    const errorCuratorFurigana = Validator.isInvalidCuratorFurigana(curatorFurigana);
    const errorLandlineNumber = Validator.isInvalidPhone(landlineNumber);
    const errorSelectCompany = Validator.isInvalidSelectCompany(selectCompany);
    const errorStoreTime = Validator.isInvalidStoreTime(openStoreTime);
    const errorStoreDesc = Validator.isInvalidStoreDesc(storeDesc);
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
        };
        if (selectIndividual === 0) {
          userData.name = name;
          userData.phone = phone;
          info = {
            user_type: selectIndividual,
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
        let infos = {
          open_store_times: common.annualIncomeInformation.find(item => item.value === openStoreTime).label,
          store_description: storeDesc,
          type_know: [worksHomepage, sns, signboard, acquaintances, relationship, other],
          type_know_other: typeKnowOther,
          pro_product: prProduct,
        };
        infos = {
          company_name: companyName,
          representative_name: representativeName,
          representative_name_furigana: representativeFuriName,
          address: streetAddress,
          representative_phone_number: representativePhone,
          curator,
          curator_furigana: curatorFurigana,
          landline_number: landlineNumber,
          occupation: companyBusiness.find(item => item.value === selectCompany).label,
          ...infos
        };
        userData.infos = infos;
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
            <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.name')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <InputTextElement value={name} onChangeText={setName} />
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.furiName')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <InputTextElement value={furiName} onChangeText={setFuriName} />
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.mailAddress')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <InputTextElement
              defaultValue={userData.email}
              backgroundColor={colors.colorDisabled}
              value={userData.email}
              onFocus={() => Keyboard.dismiss()}
            />
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.phoneNumber')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <InputTextElement value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.gender')}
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
            <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.birthday')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <DatePicker
              style={styles.stylesSelectDate}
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
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.streetAddress')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <InputTextElement value={streetAddress} onChangeText={setStreetAddress} />
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.currentOccupation')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <View style={styles.width_65}>
              <RNPickerSelect
                placeholder={{
                  label: i18n.t('registerUserInformation.pleaseSelect'),
                  value: null,
                }}
                items={common.mainBusiness}
                onValueChange={setSelectBusiness}
                style={styles}
                useNativeAndroidPickerStyle={false}
                Icon={() => <DownBack style={styles.iconStyle} />}
              />
            </View>
          </HorizontalContainer>
        </>
      ) : (
        <>
          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.company_name')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <InputTextElement
              width="50%"
              value={companyName}
              onChangeText={setCompanyName}
            />
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.representative_name')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <InputTextElement
              width="50%"
              value={representativeName}
              onChangeText={setRepresentativeName}
            />
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.representative_furi_name')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <InputTextElement
              width="50%"
              value={representativeFuriName}
              onChangeText={setRepresentativeFuriName}
            />
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.streetAddress')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <InputTextElement
              width="50%"
              value={streetAddress}
              onChangeText={setStreetAddress}
            />
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0" textAlign="left">
              {i18n.t('registerUserInformation.representative_phone')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <InputTextElement
              width="50%"
              keyboardType="phone-pad"
              value={representativePhone}
              onChangeText={setRepresentativePhone}
            />
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0" textAlign="left">
              {i18n.t('registerUserInformation.person_in_charge_name')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <InputTextElement
              width="50%"
              value={curator}
              onChangeText={setCurator}
            />
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0" textAlign="left">
              {i18n.t('registerUserInformation.person_in_charge_furi_name')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <InputTextElement
              width="50%"
              value={curatorFurigana}
              onChangeText={setCuratorFurigana}
            />
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0" textAlign="left">
              {i18n.t('registerUserInformation.contact_phone')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <InputTextElement
              width="50%"
              keyboardType="phone-pad"
              value={landlineNumber}
              onChangeText={setLandlineNumber}
            />
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.mailAddress')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <InputTextElement
              editable={false}
              width="50%"
              defaultValue={userData.email}
              backgroundColor={colors.colorDisabled}
            />
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.occupation')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <View style={styles.width_50}>
              <RNPickerSelect
                placeholder={{
                  label: i18n.t('registerUserInformation.pleaseSelect'),
                  value: null,
                }}
                items={companyBusiness}
                onValueChange={(value) => setSelectCompany(value)}
                style={styles}
                useNativeAndroidPickerStyle={false}
                Icon={() => <DownBack style={styles.iconStyle} />}
              />
            </View>
          </HorizontalContainer>
        </>
      )}

      <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
        <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.aboutStoreOpeningExperience')}
          <TextWrapper color={colors.red}> ※</TextWrapper>
        </TextWrapper>
      </HorizontalContainer>

      <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
        <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.howManyTimesHaveYouOpenedAStore')}
          <TextWrapper color={colors.red}> ※</TextWrapper>
        </TextWrapper>
      </HorizontalContainer>

      <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
        <View style={styles.width_100_pl_5_pr_5}>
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

      <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
        <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.pleaseExplainTheDetailsOfTheStoreOpening')}
          <TextWrapper color={colors.red}> ※</TextWrapper>
        </TextWrapper>
      </HorizontalContainer>

      <TextWrapper marginTop="5" fontSize='13'>
        {i18n.t('registerUserInformation.ifThereIsNoEventNamePleaseEnterNone')}
      </TextWrapper>

      <HorizontalContainer style={styles.wrapperCheckbox} backgroundColor={colors.yellow}>
        <View style={styles.width_100_align_center}>
          <InputTextElement
            onChangeText={setStoreDesc}
            width="90%"
            placeholder={i18n.t('registerUserInformation.pleaseFillIn')}
          />
        </View>
      </HorizontalContainer>

      <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
        <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.questionOpenAStore')}
          <TextWrapper color={colors.red}> ※</TextWrapper>
        </TextWrapper>
      </HorizontalContainer>

      <HorizontalContainer style={styles.wrapperCheckbox} backgroundColor={colors.yellow}>
        <CheckBox
          onClick={() => setWorksHomepage(!worksHomepage)}
          isChecked={worksHomepage}
          checkBoxColor={colors.lightBlue}
        />
        <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.EWorksHomepage')}</TextWrapper>
      </HorizontalContainer>

      <HorizontalContainer style={styles.wrapperCheckbox} backgroundColor={colors.yellow}>
        <CheckBox
          onClick={() => setSns(!sns)}
          isChecked={sns}
          checkBoxColor={colors.lightBlue}
        />
        <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.SNS')}</TextWrapper>
      </HorizontalContainer>

      <HorizontalContainer style={styles.wrapperCheckbox} backgroundColor={colors.yellow}>
        <CheckBox
          onClick={() => setSignboard(!signboard)}
          isChecked={signboard}
          checkBoxColor={colors.lightBlue}
        />
        <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.Signboard')}</TextWrapper>
      </HorizontalContainer>

      <HorizontalContainer style={styles.wrapperCheckbox} backgroundColor={colors.yellow}>
        <CheckBox
          onClick={() => setAcquaintances(!acquaintances)}
          isChecked={acquaintances}
          checkBoxColor={colors.lightBlue}
        />
        <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.FamilyFriendsAcquaintances')}</TextWrapper>
      </HorizontalContainer>

      <HorizontalContainer style={styles.wrapperCheckbox} backgroundColor={colors.yellow}>
        <CheckBox
          onClick={() => setRelationship(!relationship)}
          isChecked={relationship}
          checkBoxColor={colors.lightBlue}
        />
        <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.flyer')}</TextWrapper>
      </HorizontalContainer>

      <HorizontalContainer style={styles.wrapperItemInformation} backgroundColor={colors.yellow}>
        <View style={styles.other_row}>
          <CheckBox
            onClick={() => setOther(!other)}
            isChecked={other}
            checkBoxColor={colors.lightBlue}
          />
          <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.Other')}</TextWrapper>
        </View>
        <InputTextElement
          onChangeText={setTypeKnowOther}
          placeholder={i18n.t('registerUserInformation.EntryField')}
        />
      </HorizontalContainer>

      <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
        <TextWrapper fontWeight="bold" marginTop="20">{i18n.t('registerUserInformation.pRAboutProductsForSale')}</TextWrapper>
      </HorizontalContainer>

      <HorizontalContainer style={styles.wrapperCheckbox} backgroundColor={colors.yellow}>
        <View style={styles.width_100_align_center}>
          <InputTextElement
            width="100%"
            placeholder={i18n.t('registerUserInformation.pleaseExplainTheProduct')}
            onChangeText={setPrProduct}
          />
        </View>
      </HorizontalContainer>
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
            <View>
              {validationErrorsIndividual.name ? (
                <TextWrapper
                  marginTop="10"
                  color={colors.red}
                  textAlign="left"
                >※{validationErrorsIndividual.name}
                </TextWrapper>
                    ) : null}
              {validationErrorsIndividual.furiName ? (
                <TextWrapper
                  marginTop="10"
                  color={colors.red}
                  textAlign="left"
                >※{validationErrorsIndividual.furiName}
                </TextWrapper>
                    ) : null}
              {validationErrorsIndividual.phone ? (
                <TextWrapper
                  marginTop="10"
                  color={colors.red}
                  textAlign="left"
                >※{validationErrorsIndividual.phone}
                </TextWrapper>
                    ) : null}
              {validationErrorsIndividual.streetAddress ? (
                <TextWrapper
                  marginTop="10"
                  color={colors.red}
                  textAlign="left"
                >※{validationErrorsIndividual.streetAddress}
                </TextWrapper>
                    ) : null}
              {validationErrorsIndividual.selectBusiness ? (
                <TextWrapper
                  marginTop="10"
                  color={colors.red}
                  textAlign="left"
                >※{validationErrorsIndividual.selectBusiness}
                </TextWrapper>
                    ) : null}
              {validationErrorsIndividual.openStoreTime ? (
                <TextWrapper
                  marginTop="10"
                  color={colors.red}
                  textAlign="left"
                >※{validationErrorsIndividual.openStoreTime}
                </TextWrapper>
                    ) : null}
              {validationErrorsIndividual.storeDesc ? (
                <TextWrapper
                  marginTop="10"
                  color={colors.red}
                  textAlign="left"
                >※{validationErrorsIndividual.storeDesc}
                </TextWrapper>
                    ) : null}
            </View>
          ) : (
            <View>
              {validationErrorsCorporation.companyName ? (
                <TextWrapper
                  marginTop="10"
                  color={colors.red}
                  textAlign="left"
                >※{validationErrorsCorporation.companyName}
                </TextWrapper>
               ) : null}
              {validationErrorsCorporation.representativeName ? (
                <TextWrapper
                  marginTop="10"
                  color={colors.red}
                  textAlign="left"
                >※{validationErrorsCorporation.representativeName}
                </TextWrapper>
               ) : null}
              {validationErrorsCorporation.representativeFuriName ? (
                <TextWrapper
                  marginTop="10"
                  color={colors.red}
                  textAlign="left"
                >※{validationErrorsCorporation.representativeFuriName}
                </TextWrapper>
               ) : null}
              {validationErrorsCorporation.streetAddress ? (
                <TextWrapper
                  marginTop="10"
                  color={colors.red}
                  textAlign="left"
                >※{validationErrorsCorporation.streetAddress}
                </TextWrapper>
               ) : null}
              {validationErrorsCorporation.representativePhone ? (
                <TextWrapper
                  marginTop="10"
                  color={colors.red}
                  textAlign="left"
                >※{validationErrorsCorporation.representativePhone}
                </TextWrapper>
               ) : null}
              {validationErrorsCorporation.curator ? (
                <TextWrapper
                  marginTop="10"
                  color={colors.red}
                  textAlign="left"
                >※{validationErrorsCorporation.curator}
                </TextWrapper>
               ) : null}
              {validationErrorsCorporation.curatorFurigana ? (
                <TextWrapper
                  marginTop="10"
                  color={colors.red}
                  textAlign="left"
                >※{validationErrorsCorporation.curatorFurigana}
                </TextWrapper>
               ) : null}
              {validationErrorsCorporation.landlineNumber ? (
                <TextWrapper
                  marginTop="10"
                  color={colors.red}
                  textAlign="left"
                >※{validationErrorsCorporation.landlineNumber}
                </TextWrapper>
               ) : null}
              {validationErrorsCorporation.selectCompany ? (
                <TextWrapper
                  marginTop="10"
                  color={colors.red}
                  textAlign="left"
                >※{validationErrorsCorporation.selectCompany}
                </TextWrapper>
               ) : null}
              {validationErrorsCorporation.openStoreTime ? (
                <TextWrapper
                  marginTop="10"
                  color={colors.red}
                  textAlign="left"
                >※{validationErrorsCorporation.openStoreTime}
                </TextWrapper>
               ) : null}
              {validationErrorsCorporation.storeDesc ? (
                <TextWrapper
                  marginTop="10"
                  color={colors.red}
                  textAlign="left"
                >※{validationErrorsCorporation.storeDesc}
                </TextWrapper>
               ) : null}
            </View>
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
