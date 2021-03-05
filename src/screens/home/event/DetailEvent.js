import React, { useEffect, useState, useLayoutEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Platform,
  Modal,
  ActivityIndicator,
  Alert,
  Linking,
} from 'react-native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Popover from 'react-native-popover-view';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { Button } from 'react-native-paper';
import CheckBox from 'react-native-check-box';
import ImageSlider from 'react-native-image-slider';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import ImageViewer from 'react-native-image-zoom-viewer';
import Moment from 'moment';
import 'moment/locale/ja';
import AsyncStorage from '@react-native-community/async-storage';
import GetLocation from 'react-native-get-location';
import { v4 as uuidV4 } from 'uuid';
import { useSelector } from 'react-redux';
import database, { firebase } from '@react-native-firebase/database';
import StarRating from 'react-native-star-rating';
import colors from '../../../styles/colors';
import { TextWrapper } from '../../../styles/styledComponent';
import i18n from '../../../translations';
import styles from '../../../styles/home/detailEvent';
import {
  addFavourite,
  booking,
  checkin,
  getEventDetail,
  removeFavourite,
  unBooking,
  checkout,
} from '../../../repositories/remote/service/event';
import { InputTextElement } from '../../../styles/non-auth/registerUserInformation';
import DefaultEvent from '../../../../assets/images/events/default_events.jpg';
import LoadingComponent from '../../../components/LoadingComponent';
import calculateDistance from '../../../utils/map';
import configs, { appEnv } from '../../../constants/configs';
import { detail } from '../../../repositories/remote/service/notice';

const databaseInstance = appEnv === 'prod' ? firebase.app().database(configs.FIREBASE_PROD_HOST) : database();

export default function DetailEvent({ route, navigation }) {
  const [dataEvent, setDataEvent] = useState(null);
  const [openVisible, setOpenVisible] = useState(false);
  const [openChecked, setOpenChecked] = useState(false);
  const [canShowCheckIn, setCanShowCheckIn] = useState(false);
  const [openTransparent, setOpenTransparent] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const user = useSelector((state) => state.authReducer.user);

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
          <Popover
            isVisible={menuVisible}
            onRequestClose={() => setMenuVisible(false)}
            from={(
              <TouchableOpacity
                style={styles.marginRight_10}
                onPress={() => setMenuVisible(true)}
              >
                <MaterialIcons name="keyboard-arrow-down" size={30} />
              </TouchableOpacity>
            )}
            placement="bottom"
          >
            <View>
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  setMenuVisible(false);
                  navigation.navigate("RatingEvent", {
                    idEvent: dataEvent?.id,
                    imageEvent: dataEvent?.images,
                  });
                }}
              >
                <Text>{i18n.t('rateEvent.listOfComments')}</Text>
              </TouchableOpacity>

              {console.log(4444, 'dataEvent', dataEvent)}
              <TouchableOpacity
                style={styles.menuItem}
                onPress={async () => {
              setLoading(true);
              setMenuVisible(false);
              const channelKey = parseInt(user.id, 10) < parseInt(dataEvent.organizers.id, 10) ?
                `${user.id}_${dataEvent.organizers.id}` :
                `${dataEvent.organizers.id}_${user.id}`;
              const channelData = await databaseInstance.ref(`users/${user.id}/${dataEvent.organizers.id}`).once('value');
              if (!channelData.exists()) {
                const newMessage = {
                  _id: uuidV4(),
                  text: i18n.t('chat.channelCreated'),
                  system: true,
                  createdAt: database.ServerValue.TIMESTAMP,
                  user: {_id: user.id},
                };
                const newMessageRef = databaseInstance
                  .ref(`messages/${channelKey}`)
                  .push();
                await newMessageRef.set(newMessage);
                const createdAt = (await newMessageRef.child('createdAt').once('value')).val();

                databaseInstance
                  .ref(`users/${user.id}/${dataEvent.organizers.id}`)
                  .set({lastMessage: newMessage.text, lastMessageAt: -createdAt, title: dataEvent.organizers.name || dataEvent.organizers.info.representative_name})
                  .then(() => {});
                databaseInstance
                  .ref(`users/${dataEvent.organizers.id}/${user.id}`)
                  .set({lastMessage: newMessage.text, lastMessageAt: -createdAt, unread: true, title: user.name})
                  .then(() => {});
              }
              await setLoading(false);
              navigation.navigate('ChatMessage', {
                data: {
                  targetUser: dataEvent.organizers.id.toString(),
                  channelKey,
                  title: dataEvent.organizers.name || dataEvent.organizers.info.representative_name
                }
              });
            }}
              >
                <Text>{i18n.t('tab.chat')}</Text>
              </TouchableOpacity>
              {dataEvent?.myBooking?.pivot?.status === 1 && (
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                setMenuVisible(false);
                navigation.navigate("RegisterSales", {idEvent: dataEvent?.id});
              }}
              >
                <Text>{i18n.t('SalesRegistration')}</Text>
              </TouchableOpacity>
              )}
            </View>
          </Popover>
        </View>
      ),
    });
  }, [navigation, route, dataEvent?.isFavourite, menuVisible]);

  useEffect(() => {
    eventDetail();
  }, []);

  useEffect(() => {
    navigation.addListener('focus', () => {
      eventDetail();
    })
  }, [dataEvent?.star]);

  useEffect(() => {
    getDetail();

    async function getDetail() {
      if (route.params.notice_id) {
        setLoading(true);
        await detail(route.params.notice_id);
        setLoading(false);
        await AsyncStorage.setItem('readNotify', JSON.stringify(route.params.notice_id));
        await AsyncStorage.setItem('shouldReCountNotify', JSON.stringify(true));
      }
    }
  }, []);

  const formatDate = (time) => {
    Moment.locale( 'ja');
    return Moment(time, 'YYYY年MM月DD日 (dd) HH:mm').format('YYYY年MM月DD日 (dd) HH:mm');
  }

  const eventDetail = async () => {
    await setLoading(true);
    try {
      const {id} = route.params;
      const response = await getEventDetail(id);

      if (response.status === 200) {
        const event = response.data;
        setCanShowCheckIn(event?.myBooking?.pivot?.status === 1 && event?.myBooking?.pivot?.participate === 0);
        setDataEvent(event);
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

  const canCheckIn = (startDate, endDate) => {
    if (startDate && endDate) {
      return Moment().isBetween(startDate, endDate, "day", "[]");
    }

    return false;
  }

  const onCheckIn = async () => {
    await setLoading(true);
    try {
      if (!canCheckIn(dataEvent?.start_date, dataEvent?.end_date)) {
        Alert.alert(null, i18n.t("detailEvent.dateCheckinInvalid"),
          [
            { text: "OK", onPress: () => setLoading(false) }
          ],
          { cancelable: false });
        return;
      }
      const currentLocation = await GetLocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 60000,
      });
      const distance = calculateDistance({
        latitude: currentLocation.latitude,
        longitude: currentLocation.longitude
      }, {
        latitude: dataEvent.latitude,
        longitude: dataEvent.longitude
      });
      if (distance > configs.MAX_DISTANCE_CHECKIN) {
        Alert.alert(null, i18n.t("detailEvent.locationCheckinInvalid"),
          [
            { text: "OK", onPress: () => setLoading(false) }
          ],
          { cancelable: false }
          );
        return;
      }
      const resCheckin = await checkin({event: dataEvent.id});
      if (resCheckin.status === 200) {
        setCanShowCheckIn(false);
        Alert.alert(null, i18n.t("detailEvent.checkinSuccess"),
          [
            { text: "OK", onPress: () => {
                setLoading(false);
                eventDetail();
              }
            }
          ],
          { cancelable: false }
        );
      } else {
        Alert.alert(null, i18n.t("detailEvent.locationCheckinInvalid"),
          [
            { text: "OK", onPress: () => setLoading(false) }
          ],
          { cancelable: false }
        );
      }
    } catch (e) {
      Alert.alert(null, i18n.t("detailEvent.locationCheckinInvalid"),
        [
          { text: "OK", onPress: () => setLoading(false) }
        ],
        { cancelable: false }
      );
      console.warn(e);
    }
  };

  const onCheckOut = async () => {
    await setLoading(true);
    const checkOut = await checkout({event: dataEvent.id});
    if (checkOut.status === 200) {
      setLoading(false);
      setOpenChecked(true);
    }
  }

  const onSubmit = () => {
    if ((Date.parse(new Date()) >= Date.parse(new Date(dataEvent?.end_date)))) {
      Alert.alert('', '募集期限日が切れたため、参加できません！');
    } else if(!dataEvent?.myBooking) {
      handleBooking()
    } else if (dataEvent?.myBooking?.pivot?.status === 0) {
      handleUnBooking()
    }
  }

  const handleBooking = () => {
    Alert.alert(null, i18n.t("detailEvent.confirmBook"),
      [
        {
          text: i18n.t('common.no'),
          onPress: () => {},
          style: "cancel"
        },
        {
          text: i18n.t('common.yes'),
          onPress: async () => {
            await setLoading(true);
            const bookingRes = await booking({event: dataEvent.id});
            if (bookingRes.status === 200) {
              const eventCopy = {...dataEvent, myBooking: bookingRes.data.myBooking};
              setDataEvent(eventCopy);
              Alert.alert(null, i18n.t("detailEvent.bookingSuccess"),
                [
                  {
                    onPress: () => {
                      setLoading(false);
                    },
                  },
                ]
              );
            }
          }
        }
      ],
      { cancelable: false }
    );
  };

  const handleUnBooking = () => {
    Alert.alert(null, i18n.t("detailEvent.doYouWantToCancelTheEventReservation"),
      [
        {
          text: i18n.t('common.no'),
          onPress: () => {},
          style: "cancel"
        },
        {
          text: i18n.t('common.yes'),
          onPress: async () => {
            await setLoading(true);
            const unBookingRes = await unBooking({event: dataEvent.id});
            if (unBookingRes.status === 200) {
              const eventCopy = {...dataEvent, myBooking: unBookingRes.data.myBooking};
              setDataEvent(eventCopy);
              Alert.alert(null, i18n.t("detailEvent.iCanceledTheEventReservation"),
                [
                  {
                    onPress: () => {
                      setLoading(false);
                    },
                  },
                ]
              );
            }
          }
        }
      ],
      { cancelable: false }
    );
  };

  return (
    <>
      <LoadingComponent loading={loading} />
      <ScrollView>
        <View style={{
          flexDirection: 'row',
          justifyContent: canShowCheckIn || dataEvent?.myBooking?.pivot?.participate === 1 ? 'space-between' : 'flex-end'}}
        >
          {canShowCheckIn && (
            <View style={{padding: 10}}>
              <TouchableOpacity
                style={styles.checkInBtn}
                onPress={() => {
                  Alert.alert(null, i18n.t('detailEvent.confirmCheckin'),
                    [
                      {
                        text: i18n.t('common.cancel'),
                        onPress: () => {},
                        style: "cancel"
                      },
                      { text: "OK", onPress: () => onCheckIn() }
                    ],
                    { cancelable: false }
                  );
                }}
              >
                <View style={{flexDirection: 'row'}}>
                  <MaterialCommunityIcons name="map-marker-radius-outline" size={30} />
                  <Text style={{alignSelf: 'center'}}>{i18n.t('detailEvent.checkIn')}</Text>
                </View>
              </TouchableOpacity>
            </View>
          )}
          {dataEvent?.myBooking?.pivot?.participate === 1 && (
            <View style={{padding: 10}}>
              <TouchableOpacity
                style={styles.checkInBtn}
                onPress={() => {
                  Alert.alert(null, i18n.t('detailEvent.doYouWantToCheckout'),
                    [
                      {
                        text: i18n.t('common.cancel'),
                        onPress: () => {},
                        style: "cancel"
                      },
                      { text: "OK", onPress: () => onCheckOut() }
                    ],
                    { cancelable: false }
                  );
                }}
              >
                <View style={{flexDirection: 'row'}}>
                  <MaterialCommunityIcons name="map-marker-radius-outline" size={30} />
                  <Text style={{alignSelf: 'center'}}>{i18n.t('detailEvent.checkOut')}</Text>
                </View>
              </TouchableOpacity>
            </View>
          )}
          <View style={styles.wrapperRate}>
            <Text>{i18n.t('rateEvent.averageRate')}: </Text>
            <StarRating
              disabled
              rating={dataEvent?.star}
              maxStars={5}
              fullStarColor={colors.yellowColor}
              halfStarColor={colors.yellowColor}
              starSize={25}
              emptyStarColor={colors.yellowColor}
            />
          </View>
        </View>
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
              <View style={styles.viewButtonRouteGuidance}>
                <View style={styles.col_3}>
                  <Text style={styles.textDate}>
                    {dataEvent?.address && dataEvent.address}
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.linking}
                  onPress={() => {
                    Linking.openURL(`https://www.google.com/maps/dir/?api=1&destination=${dataEvent?.latitude && dataEvent.latitude},${dataEvent?.longitude && dataEvent.longitude}`)
                  }}
                >
                  <Text style={[styles.textDate, styles.marginRight_5]}>
                    {i18n.t('detailEvent.routeGuidance')}
                  </Text>
                  <View style={styles.styleIcon}>
                    <FontAwesome5 name="directions" size={16} color={colors.black} />
                  </View>
                </TouchableOpacity>
              </View>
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

          <View style={styles.bookingContainer}>
            <Button
              icon={() => (
                <MaterialCommunityIcons
                  name="alarm"
                  size={25}
                  color={dataEvent?.myBooking?.pivot?.status === 1 || dataEvent?.myBooking?.pivot?.status === -1
                    ? colors.colorDisabled : colors.darkYellow
                  }
                />
              )}
              labelStyle={{fontSize: 18}}
              color={dataEvent?.myBooking?.pivot?.status === 1 || dataEvent?.myBooking?.pivot?.status === -1
                ? colors.colorDisabled : colors.darkYellow
              }
              mode="outlined"
              disabled={dataEvent?.myBooking?.pivot?.status === 1
              || dataEvent?.myBooking?.pivot?.status === -1}
              onPress={() => onSubmit()}
            >
              {dataEvent?.myBooking?.pivot?.status === 0 ? i18n.t("detailEvent.cancelReservation")
                : (dataEvent?.myBooking?.pivot?.status === 1 ? i18n.t("searchEvent.reserved")
                  : (dataEvent?.myBooking?.pivot?.status === -1 ? i18n.t("detailEvent.reservationRefused")
                    : i18n.t("detailEvent.book")
                  )
                )
              }
            </Button>
          </View>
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

      <Modal
        animationType="none"
        visible={openChecked}
        transparent
      >
        <View style={styles.col_1_center}>
          <View style={styles.viewModal}>
            <Text style={styles.textCheckout}>
              {i18n.t("detailEvent.checkedOut")}
            </Text>
            <TouchableOpacity
              style={styles.viewTextRegistration}
              onPress={() => {
                setOpenChecked(false);
                navigation.navigate("RegisterSales", {idEvent: dataEvent?.id})
              }}
            >
              <Text style={styles.fontSize_16}>{i18n.t("detailEvent.eventRating")}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.viewTextRating}
              onPress={() => {
                setOpenChecked(false);
                navigation.navigate("RatingEvent", {idEvent: dataEvent?.id})
              }}
            >
              <Text style={styles.fontSize_16}>{i18n.t("detailEvent.revenueRegistration")}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </>
  );
}
