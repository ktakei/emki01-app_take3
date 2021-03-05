import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StatusBar } from 'react-native';
import 'moment/locale/ja';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview';
import DateTimePickerModal from "react-native-modal-datetime-picker";
import CheckBox from 'react-native-check-box';
import moment from 'moment';
import AntDesign from 'react-native-vector-icons/AntDesign';
import styles from '../../../styles/home/searchEvent';
import i18n from '../../../translations';
import InputText from '../../../components/TextInput';
import colors from '../../../styles/colors';
import ButtonComponent from '../../../components/ButtonComponent';
import { TextWrapper } from '../../../styles/styledComponent';

export default function SearchEvent ({ navigation }) {
  const [dateTime, setDateTime] = useState(null);
  const [endDateTime, setEndDateTime] = useState(null);
  const [recruitmentPeriod, setRecruitmentPeriod] = useState(null);

  const [keyword, setKeyword] = useState('');
  const [venue, setVenue] = useState('');
  const [priceFrom, setPriceFrom] = useState('');
  const [priceTo, setPriceTo] = useState('');

  const [participating, setParticipating] = useState(false);
  const [participated, setParticipated] = useState(false);
  const [reserved, setReserved] = useState(false);
  const [canceled, setCanceled] = useState(false);
  const [unsettled, setUnsettled] = useState(false);
  const [Settled, setSettled] = useState(false);

  const [dateTimeVisibility, setDateTimeVisibility] = useState(false);
  const [endDateTimeVisibility, setEndDateTimeVisibility] = useState(false);
  const [recruitmentPeriodVisibility, setRecruitmentPeriodVisibility] = useState(false);

  const handleConfirmDateTime = (date) => {
    setDateTime(moment(date).format('YYYY-MM-DD'))
    setDateTimeVisibility(false);
  };

  const handleConfirmEndDateTime = (date) => {
    setEndDateTime(moment(date).format('YYYY-MM-DD'))
    setEndDateTimeVisibility(false);
  };

  const handleConfirmRecruitmentPeriod = (date) => {
    setRecruitmentPeriod(moment(date).format('YYYY-MM-DD'))
    setRecruitmentPeriodVisibility(false);
  };

  const handleSearch = () => {
    const data = {
      keyword,
      start_date: dateTime,
      end_date: endDateTime,
      expired_date: recruitmentPeriod,
      address: venue,
      // eslint-disable-next-line radix
      price_from: parseInt(priceFrom),
      // eslint-disable-next-line radix
      price_to: parseInt(priceTo),
      reserved,
      under_reservation: canceled,
      settled: Settled,
      unsettled,
      participating,
      participated
    }
    navigation.navigate("DataSearchEvent", { data });
  }

  const handleClearData = () => {
    setKeyword('');
    setVenue('');
    setPriceFrom('');
    setPriceTo('');
    setParticipating(false);
    setParticipated(false);
    setReserved(false);
    setCanceled(false);
    setUnsettled(false);
    setSettled(false);
    setDateTime(null);
    setEndDateTime(null);
    setRecruitmentPeriod(null);
  }

  return (
    <>
      <KeyboardAwareScrollView
        style={{ backgroundColor: colors.lightYellow }}
        scrollEnabled
        enableOnAndroid
        enableAutomaticScroll
        showsVerticalScrollIndicator={false}
      >
        <StatusBar barStyle="dark-content" />
        <View style={styles.marginBottom_10}>
          <View style={[styles.textTitle, styles.viewTitle]} />

          <>
            <View style={styles.viewItem}>
              <View style={styles.col_2_center}>
                <Text style={styles.textTitle}>
                  {i18n.t("searchEvent.keyword")}
                </Text>
              </View>

              <View style={styles.viewInput}>
                <InputText
                  style={styles.stylesInput}
                  placeholder={i18n.t("searchEvent.enterSearchKeyword")}
                  placeholderTextColor={colors.placeholderDate}
                  autoCapitalize="none"
                  value={keyword}
                  onChangeText={setKeyword}
                  removeText={() => setKeyword('')}
                  textAlign='right'
                />
              </View>
            </View>
          </>

          <>
            <View style={[styles.viewItem, styles.paddingVertical_10]}>
              <View style={styles.col_2_center}>
                <Text style={styles.textTitle}>
                  {i18n.t("searchEvent.startDate")}
                </Text>
              </View>

              <View style={[styles.viewInput, styles.paddingBottom_0 ]}>
                <View style={styles.col_1}>
                  {dateTime === null ? (
                    <TouchableOpacity
                      style={styles.placeholderDate}
                      activeOpacity={0.8}
                      onPress={() => setDateTimeVisibility(true)}
                    >
                      <Text style={styles.placeholderDateText}>
                        {i18n.t("searchEvent.pleaseSelectADateAndTime")}
                      </Text>
                    </TouchableOpacity>
                  ) : (
                    <View style={styles.viewDate}>
                      <Text style={styles.colorDateText}>{dateTime}</Text>
                      <TouchableOpacity
                        style={[styles.buttonRemove, styles.marginLeft_15]}
                        onPress={() => setDateTime(null)}
                      >
                        <AntDesign
                          name="closecircle"
                          color={colors.blurYellow}
                          size={20}
                        />
                      </TouchableOpacity>
                    </View>
                  )}
                </View>

                <DateTimePickerModal
                  isVisible={dateTimeVisibility}
                  mode="date"
                  format="YYYY/MM/DD"
                  onConfirm={handleConfirmDateTime}
                  onCancel={() => setDateTimeVisibility(false)}
                  cancelTextIOS={i18n.t('common.cancel')}
                  confirmTextIOS={i18n.t('common.confirm')}
                  locale="ja"
                  headerTextIOS={i18n.t('common.pickerADate')}
                />
              </View>
            </View>
          </>

          <>
            <View style={[styles.viewItem, styles.paddingVertical_10]}>
              <View style={styles.col_2_center}>
                <Text style={styles.textTitle}>
                  {i18n.t("searchEvent.endDate")}
                </Text>
              </View>

              <View style={[styles.viewInput, styles.paddingBottom_0 ]}>
                <View style={styles.col_1}>
                  {endDateTime === null ? (
                    <TouchableOpacity
                      style={styles.placeholderDate}
                      activeOpacity={0.8}
                      onPress={() => setEndDateTimeVisibility(true)}
                    >
                      <Text style={styles.placeholderDateText}>
                        {i18n.t("searchEvent.pleaseSelectADateAndTime")}
                      </Text>
                    </TouchableOpacity>
                  ) : (
                    <View style={styles.viewDate}>
                      <Text style={styles.colorDateText}>{endDateTime}</Text>
                      <TouchableOpacity
                        style={[styles.buttonRemove, styles.marginLeft_15]}
                        onPress={() => setEndDateTime(null)}
                      >
                        <AntDesign
                          name="closecircle"
                          color={colors.blurYellow}
                          size={20}
                        />
                      </TouchableOpacity>
                    </View>
                  )}
                </View>

                <DateTimePickerModal
                  isVisible={endDateTimeVisibility}
                  mode="date"
                  format="YYYY/MM/DD"
                  onConfirm={handleConfirmEndDateTime}
                  onCancel={() => setEndDateTimeVisibility(false)}
                  cancelTextIOS={i18n.t('common.cancel')}
                  confirmTextIOS={i18n.t('common.confirm')}
                  locale="ja"
                  headerTextIOS={i18n.t('common.pickerADate')}
                />
              </View>
            </View>
          </>

          <>
            <View style={[styles.viewItem, styles.paddingVertical_10]}>
              <View style={styles.col_2_center}>
                <Text style={styles.textTitle}>
                  {i18n.t("searchEvent.recruitmentDeadlineDate")}
                </Text>
              </View>

              <View style={[styles.viewInput, styles.paddingBottom_0 ]}>
                <View style={styles.col_1}>
                  {recruitmentPeriod === null ? (
                    <TouchableOpacity
                      style={styles.placeholderDate}
                      activeOpacity={0.8}
                      onPress={() => setRecruitmentPeriodVisibility(true)}
                    >
                      <Text style={styles.placeholderDateText}>
                        {i18n.t("searchEvent.pleaseSelectADateAndTime")}
                      </Text>
                    </TouchableOpacity>
                  ) : (
                    <View style={styles.viewDate}>
                      <Text style={styles.colorDateText}>{recruitmentPeriod}</Text>
                      <TouchableOpacity
                        style={[styles.buttonRemove, styles.marginLeft_15]}
                        onPress={() => setEndDateTime(null)}
                      >
                        <AntDesign
                          name="closecircle"
                          color={colors.blurYellow}
                          size={20}
                        />
                      </TouchableOpacity>
                    </View>
                  )}
                </View>

                <DateTimePickerModal
                  isVisible={recruitmentPeriodVisibility}
                  mode="date"
                  format="YYYY/MM/DD"
                  onConfirm={handleConfirmRecruitmentPeriod}
                  onCancel={() => setRecruitmentPeriodVisibility(false)}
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
              <View style={styles.col_2_center}>
                <Text style={styles.textTitle}>
                  {i18n.t("searchEvent.venue")}
                </Text>
              </View>

              <View style={styles.viewInput}>
                <InputText
                  style={styles.stylesInput}
                  placeholder={i18n.t("searchEvent.pleaseEnter")}
                  placeholderTextColor={colors.placeholderDate}
                  autoCapitalize="none"
                  value={venue}
                  onChangeText={setVenue}
                  removeText={() => setVenue('')}
                  textAlign='right'
                />
              </View>
            </View>
          </>

          <>
            <View style={styles.viewTitle}>
              <Text style={[styles.textTitle, styles.fontSize_16]}>
                {i18n.t("searchEvent.status")}
              </Text>
            </View>

            <View style={[styles.viewItem, styles.borderBottom, styles.col_1]}>
              <View style={styles.viewInput}>
                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_3}
                    checkBoxColor={colors.blurYellow}
                    onClick={() => setParticipating(!participating)}
                    isChecked={participating}
                    checkedCheckBoxColor={colors.yellowColor}
                  />
                  <TextWrapper fontSize="14" marginTop="5" color={colors.darkGrey}>
                    {i18n.t("searchEvent.participating")}
                  </TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_3}
                    checkBoxColor={colors.blurYellow}
                    onClick={() => setReserved(!reserved)}
                    isChecked={reserved}
                    checkedCheckBoxColor={colors.yellowColor}
                  />
                  <TextWrapper fontSize="14" marginTop="5" color={colors.darkGrey}>
                    {i18n.t("searchEvent.reserved")}
                  </TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_3}
                    checkBoxColor={colors.blurYellow}
                    onClick={() => setUnsettled(!unsettled)}
                    isChecked={unsettled}
                    checkedCheckBoxColor={colors.yellowColor}
                  />
                  <TextWrapper fontSize="14" marginTop="5" color={colors.darkGrey}>
                    {i18n.t("searchEvent.unsettled")}
                  </TextWrapper>
                </View>
              </View>
              <View style={styles.viewInput}>
                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_3}
                    checkBoxColor={colors.blurYellow}
                    onClick={() => setParticipated(!participated)}
                    isChecked={participated}
                    checkedCheckBoxColor={colors.yellowColor}
                  />
                  <TextWrapper fontSize="14" marginTop="5" textAlign="left" color={colors.darkGrey}>
                    {i18n.t("searchEvent.participated")}
                  </TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_3}
                    checkBoxColor={colors.blurYellow}
                    onClick={() => setCanceled(!canceled)}
                    isChecked={canceled}
                    checkedCheckBoxColor={colors.yellowColor}
                  />
                  <TextWrapper fontSize="14" marginTop="5" textAlign="left" color={colors.darkGrey}>
                    {i18n.t("searchEvent.canceled")}
                  </TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_3}
                    checkBoxColor={colors.blurYellow}
                    onClick={() => setSettled(!Settled)}
                    isChecked={Settled}
                    checkedCheckBoxColor={colors.yellowColor}
                  />
                  <TextWrapper fontSize="14" marginTop="5" textAlign="left" color={colors.darkGrey}>
                    {i18n.t("searchEvent.settled")}
                  </TextWrapper>
                </View>
              </View>
            </View>
          </>

          <>
            <View style={styles.viewTitle}>
              <Text style={[styles.textTitle, styles.fontSize_16]}>
                {i18n.t("searchEvent.storeOpeningFee")}
              </Text>
            </View>

            <View style={styles.viewItem}>
              <View style={styles.col_2_center}>
                <Text style={styles.textTitle}>
                  {i18n.t("searchEvent.minimumCharge")}
                </Text>
              </View>

              <View style={styles.viewInput}>
                <InputText
                  style={styles.stylesInput}
                  placeholder={i18n.t("searchEvent.pleaseEnter")}
                  placeholderTextColor={colors.placeholderDate}
                  autoCapitalize="none"
                  value={priceFrom}
                  onChangeText={setPriceFrom}
                  removeText={() => setPriceFrom('')}
                  textAlign='right'
                  keyboardType="phone-pad"
                />
              </View>
            </View>

            <View style={styles.viewItem}>
              <View style={styles.col_2_center}>
                <Text style={styles.textTitle}>
                  {i18n.t("searchEvent.maximumPrice")}
                </Text>
              </View>

              <View style={styles.viewInput}>
                <InputText
                  style={styles.stylesInput}
                  placeholder={i18n.t("searchEvent.pleaseEnter")}
                  placeholderTextColor={colors.placeholderDate}
                  autoCapitalize="none"
                  value={priceTo}
                  keyboardType="phone-pad"
                  onChangeText={setPriceTo}
                  removeText={() => setPriceTo('')}
                  textAlign='right'
                />
              </View>
            </View>
          </>
        </View>
      </KeyboardAwareScrollView>

      <View style={styles.wrapperButton}>
        <ButtonComponent
          fontSize="14"
          height="40"
          paddingLeft="5"
          labelColor={colors.labelColorGrey}
          fontWeight="bold"
          backgroundColor={colors.white}
          title={i18n.t("searchEvent.resetConditions")}
          onPress={() => {handleClearData()}}
        />

        <ButtonComponent
          fontSize="14"
          paddingLeft="50"
          paddingRight="50"
          height="40"
          borderRadius="30"
          labelColor={colors.white}
          fontWeight="bold"
          backgroundColor={colors.yellowColor}
          title={i18n.t("searchEvent.searchByThisCondition")}
          onPress={() => {handleSearch()}}
        />
      </View>
    </>
  );
}
