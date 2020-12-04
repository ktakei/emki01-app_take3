import React, { useEffect, useState, useLayoutEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Platform,
  Modal,
  ActivityIndicator,
} from 'react-native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';
import CheckBox from 'react-native-check-box';
import ImageSlider from 'react-native-image-slider';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import ImageViewer from 'react-native-image-zoom-viewer';
import Moment from 'moment';
import 'moment/locale/ja';
import AsyncStorage from '@react-native-community/async-storage';
import colors from '../../../styles/colors';
import { TextWrapper } from '../../../styles/styledComponent';
import i18n from '../../../translations';
import styles from '../../../styles/home/detailEvent';
import { addFavourite, getEventDetail, removeFavourite } from '../../../repositories/remote/service/event';
import { InputTextElement } from '../../../styles/non-auth/registerUserInformation';
import DefaultEvent from '../../../../assets/images/events/default_events.jpg';
import LoadingComponent from '../../../components/LoadingComponent';

export default function DetailEvent({ route, navigation }) {
  const [dataEvent, setDataEvent] = useState(null);
  const [openVisible, setOpenVisible] = useState(false);
  const [openTransparent, setOpenTransparent] = useState(false);
  const [loading, setLoading] = useState(false);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View style={styles.row}>
          <TouchableOpacity
            style={styles.paddingRight_8}
            onPress={() => onTapHeart( dataEvent )}
          >
            <FontAwesome
              name={dataEvent?.isFavourite && dataEvent.isFavourite ? "heart" : "heart-o"}
              size={25}
              color={colors.black}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.paddingRight_8}
            onPress={() => {console.log(2)}}
          >
            <FontAwesome5 name="comment-alt" size={25} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.paddingRight_8}
            onPress={() => {console.log(3)}}
          >
            <FontAwesome5 name="comment-dots" size={25} />
          </TouchableOpacity>
        </View>
      ),
    })
  }, [navigation, route, dataEvent?.isFavourite]);

  useEffect(() => {
    eventDetail();
  }, []);

  const formatDate = (time) => {
    Moment.locale( 'ja');
    return Moment(time, 'YYYY年MM月DD日 (dd) HH:mm').format('YYYY年MM月DD日 (dd) HH:mm');
  }

  const eventDetail = async () => {
    await setLoading(true);
    try {
      const id = route.params;
      const response = await getEventDetail(id)

      if (response.status === 200) {
        setDataEvent(response.data)
      }
    } catch (e) {
      console.log('Error', e)
    } finally {
      setLoading(false);
    }
  }

  const onTapHeart = async (item) => {
    await setLoading(true);
    try {
      const data = { "events": [item.id] };
      const response = dataEvent?.isFavourite && dataEvent.isFavourite ?
        await removeFavourite(data) : await addFavourite(data);
      if (response.status === 200) {
        const copyEvents = {...dataEvent};
        copyEvents.isFavourite = !dataEvent.isFavourite;
        setDataEvent(copyEvents);
        await AsyncStorage.setItem('shouldReloadListEvent', JSON.stringify(true));
      }
    } catch (e) {
      console.log(e);
    } finally {
      await setLoading(false);
    }
  };

  return (
    <>
      <LoadingComponent loading={loading} />
      <ScrollView>
        <View style={styles.marginBottom_20}>
          <>
            <View style={styles.height_250}>
              <ImageSlider
                images={dataEvent?.images.length > 0 ? dataEvent.images : [DefaultEvent]}
                onPress={() => {
                  setOpenVisible(true);
                  setOpenTransparent(true);
                }}
              />
            </View>

            <View style={styles.backgroundBlue}>
              <Text style={styles.textIndexing}>
                {i18n.t('home.eventInformation')}
              </Text>
            </View>

            <View>
              <Text style={styles.textTitle}>
                {dataEvent?.name && dataEvent.name}
              </Text>
              <Text style={[styles.marginLeft_5, styles.marginBottom_3]}>
                {dataEvent?.description && dataEvent.description}
              </Text>
            </View>
          </>

          <>
            <View style={styles.backgroundBlue}>
              <Text style={styles.textIndexing}>
                {i18n.t('home.startDate')}
              </Text>
            </View>

            <Text style={styles.textDate}>
              {formatDate(dataEvent?.start_date && dataEvent.start_date)}
            </Text>
          </>

          <>
            <View style={styles.backgroundBlue}>
              <Text style={styles.textIndexing}>
                {i18n.t('home.endDate')}
              </Text>
            </View>

            <Text style={styles.textTitle}>
              {formatDate(dataEvent?.end_date && dataEvent.end_date)}
            </Text>
          </>

          <>
            <View style={styles.backgroundBlue}>
              <Text style={styles.textIndexing}>
                {i18n.t('home.expiredDate')}
              </Text>
            </View>

            <Text style={styles.textDate}>
              {formatDate(dataEvent?.expired_date && dataEvent.expired_date)} 時まで
            </Text>
          </>

          <>
            <View style={styles.backgroundBlue}>
              <Text style={styles.textIndexing}>
                {i18n.t('home.venue')}
              </Text>
            </View>

            <View>
              <Text style={styles.textDate}>
                {dataEvent?.address && dataEvent.address}
              </Text>
              {dataEvent?.latitude && dataEvent?.longitude && (
                <View style={styles.height_250}>
                  <View style={styles.col_1}>
                    <View style={styles.container}>
                      <MapView
                        style={styles.mapStyle}
                        region={{
                          latitude: parseFloat(dataEvent?.latitude && dataEvent.latitude),
                          longitude: parseFloat(dataEvent?.longitude && dataEvent.longitude),
                          latitudeDelta: 0.015,
                          longitudeDelta: 0.0121,
                        }}
                        provider={PROVIDER_GOOGLE}
                      >
                        <Marker
                          coordinate={{
                            latitude: parseFloat(dataEvent?.latitude && dataEvent.latitude),
                            longitude: parseFloat(dataEvent?.longitude && dataEvent.longitude),
                          }}
                          pinColor={colors.red}
                        />
                      </MapView>
                    </View>
                  </View>
                </View>
              )}
            </View>
          </>

          <>
            <View style={styles.backgroundBlue}>
              <Text style={styles.textIndexing}>
                {i18n.t('home.storeOpeningFee')}
              </Text>
            </View>

            <Text style={styles.textDate}>
              {dataEvent?.fee && dataEvent.fee}
            </Text>
          </>

          <>
            <View style={styles.backgroundBlue}>
              <Text style={styles.textIndexing}>
                {i18n.t('home.recruitmentNumber')}
              </Text>
            </View>

            <Text style={styles.textDate}>
              {dataEvent?.number_car && dataEvent.number_car}
            </Text>
          </>

          <>
            <View style={styles.backgroundBlue}>
              <Text style={styles.textIndexing}>
                {i18n.t('home.recruitmentItems')}
              </Text>
            </View>

            <Text style={styles.textTitle}>
              {dataEvent?.main_function && dataEvent.main_function}
            </Text>
          </>

          <>
            <View style={styles.backgroundBlue}>
              <Text style={styles.textIndexing}>
                {i18n.t('home.itemsThatCanDeUsedInTheField')}
              </Text>
            </View>

            <View style={styles.viewCheckBox}>
              {dataEvent?.services && dataEvent.services[0] === true && (
                <View style={styles.itemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_5}
                    checkBoxColor={colors.lightBlue}
                    disabled
                    isChecked
                  />
                  <TextWrapper fontSize="14" marginTop={Platform.OS === 'ios' ? '5' : '3'}>
                    {i18n.t('home.electrical')}
                  </TextWrapper>
                </View>
              )}
              {dataEvent?.services && dataEvent.services[1] === true && (
                <View style={styles.itemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_5}
                    checkBoxColor={colors.lightBlue}
                    disabled
                    isChecked
                  />
                  <TextWrapper fontSize="14" marginTop={Platform.OS === 'ios' ? '5' : '3'}>
                    {i18n.t('home.waterSupply')}
                  </TextWrapper>
                </View>
              )}
              {dataEvent?.services && dataEvent.services[2] === true && (
                <View style={styles.itemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_5}
                    checkBoxColor={colors.lightBlue}
                    disabled
                    isChecked
                  />
                  <TextWrapper fontSize="14" marginTop={Platform.OS === 'ios' ? '5' : '3'}>
                    {i18n.t('home.garbageDisposal')}
                  </TextWrapper>
                </View>
              )}
              {dataEvent?.services && dataEvent.services[3] === true && (
                <View style={styles.itemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_5}
                    checkBoxColor={colors.lightBlue}
                    disabled
                    isChecked
                  />
                  <TextWrapper fontSize="14" marginTop={Platform.OS === 'ios' ? '5' : '3'}>
                    {i18n.t('home.toilet')}
                  </TextWrapper>
                </View>
              )}
              {dataEvent?.services && dataEvent.services[4] === true && (
                <View style={styles.itemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_5}
                    checkBoxColor={colors.lightBlue}
                    disabled
                    isChecked
                  />
                  <TextWrapper fontSize="14" marginTop={Platform.OS === 'ios' ? '5' : '3'}>
                    {i18n.t('home.nonSmokingPlace')}
                  </TextWrapper>
                </View>
              )}
              {dataEvent?.services && dataEvent.services[5] === true && (
                <View style={styles.row}>
                  <View style={styles.itemCheckBox}>
                    <CheckBox
                      style={styles.marginRight_5}
                      checkBoxColor={colors.lightBlue}
                      disabled
                      isChecked
                    />
                    <TextWrapper fontSize="14" marginTop={Platform.OS === 'ios' ? '5' : '3'}>
                      {i18n.t('home.other')}
                    </TextWrapper>
                  </View>
                  <InputTextElement
                    width="65%"
                    marginTop="10"
                    editable={false}
                    backgroundColor={colors.colorDisabled}
                    value={dataEvent?.others_service && dataEvent.others_service}
                    placeholder={i18n.t('registerUserInformation.EntryField')}
                  />
                </View>
              )}
            </View>
          </>

          <>
            <View style={styles.backgroundBlue}>
              <Text style={styles.textIndexing}>
                {i18n.t('home.contact')}
              </Text>
            </View>

            <View style={styles.marginLeft_5}>
              <Text style={styles.textMail}>
                {dataEvent?.contact_info && dataEvent.contact_info}
              </Text>
            </View>
          </>

          <>
            <View style={styles.backgroundBlue}>
              <Text style={styles.textIndexing}>
                {i18n.t('home.remarks')}
              </Text>
            </View>

            <Text style={styles.textDate}>
              {dataEvent?.note && dataEvent.note}
            </Text>
          </>
        </View>
      </ScrollView>

      {dataEvent?.images.length > 0 && (
        <Modal visible={openVisible} transparent={openTransparent}>
          <ImageViewer
            imageUrls={dataEvent?.images ? dataEvent?.images.map(item => ({url: item})) : []}
            enableImageZoom
            enableSwipeDown
            onSwipeDown={() => {
              setOpenVisible(false)
            }}
            loadingRender={() => (
              <ActivityIndicator size="large" color={colors.white} />
            )}
            renderHeader={() => (
              <View style={styles.viewImage}>
                <View style={styles.col_1_row}>
                  <TouchableOpacity
                    hitSlop={{top: 5, bottom: 5, left: 5, right: 5}}
                    onPress={() => {
                      setOpenVisible(false)
                    }}
                  >
                    <AntDesign name="closecircleo" size={25} color={colors.white} />
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />
        </Modal>
      )}

    </>
  );
}
