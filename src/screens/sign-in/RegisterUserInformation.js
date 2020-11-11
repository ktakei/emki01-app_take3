import React, { useState } from 'react';
import { View, StatusBar } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview';
import RadioForm from 'react-native-simple-radio-button';
import {Calendar} from 'react-native-calendars';
import RNPickerSelect from 'react-native-picker-select';
import CheckBox from 'react-native-check-box';
import { VerticalContainer, TextWrapper, HorizontalContainer } from '../../styles/styledComponent';
import colors from '../../styles/colors';
import { styles, InputTextElement } from '../../styles/sign-in/registerUserInformation';
import ButtonComponent from '../../components/ButtonComponent';
import StepIndicatorComponent from '../../styles/component/StepIndicatorComponent';
import i18n from '../../translations';
import CalendarInput from '../../../assets/images/icons/calendar';
import DownBack from '../../../assets/images/icons/downBack';
import common from '../../constants/Common';
import { DatepickerComponent } from '../../styles/component/DatepickerComponent';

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
  const [relationship, setRelationship] = useState(false);
  const [other, setOther] = useState(false);

  const [birthday, SetBirthday] = useState(null);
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
      <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
        <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerSellerInformation.name')}
          <TextWrapper color={colors.red}> ※</TextWrapper>
        </TextWrapper>
        <InputTextElement />
      </HorizontalContainer>

      <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
        <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerSellerInformation.friGaNa')}
          <TextWrapper color={colors.red}> ※</TextWrapper>
        </TextWrapper>
        <InputTextElement />
      </HorizontalContainer>

      <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
        <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerSellerInformation.mailAddress')}
          <TextWrapper color={colors.red}> ※</TextWrapper>
        </TextWrapper>
        <InputTextElement
          defaultValue="dien.nv@deha-soft.com"
          backgroundColor={colors.colorDisabled}
        />
      </HorizontalContainer>

      <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
        <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerSellerInformation.phoneNumber')}
          <TextWrapper color={colors.red}> ※</TextWrapper>
        </TextWrapper>
        <InputTextElement />
      </HorizontalContainer>

      {selectIndividual === 0 ? (
        <>
          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerSellerInformation.gender')}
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

          {/* <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}> */}
          {/*  <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerSellerInformation.birthday')} */}
          {/*    <TextWrapper color={colors.red}> ※</TextWrapper> */}
          {/*  </TextWrapper> */}
          {/*  <InputTextElement editable={false} defaultValue={valueCalendar} /> */}
          {/*  <CalendarInput */}
          {/*    style={styles.iconCalendar} */}
          {/*    onPress={toggleShowHideCalendar} */}
          {/*  /> */}
          {/* </HorizontalContainer> */}

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <DatepickerComponent
              date={birthday}
              labelStyle={{ width: 85 }}
              onSelect={(date) => {
                SetBirthday(date);
                setDisabledButton(false);
              }}
              labelInput={i18n.t('registerSellerInformation.birthday')}
              isRequired
            />
          </HorizontalContainer>

          {/* {showHideCalendar && ( */}
          {/*  <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}> */}
          {/*    <TextWrapper marginTop="0" /> */}
          {/*    <View style={styles.calendarStyles}> */}
          {/*      <Calendar */}
          {/*        language="ja" */}
          {/*        markedDates={colorCalendar} */}
          {/*        onDayPress={(day) => {handleChangeCalendar(day)}} */}
          {/*      /> */}
          {/*    </View> */}
          {/*  </HorizontalContainer> */}
          {/* )} */}
        </>
      ) : (
        <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
          <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerSellerInformation.landlineNumber')}
            <TextWrapper color={colors.red}> ※</TextWrapper>
          </TextWrapper>
          <InputTextElement />
        </HorizontalContainer>
      )}

      <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
        <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerSellerInformation.streetAddress')}
          <TextWrapper color={colors.red}> ※</TextWrapper>
        </TextWrapper>
        <InputTextElement />
      </HorizontalContainer>

      {selectIndividual === 0 ? (
        <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
          <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerSellerInformation.currentOccupation')}
            <TextWrapper color={colors.red}> ※</TextWrapper>
          </TextWrapper>
          <View style={styles.width_65}>
            <RNPickerSelect
              placeholder={{
                label: i18n.t('registerSellerInformation.pleaseSelect'),
                value: null,
              }}
              items={common.mainBusiness}
              onValueChange={(value) => setSelectBusiness(value)}
              style={styles}
              // value={shipperInfo.vehicle_id || ''}
              useNativeAndroidPickerStyle={false}
              Icon={() => <DownBack style={styles.iconStyle} />}
            />
          </View>
        </HorizontalContainer>
       ) : (
         <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
           <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerSellerInformation.occupation')}
             <TextWrapper color={colors.red}> ※</TextWrapper>
           </TextWrapper>
           <View style={styles.width_65}>
             <RNPickerSelect
               placeholder={{
                label: i18n.t('registerSellerInformation.pleaseSelect'),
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
       )}

      {selectIndividual === 0 ? (
        <>
          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerSellerInformation.aboutStoreOpeningExperience')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
          </HorizontalContainer>

          <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
            <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerSellerInformation.howManyTimesHaveYouOpenedAStore')}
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
            <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerSellerInformation.pleaseExplainTheDetailsOfTheStoreOpening')}
              <TextWrapper color={colors.red}> ※</TextWrapper>
            </TextWrapper>
          </HorizontalContainer>

          <TextWrapper marginTop="5" fontSize='13'>
            {i18n.t('registerSellerInformation.ifThereIsNoEventNamePleaseEnterNone')}
          </TextWrapper>

          <HorizontalContainer style={styles.wrapperCheckbox} backgroundColor={colors.yellow}>
            <View style={styles.width_100_align_center}>
              <InputTextElement width="90%" placeholder={i18n.t('registerSellerInformation.pleaseFillIn')} />
            </View>
          </HorizontalContainer>
        </>
      ) : (
        <View style={styles.marginTop_20} />
      )}

      <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
        <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerSellerInformation.questionOpenAStore')}
          <TextWrapper color={colors.red}> ※</TextWrapper>
        </TextWrapper>
      </HorizontalContainer>

      <HorizontalContainer style={styles.wrapperCheckbox} backgroundColor={colors.yellow}>
        <CheckBox
          onClick={() => setWorksHomepage(!worksHomepage)}
          isChecked={worksHomepage}
          checkBoxColor={colors.lightBlue}
        />
        <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerSellerInformation.EWorksHomepage')}</TextWrapper>
      </HorizontalContainer>

      <HorizontalContainer style={styles.wrapperCheckbox} backgroundColor={colors.yellow}>
        <CheckBox
          onClick={() => setSns(!sns)}
          isChecked={sns}
          checkBoxColor={colors.lightBlue}
        />
        <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerSellerInformation.SNS')}</TextWrapper>
      </HorizontalContainer>

      <HorizontalContainer style={styles.wrapperCheckbox} backgroundColor={colors.yellow}>
        <CheckBox
          onClick={() => setSignboard(!signboard)}
          isChecked={signboard}
          checkBoxColor={colors.lightBlue}
        />
        <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerSellerInformation.Signboard')}</TextWrapper>
      </HorizontalContainer>

      <HorizontalContainer style={styles.wrapperCheckbox} backgroundColor={colors.yellow}>
        <CheckBox
          onClick={() => setRelationship(!relationship)}
          isChecked={relationship}
          checkBoxColor={colors.lightBlue}
        />
        <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerSellerInformation.FamilyFriendsAcquaintances')}</TextWrapper>
      </HorizontalContainer>

      <HorizontalContainer style={styles.wrapperCheckbox} backgroundColor={colors.yellow}>
        <CheckBox
          onClick={() => setRelationship(!relationship)}
          isChecked={relationship}
          checkBoxColor={colors.lightBlue}
        />
        <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerSellerInformation.flyer')}</TextWrapper>
      </HorizontalContainer>

      <HorizontalContainer style={styles.wrapperItemInformation} backgroundColor={colors.yellow}>
        <View style={styles.other_row}>
          <CheckBox
            onClick={() => setOther(!other)}
            isChecked={other}
            checkBoxColor={colors.lightBlue}
          />
          <TextWrapper fontWeight="bold" marginTop="0">{i18n.t('registerSellerInformation.Other')}</TextWrapper>
        </View>
        <InputTextElement placeholder={i18n.t('registerSellerInformation.EntryField')} />
      </HorizontalContainer>

      <HorizontalContainer backgroundColor={colors.yellow} style={styles.wrapperItemInformation}>
        <TextWrapper fontWeight="bold" marginTop="20">{i18n.t('registerSellerInformation.pRAboutProductsForSale')}</TextWrapper>
      </HorizontalContainer>

      <HorizontalContainer style={styles.wrapperCheckbox} backgroundColor={colors.yellow}>
        <View style={styles.width_100_align_center}>
          <InputTextElement width="100%" placeholder={i18n.t('registerSellerInformation.pleaseExplainTheProduct')} />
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
            {i18n.t('registerSellerInformation.basicInformationRegistration')}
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
            ※ {i18n.t('registerSellerInformation.isRequiredItem')}
          </TextWrapper>

          {renderInformationRegister()}

        </VerticalContainer>
        <View style={styles.marginTop_20} />
      </KeyboardAwareScrollView>
      <View style={styles.wrapperButton} backgroundColor={colors.yellow}>
        <View style={styles.marginLeft_20}>
          <ButtonComponent
            fontSize="25"
            height="45"
            width="120"
            isArrowRight
            backgroundColor={colors.lightBlue}
            title={i18n.t('registerSellerInformation.next')}
            onPress={() => navigation.navigate('RegisterItem')}
          />
        </View>
      </View>
    </>
  );
}

export default RegisterUserInformation;
