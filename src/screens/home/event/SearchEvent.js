import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StatusBar } from 'react-native';
import 'moment/locale/ja';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview';
import DateTimePickerModal from "react-native-modal-datetime-picker";
import CheckBox from 'react-native-check-box';
import moment from 'moment';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import styles from '../../../styles/home/searchEvent';
import i18n from '../../../translations';
import InputText from '../../../components/TextInput';
import colors from '../../../styles/colors';
import ButtonComponent from '../../../components/ButtonComponent';
import { TextWrapper } from '../../../styles/styledComponent';

const currentDate = moment()
  .utcOffset('+07:00')
  .format('YYYY-MM-DD h:mm a')

export default function SearchEvent ({ route, navigation }) {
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
  const [underReservation, setUnderReservation] = useState(false);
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
      keyword: keyword,
      start_date: dateTime,
      end_date: endDateTime,
      expired_date: recruitmentPeriod,
      address: venue,
      price_from: parseInt(priceFrom),
      price_to: parseInt(priceTo),
      reserved: reserved,
      under_reservation: underReservation,
      settled: Settled,
      unsettled: unsettled,
      participating: participating,
      participated: participated
    }
    navigation.navigate("DataSearchEvent", { data });
  }

  return (
    <>
      {/* <LoadingComponent loading={loading} /> */}
      <KeyboardAwareScrollView
        style={{ backgroundColor: colors.white }}
        scrollEnabled
        enableOnAndroid
        enableAutomaticScroll
        showsVerticalScrollIndicator={false}
      >
        <StatusBar barStyle="dark-content" />
        <View style={styles.marginBottom_10}>
          <>
            <View style={styles.viewTitle}>
              <Text style={styles.textTitle}>
                {i18n.t("searchEvent.keyword")}
              </Text>
            </View>

            <View style={styles.viewItem}>
              <View style={styles.viewInput}>
                <InputText
                  placeholder={i18n.t("searchEvent.enterSearchKeyword")}
                  placeholderTextColor={colors.colorDisabled}
                  autoCapitalize="none"
                  value={keyword}
                  onChangeText={setKeyword}
                />
              </View>

              <View style={styles.viewButton}>
                <ButtonComponent
                  height="30"
                  labelColor={colors.black}
                  fontWeight="normal"
                  backgroundColor={colors.white}
                  borderWidth={1}
                  borderColor={colors.colorDisabled}
                  title={i18n.t("searchEvent.erase")}
                  onPress={() => setKeyword('')}
                />
              </View>
            </View>
          </>

          <>
            <View style={styles.viewTitle}>
              <Text style={styles.textTitle}>
                {i18n.t("searchEvent.dateAndTime")}
              </Text>
            </View>

            <View style={styles.viewItem}>
              <View style={styles.viewInput}>
                <TouchableOpacity activeOpacity={0.8} onPress={() => setDateTimeVisibility(true)}>
                  <InputText
                    disabled={false}
                    defaultValue={dateTime}
                  />
                  <FontAwesome
                    name="calendar-o"
                    size={15}
                    style={styles.positionAbsolute}
                  />
                </TouchableOpacity>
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

              <View style={styles.viewButton}>
                <ButtonComponent
                  height="30"
                  labelColor={colors.black}
                  fontWeight="normal"
                  backgroundColor={colors.white}
                  borderWidth={1}
                  borderColor={colors.colorDisabled}
                  title={i18n.t("searchEvent.release")}
                  onPress={() => {console.log(2)}}
                />
              </View>
            </View>
          </>

          <>
            <View style={styles.viewTitle}>
              <Text style={styles.textTitle}>
                {i18n.t("searchEvent.endDateAndTime")}
              </Text>
            </View>

            <View style={styles.viewItem}>
              <View style={styles.viewInput}>
                <TouchableOpacity activeOpacity={0.8} onPress={() => setEndDateTimeVisibility(true)}>
                  <InputText
                    disabled={false}
                    defaultValue={endDateTime}
                  />
                  <FontAwesome
                    name="calendar-o"
                    size={15}
                    style={styles.positionAbsolute}
                  />
                </TouchableOpacity>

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

              <View style={styles.viewButton}>
                <ButtonComponent
                  height="30"
                  labelColor={colors.black}
                  fontWeight="normal"
                  backgroundColor={colors.white}
                  borderWidth={1}
                  borderColor={colors.colorDisabled}
                  title={i18n.t("searchEvent.release")}
                  onPress={() => {console.log(3)}}
                />
              </View>
            </View>
          </>

          <>
            <View style={styles.viewTitle}>
              <Text style={styles.textTitle}>
                {i18n.t("searchEvent.recruitmentDeadlineDate")}
              </Text>
            </View>

            <View style={styles.viewItem}>
              <View style={styles.viewInput}>
                <TouchableOpacity activeOpacity={0.8} onPress={() => setRecruitmentPeriodVisibility(true)}>
                  <InputText
                    disabled={false}
                    defaultValue={recruitmentPeriod}
                  />
                  <FontAwesome
                    name="calendar-o"
                    size={15}
                    style={styles.positionAbsolute}
                  />
                </TouchableOpacity>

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

              <View style={styles.viewButton}>
                <ButtonComponent
                  height="30"
                  labelColor={colors.black}
                  fontWeight="normal"
                  backgroundColor={colors.white}
                  borderWidth={1}
                  borderColor={colors.colorDisabled}
                  title={i18n.t("searchEvent.release")}
                  onPress={() => {console.log(4)}}
                />
              </View>
            </View>
          </>

          <>
            <View style={styles.viewTitle}>
              <Text style={styles.textTitle}>
                {i18n.t("searchEvent.venue")}
              </Text>
            </View>

            <View style={styles.viewItem}>
              <View style={styles.viewInput}>
                <InputText
                  autoCapitalize="none"
                  value={venue}
                  onChangeText={setVenue}
                />
              </View>

              <View style={styles.viewButton}>
                <ButtonComponent
                  height="30"
                  labelColor={colors.black}
                  fontWeight="normal"
                  backgroundColor={colors.white}
                  borderWidth={1}
                  borderColor={colors.colorDisabled}
                  title={i18n.t("searchEvent.erase")}
                  onPress={() => setVenue('')}
                />
              </View>
            </View>
          </>

          <>
            <View style={styles.viewTitle}>
              <Text style={styles.textTitle}>
                {i18n.t("searchEvent.storeOpeningFee")}
              </Text>
            </View>

            <View style={styles.viewItem}>
              <View style={styles.viewInput}>
                <View style={styles.wrapperInputPrice}>
                  <View style={styles.inputPrice}>
                    <InputText
                      style={styles.width_100}
                      value={priceFrom}
                      keyboardType="phone-pad"
                      onChangeText={setPriceFrom}
                    />
                    <TextWrapper marginTop="10" fontWeight="bold">¥</TextWrapper>
                  </View>
                  <TextWrapper marginTop="10" fontWeight="bold">〜</TextWrapper>
                  <View style={styles.inputPrice}>
                    <InputText
                      style={[styles.width_100, styles.marginLeft_15]}
                      value={priceTo}
                      onChangeText={setPriceTo}
                      keyboardType="phone-pad"
                    />
                    <TextWrapper marginTop="10" fontWeight="bold">¥</TextWrapper>
                  </View>
                </View>
              </View>

              <View style={styles.viewButton}>
                <ButtonComponent
                  height="30"
                  labelColor={colors.black}
                  fontWeight="normal"
                  backgroundColor={colors.white}
                  borderWidth={1}
                  borderColor={colors.colorDisabled}
                  title={i18n.t("searchEvent.erase")}
                  onPress={() => {
                    setPriceFrom('');
                    setPriceTo('');
                  }}
                />
              </View>
            </View>
          </>

          <>
            <View style={styles.viewTitle}>
              <Text style={styles.textTitle}>
                {i18n.t("searchEvent.status")}
              </Text>
            </View>

            <View style={[styles.viewItem, styles.borderBottom]}>
              <View style={styles.viewInput}>
                <View style={styles.viewCheckBox}>
                  <View style={styles.wrapperItemCheckBox}>
                    <CheckBox
                      style={styles.marginRight_3}
                      checkBoxColor={colors.lightBlue}
                      onClick={() => setParticipating(!participating)}
                      isChecked={participating}
                    />
                    <TextWrapper fontSize="18" marginTop="3">{i18n.t("searchEvent.participating")}</TextWrapper>
                  </View>
                  <View style={styles.wrapperItemCheckBox}>
                    <CheckBox
                      style={styles.marginRight_3}
                      checkBoxColor={colors.lightBlue}
                      onClick={() => setParticipated(!participated)}
                      isChecked={participated}
                    />
                    <TextWrapper fontSize="18" marginTop="3">{i18n.t("searchEvent.participated")}</TextWrapper>
                  </View>
                </View>

                <View style={styles.viewCheckBox}>
                  <View style={styles.wrapperItemCheckBox}>
                    <CheckBox
                      style={styles.marginRight_3}
                      checkBoxColor={colors.lightBlue}
                      onClick={() => setReserved(!reserved)}
                      isChecked={reserved}
                    />
                    <TextWrapper fontSize="18" marginTop="3">{i18n.t("searchEvent.reserved")}</TextWrapper>
                  </View>
                  <View style={styles.wrapperItemCheckBox}>
                    <CheckBox
                      style={styles.marginRight_3}
                      checkBoxColor={colors.lightBlue}
                      onClick={() => setUnderReservation(!underReservation)}
                      isChecked={underReservation}
                    />
                    <TextWrapper fontSize="18" marginTop="3">{i18n.t("searchEvent.underReservation")}</TextWrapper>
                  </View>
                </View>

                <View style={styles.viewCheckBox}>
                  <View style={styles.wrapperItemCheckBox}>
                    <CheckBox
                      style={styles.marginRight_3}
                      checkBoxColor={colors.lightBlue}
                      onClick={() => setUnsettled(!unsettled)}
                      isChecked={unsettled}
                    />
                    <TextWrapper fontSize="18" marginTop="3">{i18n.t("searchEvent.unsettled")}</TextWrapper>
                  </View>
                  <View style={styles.wrapperItemCheckBox}>
                    <CheckBox
                      style={styles.marginRight_3}
                      checkBoxColor={colors.lightBlue}
                      onClick={() => setSettled(!Settled)}
                      isChecked={Settled}
                    />
                    <TextWrapper fontSize="18" marginTop="3">{i18n.t("searchEvent.settled")}</TextWrapper>
                  </View>
                </View>
              </View>

              <View style={styles.viewButton}>
                <ButtonComponent
                  height="30"
                  labelColor={colors.black}
                  fontWeight="normal"
                  backgroundColor={colors.white}
                  borderWidth={1}
                  borderColor={colors.colorDisabled}
                  title={i18n.t("searchEvent.release")}
                  onPress={() => {
                    setParticipating(false);
                    setParticipated(false);
                    setReserved(false);
                    setUnderReservation(false);
                    setUnsettled(false);
                    setSettled(false);
                  }}
                />
              </View>
            </View>
          </>
        </View>
      </KeyboardAwareScrollView>

      <View style={styles.wrapperButton}>
        <ButtonComponent
          fontSize="25"
          paddingLeft="20"
          paddingRight="20"
          height="45"
          labelColor={colors.black}
          fontWeight="bold"
          backgroundColor={colors.orange}
          title={i18n.t("searchEvent.searchExecution")}
          onPress={() => {handleSearch()}}
        />
      </View>
    </>
  );
}
