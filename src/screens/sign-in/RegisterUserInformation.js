import React, { useState } from 'react';
import { View, StatusBar } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview';
import RadioForm from 'react-native-simple-radio-button';
import RNPickerSelect from 'react-native-picker-select';
import CheckBox from 'react-native-check-box';
import moment from 'moment';
import DatePicker from 'react-native-datepicker';
import { VerticalContainer, TextWrapper, HorizontalContainer } from '../../styles/styledComponent';
import colors from '../../styles/colors';
import { styles, InputTextElement } from '../../styles/sign-in/registerUserInformation';
import ButtonComponent from '../../components/ButtonComponent';
import StepIndicatorComponent from '../../styles/component/StepIndicatorComponent';
import i18n from '../../translations';
import DownBack from '../../../assets/images/icons/downBack';
import common from '../../constants/Common';

const currentDate = moment()
  .utcOffset('+08:00')
  .format('YYYY-MM-DD');

const RegisterUserInformation = ({ navigation }) => {
  const [selectGender, setSelectGender] = useState(0);
  const [selectIndividual, SetSelectIndividual] = useState(0);
  const [showHideCalendar, setValueShowHideCalendar] = useState(false);
  const [valueCalendar, setValueCalendar] = useState('');
  const [colorCalendar, setColorCalendar] = useState('');
  const [selectBusiness, setSelectBusiness] = useState('');
  const [selectCompany, setSelectCompany] = useState('');
  const [worksHomepage, setWorksHomepage] = useState(false);
  const [sns, setSns] = useState(false);
  const [signboard, setSignboard] = useState(false);
  const [acquaintances, setAcquaintances] = useState(false);
  const [relationship, setRelationship] = useState(false);
  const [other, setOther] = useState(false);

  const [birthday, SetBirthday] = useState(currentDate);
  const [disabledButton, setDisabledButton] = useState(true);

  const toggleShowHideCalendar = () => {
    setValueShowHideCalendar(!showHideCalendar)
  };

  const handleChangeCalendar = (day) => {
    setValueCalendar(day.dateString);
    setColorCalendar({[day.dateString]:{selected: true, selectedColor: colors.lightBlue}});
    setValueShowHideCalendar(false);
  };

  const renderInformationRegister = () => (
    <>
      {selectIndividual === 0 ? (
        <>
          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.name')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <InputTextElement />
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.friGaNa')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <InputTextElement />
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.mailAddress')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <InputTextElement
              defaultValue="dien.nv@deha-soft.com"
              backgroundColor={colors.colorDisabled}
            />
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.phoneNumber')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <InputTextElement />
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
              placeholder="yyyy/mm/dd"
              confirmBtnText="確認"
              cancelBtnText="キャンセル"
              format="YYYY/MM/DD"
              minDate="1900-01-01"
              customStyles={{
                dateIcon: {
                  position: 'absolute',
                  right: 0,
                  top: 4,
                  marginLeft: 0
                },
              }}
              onDateChange={(date) => SetBirthday(date)}
            />
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.streetAddress')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <InputTextElement />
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
                onValueChange={(value) => setSelectBusiness(value)}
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
            <InputTextElement />
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.representative_name')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <InputTextElement />
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0" textAlign="left">
              {i18n.t('registerUserInformation.representative_furi_name')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <InputTextElement width="50%" />
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.streetAddress')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <InputTextElement />
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0" textAlign="left">
              {i18n.t('registerUserInformation.representative_phone')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <InputTextElement />
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0" textAlign="left">
              {i18n.t('registerUserInformation.person_in_charge_name')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <InputTextElement />
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0" textAlign="left">
              {i18n.t('registerUserInformation.person_in_charge_furi_name')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <InputTextElement width="50%" />
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0" textAlign="left">
              {i18n.t('registerUserInformation.contact_phone')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <InputTextElement width="50%" />
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.mailAddress')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <InputTextElement
              defaultValue="dien.nv@deha-soft.com"
              backgroundColor={colors.colorDisabled}
            />
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerUserInformation.occupation')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
            <View style={styles.width_65}>
              <RNPickerSelect
                placeholder={{
                  label: i18n.t('registerUserInformation.pleaseSelect'),
                  value: null,
                }}
                items={common.mainBusiness}
                onValueChange={(value) => setSelectCompany(value)}
                style={styles}
                // value={shipperInfo.vehicle_id || ''}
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
            placeholder={{}}
            items={common.annualIncomeInformation}
            style={styles}
            // value={shipperInfo.vehicle_id || ''}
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
          <InputTextElement width="90%" placeholder={i18n.t('registerUserInformation.pleaseFillIn')} />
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
        <InputTextElement placeholder={i18n.t('registerUserInformation.EntryField')} />
      </HorizontalContainer>

      <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
        <TextWrapper fontWeight="bold" marginTop="20">{i18n.t('registerUserInformation.pRAboutProductsForSale')}</TextWrapper>
      </HorizontalContainer>

      <HorizontalContainer style={styles.wrapperCheckbox} backgroundColor={colors.yellow}>
        <View style={styles.width_100_align_center}>
          <InputTextElement width="100%" placeholder={i18n.t('registerUserInformation.pleaseExplainTheProduct')} />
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
            fontSize="30"
            height="55"
            width="130"
            isArrowRight
            backgroundColor={colors.lightBlue}
            title={i18n.t('registerUserInformation.next')}
            onPress={() => navigation.navigate('RegisterItem', {
              selectIndividual
            })}
          />
        </View>
      </View>
    </>
  );
}

export default RegisterUserInformation;
