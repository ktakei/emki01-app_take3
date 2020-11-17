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

  useEffect(() => {
    if (selectIndividual === 0) {
      if (name === '' || furiName === '' ||
        phone === '' || streetAddress === '' ||
        selectBusiness === null || openStoreTime === null ||
        storeDesc === '' || (!worksHomepage && !sns && !signboard && !acquaintances && !relationship && !other)) {
          setCanNext(false);
      } else {
        setCanNext(true);
      }
    } else if (companyName === '' || representativeName === '' ||
        representativeFuriName === '' || representativePhone === '' ||
        curator === '' || curatorFurigana === '' || landlineNumber === '' ||
        selectCompany === null || openStoreTime === null || storeDesc === '' ||
        (!worksHomepage && !sns && !signboard && !acquaintances && !relationship && !other)
      ) {
        setCanNext(false);
      } else {
        setCanNext(true);
      }
  }, [selectIndividual, name, furiName, phone,
    selectGender, streetAddress, selectBusiness, openStoreTime, storeDesc,
    worksHomepage, sns, signboard, acquaintances, relationship, other,
    companyName, representativeName, representativeFuriName, representativePhone,
    curator, curatorFurigana, landlineNumber, selectCompany
  ]);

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

          <TextWrapper color={colors.red} textAlign="left">
            ※ {i18n.t('registerUserInformation.isRequiredItem')}
          </TextWrapper>

          {renderInformationRegister()}

        </VerticalContainer>
        <View style={styles.marginTop_20} />
      </KeyboardAwareScrollView>
      <View style={styles.wrapperButton}>
        <View style={styles.alignItems_center}>
          <ButtonComponent
            disabled={!canNext}
            fontSize="30"
            height="55"
            width="130"
            isArrowRight
            backgroundColor={!canNext ? colors.colorDisabled : colors.lightBlue}
            title={i18n.t('registerUserInformation.next')}
            onPress={() => {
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
              } else {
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
              }
              userData.info = info;
              dispatch(updateUserData(userData));
              navigation.navigate('RegisterItem', {
                selectIndividual,
              });
            }}
          />
        </View>
      </View>
    </>
  );
}

export default RegisterUserInformation;
