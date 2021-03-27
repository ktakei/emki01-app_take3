/* eslint-disable no-nested-ternary, prefer-promise-reject-errors, array-callback-return */
import React, { useEffect, useState, useLayoutEffect, useRef } from 'react';
import {
  Alert,
  Keyboard,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import ActionSheet from 'react-native-actionsheet';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview';
import Icon from 'react-native-vector-icons/FontAwesome';
import RNPickerSelect from 'react-native-picker-select';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { registerUserLoadingAction, updateUserData } from '../../../store/actions/createUserActions';
import configs, { optionsPicker } from '../../../constants/configs';
import i18n from '../../../translations';
import provinces from '../../../constants/provinces';
import styles from '../../../styles/non-auth/registerActivityField';
import { TextWrapper, VerticalContainer } from '../../../styles/styledComponent';
import colors from '../../../styles/colors';
import { SelectImageComponent } from '../../non-auth/CertificateUpload';
import InputText from '../../../components/TextInput';
import { stylesSelect, stylesSelectError } from "../../non-auth/RegisterUserInformation";

const authService = require('../../../repositories/remote/service/authService');

function EditActivityField ({ route, navigation }) {
  // step 4
  const pickerRef = useRef();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.editProfileReducer.user);

  const [selectIndividual] = useState(user?.info?.user_type);

  const [addresses, setAddresses] = useState([{
    zip_code: '',
    province: null,
    district: '',
    images: [],
    url_Img: [],
  }]);
  const [messageError, setMessageError] = useState('');
  const [district, setDistrict] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [province, setProvince] = useState('');
  const [imageIndex, setImageIndex] = useState('');

  const imageResponse = async (response, resolve, reject) => {
    if (response.didCancel) {
      reject('User cancelled image picker');
    } else if (response.error) {
      reject('ImagePicker Error: ', response.error);
    } else if (response.camera) {
      reject('User tapped custom button: ', response.camera);
    } else {
      resolve(response);
    }
    await dispatch(registerUserLoadingAction(false));
  }

  const pickerImage = (type) => new Promise(((resolve, reject) => {
    if (type === 0) {
      launchCamera(configs.IMAGE_PICKER_OPTIONS, response => imageResponse(response, resolve, reject) )
    } if (type === 1) {
      launchImageLibrary(configs.IMAGE_PICKER_OPTIONS, response => imageResponse(response, resolve, reject) )
    }
  }))

  const selectImage =  async type => {
    const data = await pickerImage(type);
    const file = {
      name: data.fileName || Math.random().toString(36).substring(7),
      type: data.type,
      uri: data.uri
    }

    await dispatch(registerUserLoadingAction(true));
    const response = await authService.uploadImg({file});
    await dispatch(registerUserLoadingAction(false));
    if (response.status === 200) {
      const copyAddresses = [...addresses];
      const editingAddress = copyAddresses[imageIndex];
      editingAddress.images.push(response.data.id);
      editingAddress.url_Img.push(response.data);
      setAddresses(copyAddresses);
    } else {
      Alert.alert(i18n.t('registerUser.iCanNotUploadAnImage'));
    }
  }

  return (
    <>
      <KeyboardAwareScrollView
        style={styles.container}
        scrollEnabled
        enableOnAndroid
        enableAutomaticScroll
        showsVerticalScrollIndicator={false}
      >
        <VerticalContainer style={styles.paddingHorizontal_10}>
          <View style={styles.viewRegistration}>
            <Text style={styles.textRegistration}>
              {i18n.t('registerActivityField.ActivityFieldInformationRegistration')}
            </Text>
            <Text style={styles.textRequiredItem}>
              * {i18n.t('registerActivityField.requiredItem')}
            </Text>
          </View>

          <View style={styles.wrapperItemContainer}>
            <View style={styles.wrapperMessage}>

              {user?.address?.length > 0 && user?.address?.map((item, index) => (
                <>
                  <View style={[styles.justifyContent_Between, styles.row, styles.marginBottom_5]}>
                    <TextWrapper marginTop='15' color={colors.lightPrimary} fontSize='16' textAlign='left' fontWeight="bold">
                      {i18n.t('registerActivityField.address')} {index + 1}
                    </TextWrapper>
                    {index > 0 && (
                      <Icon
                        name="trash"
                        size={20}
                        style={styles.iconStyle}
                        color={colors.red}
                        // onPress={() => {
                        //   const copyAddresses = [...addresses];
                        //   copyAddresses.splice(index, 1);
                        //   setAddresses(copyAddresses);
                        // }}
                      />
                    )}
                  </View>

                  {user?.address[index]?.images?.map(image => (
                    <>
                      <SelectImageComponent
                        title={i18n.t('certificateUpload.attachmentBusinessPermit')}
                        des={i18n.t('certificateUpload.selectBusinessPermit')}
                        imgUri={`${image}`}
                        // handleRemoveImage={() => {
                        //   const copyAddresses = [...addresses];
                        //   const editingAddress = copyAddresses[index];
                        //   const indexImg = editingAddress.images.indexOf(image);
                        //   const indexIdImg = editingAddress.images.indexOf(image.id);
                        //   if (indexImg !== -1 && indexIdImg !== -1) {
                        //     editingAddress.images.splice(indexImg, 1);
                        //     editingAddress.images.splice(indexIdImg, 1);
                        //   }
                        //   setAddresses(copyAddresses);
                        // }}
                      />
                    </>
                  ))}

                  {user?.address[index]?.images?.length < 1 && (
                    <>
                      <SelectImageComponent
                        title={i18n.t('certificateUpload.attachmentBusinessPermit')}
                        des={i18n.t('certificateUpload.selectBusinessPermit')}
                        onPress={async () => {
                          await setImageIndex(index);
                          pickerRef.current.show();
                        }}
                        errorMessage={messageError.messageImageError && item?.images?.length <= 0 ? messageError.messageImageError : null}
                      />
                    </>
                  )}

                  <>
                    <View style={styles.viewItem}>
                      <View style={styles.col_2_start}>
                        <Text style={styles.textTitle}>
                          {i18n.t('registerActivityField.postalCode')}
                        </Text>
                        <Text style={styles.iconStart}>*</Text>
                      </View>

                      <View style={styles.viewInput}>
                        <InputText
                          style={styles.stylesInput}
                          placeholder={i18n.t("searchEvent.pleaseEnter")}
                          placeholderTextColor={colors.placeholderDate}
                          autoCapitalize="none"
                          value={item.zip_code}
                          keyboardType="phone-pad"
                          // onChangeText={text => {
                          //   const copyAddresses = [...addresses];
                          //   const editingAddress = copyAddresses[index];
                          //   editingAddress.zip_code = text;
                          //   setAddresses(copyAddresses);
                          // }}
                          // removeText={() => {
                          //   const copyAddresses = [...addresses];
                          //   const editingAddress = copyAddresses[index];
                          //   editingAddress.zip_code = '';
                          //   setAddresses(copyAddresses);
                          // }}
                          textAlign='right'
                          borderColor={messageError.zipCode &&
                          (item.zip_code === '' || item.zip_code.length > 10) ?
                            colors.red : colors.colorDisabled}
                          error={messageError.zipCode && (item.zip_code === '' || item.zip_code.length > 10) ? zipCode : null}
                        />
                      </View>
                    </View>
                  </>

                  <>
                    <View style={[styles.viewItem, styles.paddingVertical_10]}>
                      <View style={styles.col_2_start}>
                        <Text style={styles.textTitle}>
                          {i18n.t('registerActivityField.Prefectures')}
                        </Text>
                        <Text style={styles.iconStart}>*</Text>
                      </View>

                      <View style={styles.viewSelectPicker}>
                        <RNPickerSelect
                          placeholder={{
                            label: i18n.t('registerUserInformation.pleaseSelect'),
                            value: null,
                          }}
                          doneText={i18n.t('common.confirm')}
                          items={provinces}
                          // onValueChange={(value) => {
                          //   const copyAddresses = [...addresses];
                          //   const editingAddress = copyAddresses[index];
                          //   editingAddress.province = value;
                          //   setAddresses(copyAddresses);
                          // }}
                          // value={addresses.province}
                          style={messageError.province && item.province === null ?
                            stylesSelectError: stylesSelect}
                          useNativeAndroidPickerStyle={false}
                          textInputProps={{
                            paddingRight: 0,
                            marginTop: 8,
                            borderWidth: 0,
                            color: item.province === null ? colors.placeholderDate : colors.textInputColor
                          }}
                        />
                        {messageError.province && item.province === null ? (
                          <TextWrapper
                            textAlign='right'
                            marginTop="6"
                            color={colors.red}
                            fontSize="10"
                            marginRight="-5"
                            fontWeight="normal"
                          >
                            {province}
                          </TextWrapper>
                        ) : null}
                      </View>
                    </View>
                  </>

                  <>
                    <View style={styles.viewItem}>
                      <View style={styles.col_2_start}>
                        <Text style={styles.textTitle}>
                          {i18n.t('registerActivityField.metropolitanArea')}
                        </Text>
                        <Text style={styles.iconStart}>*</Text>
                      </View>

                      <View style={styles.viewInput}>
                        <InputText
                          style={styles.stylesInput}
                          placeholder={i18n.t("searchEvent.pleaseEnter")}
                          placeholderTextColor={colors.placeholderDate}
                          autoCapitalize="none"
                          value={item.district}
                          onChangeText={text => {
                            const copyAddresses = [...addresses];
                            const editingAddress = copyAddresses[index];
                            editingAddress.district = text;
                            setAddresses(copyAddresses);
                          }}
                          removeText={() => {
                            const copyAddresses = [...addresses];
                            const editingAddress = copyAddresses[index];
                            editingAddress.district = '';
                            setAddresses(copyAddresses);
                          }}
                          // removeText={() => setName('')}
                          textAlign='right'
                          borderColor={messageError.district &&
                          (item.district === '' || item.district.length > 255) ?
                            colors.red : colors.colorDisabled}
                          error={messageError.district && (item.district === '' || item.district.length > 255) ? district : null}
                        />
                      </View>
                    </View>
                  </>

                </>
              ))}
              <View style={styles.buttonAddAddress}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  // onPress={() => {
                  //   const copyAddresses = [...addresses];
                  //   copyAddresses.push({
                  //     zip_code: '',
                  //     province: null,
                  //     district: '',
                  //     images: [],
                  //     url_Img: [],
                  //   });
                  //   setAddresses(copyAddresses);
                  // }}
                >
                  <View style={{ padding: 5, backgroundColor: colors.yellowColor, borderRadius: 50}}>
                    <FontAwesome5
                      name="plus"
                      size={20}
                      color={colors.white}
                    />
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </VerticalContainer>
      </KeyboardAwareScrollView>
      <>
        <ActionSheet
          ref={pickerRef}
          title={i18n.t('pickerImageOptions.title')}
          options={optionsPicker}
          tintColor={colors.lightPrimary}
          cancelButtonIndex={2}
          destructiveButtonIndex={2}
          onPress={(type) => {selectImage(type)}}
        />
      </>
    </>
  );
}

export default EditActivityField;
