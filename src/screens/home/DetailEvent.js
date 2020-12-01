import React, { useEffect, useState, useLayoutEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Platform,
  StyleSheet,
  Modal,
  ActivityIndicator,
} from 'react-native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import AntDesign from 'react-native-vector-icons/AntDesign';
import CheckBox from 'react-native-check-box';
import ImageSlider from 'react-native-image-slider';
import MapView, { PROVIDER_GOOGLE } from 'react-native-maps';
import ImageViewer from 'react-native-image-zoom-viewer';
import colors from '../../styles/colors';
import { TextWrapper } from '../../styles/styledComponent';
import i18n from '../../translations';

const magesSlider = [
  {
    id: 1,
    name: 'anh 1',
    url: 'https://source.unsplash.com/1024x768/?nature',
  },
  {
    id: 2,
    name: 'anh 2',
    url: 'https://source.unsplash.com/1024x768/?water',
  },
  {
    id: 3,
    name: 'anh 3',
    url: 'https://source.unsplash.com/1024x768/?tree',
  },
  {
    id: 4,
    name: 'anh 4',
    url: 'https://source.unsplash.com/1024x768/?bridge',
  },
  {
    id: 5,
    name: 'anh 5',
    url: 'https://source.unsplash.com/1024x768/?moon',
  },
  {
    id: 6,
    name: 'anh 6',
    url: 'https://source.unsplash.com/1024x768/?sunsight',
  },
];

export default function DetailEvent({ route, navigation }) {

  const [electrical, setElectrical] = useState(false);
  const [waterSupply, setWaterSupply] = useState(false);
  const [garbageDisposal, setGarbageDisposal] = useState(false);
  const [openVisible, setOpenVisible] = useState(false);
  const [openTransparent, setOpenTransparent] = useState(false);

  const [imagesSlider, setImagesSlider] = useState([]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View style={{flexDirection: 'row'}}>
          <TouchableOpacity
            style={styles.paddingRight_8}
            onPress={() => {console.log(1)}}
          >
            <FontAwesome5 name="heart" size={25} />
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
  }, [navigation, route]);

  useEffect(() => {
    setImagesSlider(magesSlider);
  }, []);

  return (
    <>
      <ScrollView>
        <View style={styles.marginBottom_20}>
          <>
            <View style={styles.height_250}>
              <ImageSlider
                images={imagesSlider.map((images) => images.url)}
                onPress={() => {
                  setOpenVisible(true);
                  setOpenTransparent(true);
                }}
              />
            </View>

            <View>
              <Text style={styles.textTitle}>
                {i18n.t('home.eventInformation')}: 健康づくりでプレゼントが当たる！{'\n'}
                東京健康チャレンジ
              </Text>
            </View>

            <View style={styles.padding_5}>
              <Text>
                生活習慣病予防対策として今年度で８年目となる
              </Text>
              <Text style={styles.marginTop_3}>
                「健康づくりプログラム」を実施致します。
              </Text>
              <Text style={styles.marginTop_3}>
                この「健康づくりプログラム」には野菜の摂取量を
              </Text>
              <Text style={styles.marginTop_3}>
                増やし食生活を整えるコース、体を動かすコース、歯周病予防のコースなど、生活習慣病予防・
              </Text>
              <Text style={styles.marginTop_3}>
                改善につながる ５つのコースを用意しております。
              </Text>
            </View>
          </>

          <>
            <View style={styles.backgroundBlue}>
              <Text style={styles.textIndexing}>
                {i18n.t('home.eventDate')}
              </Text>
            </View>

            <Text style={styles.textDate}>
              2020年11月17日（火）6：00〜17：30
            </Text>
          </>

          <>
            <View style={styles.backgroundBlue}>
              <Text style={styles.textIndexing}>
                {i18n.t('home.endDate')}
              </Text>
            </View>

            <Text style={styles.textTitle}>
              2020年11月20日（金）6：00〜17：30
            </Text>
          </>

          <>
            <View style={styles.backgroundBlue}>
              <Text style={styles.textIndexing}>
                {i18n.t('home.recruitmentDeadline')}
              </Text>
            </View>

            <Text style={styles.textDate}>
              2020年11月19日（木）12時まで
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
                〒2120013
              </Text>
              <Text style={styles.textDate}>
                東京都中野区沼袋1-1-1 沼袋公園
              </Text>
              <View style={styles.height_250}>
                <View style={styles.col_1}>
                  <View style={styles.container}>
                    <MapView
                      style={styles.mapStyle}
                      region={{
                        latitude: 21.0317669,
                        longitude: 105.7811182,
                        latitudeDelta: 0.015,
                        longitudeDelta: 0.0121,
                      }}
                      provider={PROVIDER_GOOGLE}
                    />
                  </View>
                </View>
              </View>
            </View>
          </>

          <>
            <View style={styles.backgroundBlue}>
              <Text style={styles.textIndexing}>
                {i18n.t('home.storeOpeningFee')}
              </Text>
            </View>

            <Text style={styles.textDate}>
              3000円
            </Text>
          </>

          <>
            <View style={styles.backgroundBlue}>
              <Text style={styles.textIndexing}>
                {i18n.t('home.recruitmentNumber')}
              </Text>
            </View>

            <Text style={styles.textDate}>
              4台（残り1台）
            </Text>
          </>

          <>
            <View style={styles.backgroundBlue}>
              <Text style={styles.textIndexing}>
                {i18n.t('home.recruitmentItems')}
              </Text>
            </View>

            <Text style={styles.textTitle}>
              ラーメン、カフェ、焼き物など
            </Text>
          </>

          <>
            <View style={styles.backgroundBlue}>
              <Text style={styles.textIndexing}>
                {i18n.t('home.itemsThatCanDeUsedInTheField')}
              </Text>
            </View>

            <View style={styles.viewCheckBox}>
              <View style={styles.itemCheckBox}>
                <CheckBox
                  style={styles.marginRight_5}
                  checkBoxColor={colors.lightBlue}
                  onClick={() => setElectrical(!electrical)}
                  isChecked={electrical}
                />
                <TextWrapper fontSize="14" marginTop={Platform.OS === 'ios' ? '5' : '3'}>
                  {i18n.t('home.electrical')}
                </TextWrapper>
              </View>

              <View style={styles.itemCheckBox}>
                <CheckBox
                  style={styles.marginRight_5}
                  checkBoxColor={colors.lightBlue}
                  onClick={() => setWaterSupply(!waterSupply)}
                  isChecked={waterSupply}
                />
                <TextWrapper fontSize="14" marginTop={Platform.OS === 'ios' ? '5' : '3'}>
                  {i18n.t('home.waterSupply')}
                </TextWrapper>
              </View>

              <View style={styles.itemCheckBox}>
                <CheckBox
                  style={styles.marginRight_5}
                  checkBoxColor={colors.lightBlue}
                  onClick={() => setGarbageDisposal(!garbageDisposal)}
                  isChecked={garbageDisposal}
                />
                <TextWrapper fontSize="14" marginTop={Platform.OS === 'ios' ? '5' : '3'}>
                  {i18n.t('home.garbageDisposal')}
                </TextWrapper>
              </View>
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
                {i18n.t('home.phoneNumber')}：0000000000
              </Text>

              <Text style={styles.textMail}>
                {i18n.t('home.mailAddress')}：aaa@gmai.com
              </Text>

              <Text style={[styles.textMail, styles.marginBottom_3]}>
                {i18n.t('home.website')}：https://aaaaa.com
              </Text>
            </View>
          </>

          <>
            <View style={styles.backgroundBlue}>
              <Text style={styles.textIndexing}>
                {i18n.t('home.remarks')}
              </Text>
            </View>
          </>
        </View>
      </ScrollView>

      <Modal visible={openVisible} transparent={openTransparent}>
        <ImageViewer
          imageUrls={imagesSlider}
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
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  mapStyle: {
    width: '100%',
    height: '100%',
  },

  paddingRight_8: {
    paddingRight: 8,
  },

  marginBottom_20: {
    marginBottom: 20,
  },

  height_250: {
    height: 250,
  },

  col_1: {
    flex: 1,
  },

  textTitle: {
    marginLeft: 5,
    fontSize: 16,
    paddingVertical: 5,
    fontWeight: 'bold',
  },

  marginTop_3: {
    marginTop: 3,
  },

  padding_5: {
    padding: 5,
  },

  backgroundBlue: {
    backgroundColor: colors.blue,
  },

  textIndexing: {
    marginLeft: 5,
    fontSize: 18,
    fontWeight: 'bold',
    paddingVertical: 2,
  },

  textDate: {
    marginLeft: 5,
    fontSize: 16,
    fontWeight: 'bold',
    paddingVertical: 3,
  },

  viewCheckBox: {
    marginLeft: 5,
    marginBottom: 10,
  },

  itemCheckBox: {
    flexDirection: 'row',
    marginRight: 45,
    marginTop: 10,
  },

  marginRight_5: {
    marginRight: 5
  },

  marginLeft_5: {
    marginLeft: 5,
  },

  marginBottom_3: {
    marginBottom: 3,
  },

  textMail: {
    fontSize: 16,
    marginTop: 5,
    fontWeight: 'bold',
  },

  viewImage: {
    position: 'absolute',
    right: 0,
    zIndex: 1000,
  },

  col_1_row: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 30,
  },

});
