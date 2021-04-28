/* eslint-disable no-nested-ternary, prefer-promise-reject-errors, array-callback-return */
import React, { useEffect, useState, useRef } from 'react';
import {
  Alert,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import isEmpty from 'lodash/isEmpty';
import ActionSheet from 'react-native-actionsheet';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview';
import Icon from 'react-native-vector-icons/FontAwesome';
import RNPickerSelect from 'react-native-picker-select';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { registerUserLoadingAction } from '../../../store/actions/createUserActions';
import configs, { optionsPicker } from '../../../constants/configs';
import i18n from '../../../translations';
import provinces from '../../../constants/provinces';
import styles from '../../../styles/non-auth/registerActivityField';
import { TextWrapper, VerticalContainer } from '../../../styles/styledComponent';
import colors from '../../../styles/colors';
import { SelectImageComponent } from '../../non-auth/CertificateUpload';
import InputText from '../../../components/TextInput';
import { stylesSelect } from "../../non-auth/RegisterUserInformation";
import {
  disableButtonEditAction,
  editDataStepThreeAction,
  registerAccountErrorAction,
} from '../../../store/actions/editProfileActions';

const authService = require('../../../repositories/remote/service/authService');

function EditActivityField () {
  // step 4
  const pickerRef = useRef();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.editProfileReducer.user);
  const addressError = useSelector((state) => state.editProfileReducer.errors.address);
  const [addresses, setAddresses] = useState({});
  const [imageIndex, setImageIndex] = useState('');

  useEffect(() => {
  if (!isEmpty(user) && !isEmpty(user.address)) {
    let object = [];
    Object.entries(user.address).map(([index, address]) => {
      object = {...object,
        [index]: {
          province: address.province,
          zip_code: address.zip_code,
          district: address.district,
          images: {
            [address?.media[0]?.id]: address?.images[0],
          },
        }
      }

    });
    setAddresses(object)
    dispatch(editDataStepThreeAction(Object.values(object)));
  }
  }, [user]);

  const imageResponse = async (response, resolve, reject) => {
    if (response.didCancel) {
      reject('User cancelled image picker');
    } else if (response.error) {
      reject('ImagePicker Error: ', response.error);
    } else if (response.camera) {
      reject('User tapped custom button: ', response.camera);
    } else if (response.fileSize > configs.TEN_MEGABYTE) {
      Alert.alert("画像を10Mb以下でアップロードしてください。")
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
      const copyAddresses = Object.values(addresses);
      const editingAddress = copyAddresses[imageIndex];
      editingAddress.images = {
        [response?.data?.id]: response?.url,
      }
      setAddresses(copyAddresses);
      dispatch(editDataStepThreeAction(copyAddresses));
      dispatch(disableButtonEditAction(true));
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
              {Object.values(addresses).length > 0 && Object.values(addresses).map((item, index) => (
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
                        onPress={() => {
                          const copyAddresses = Object.values(addresses);
                          copyAddresses.splice(index, 1);
                          setAddresses(copyAddresses);
                          dispatch(editDataStepThreeAction(copyAddresses));
                          dispatch(registerAccountErrorAction({
                            arrError: {}
                          }));
                        }}
                      />
                    )}
                  </View>
                  {Object.entries(item.images).map(([indexImg, image]) => (
                    <>
                      <SelectImageComponent
                        title={i18n.t('certificateUpload.attachmentBusinessPermit')}
                        des={i18n.t('certificateUpload.selectBusinessPermit')}
                        imgUri={image}
                        handleRemoveImage={() => {
                          dispatch(disableButtonEditAction(true));
                          const copyAddresses = Object.values(addresses);
                          const editingAddress = copyAddresses[index];
                          delete editingAddress.images[indexImg];
                          setAddresses(copyAddresses);
                          dispatch(editDataStepThreeAction(copyAddresses));
                        }}
                      />
                    </>
                  ))}
                  {Object.values(item.images).length < 1 && (
                    <>
                      <SelectImageComponent
                        title={i18n.t('certificateUpload.attachmentBusinessPermit')}
                        des={i18n.t('certificateUpload.selectBusinessPermit')}
                        onPress={async () => {
                          await setImageIndex(index);
                          pickerRef.current.show();
                        }}
                        errorMessage={
                          !isEmpty(addressError[index]) && !isEmpty(addressError[index].images) ?
                          addressError[index].images : null
                        }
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
                          onChangeText={text => {
                            dispatch(disableButtonEditAction(true));
                            const copyAddresses = Object.values(addresses);
                            const editingAddress = copyAddresses[index];
                            editingAddress.zip_code = text;
                            setAddresses(copyAddresses);
                            dispatch(editDataStepThreeAction(copyAddresses));
                          }}
                          removeText={() => {
                            dispatch(disableButtonEditAction(true));
                            const copyAddresses = Object.values(addresses);
                            const editingAddress = copyAddresses[index];
                            editingAddress.zip_code = '';
                            setAddresses(copyAddresses);
                            dispatch(editDataStepThreeAction(copyAddresses));
                          }}
                          textAlign='right'
                          error={
                            !isEmpty(addressError[index]) && !isEmpty(addressError[index].zip_code) &&
                            addressError[index].zip_code
                          }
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
                          onValueChange={(value) => {
                            dispatch(disableButtonEditAction(true));
                            const copyAddresses = Object.values(addresses);
                            const editingAddress = copyAddresses[index];
                            editingAddress.province = value;
                            setAddresses(copyAddresses);
                            dispatch(editDataStepThreeAction(copyAddresses));
                          }}
                          value={item.province}
                          style={stylesSelect}
                          useNativeAndroidPickerStyle={false}
                          textInputProps={{
                            paddingRight: 0,
                            marginTop: 8,
                            borderWidth: 0,
                            color: item.province === null ? colors.placeholderDate : colors.textInputColor
                          }}
                        />
                        {!isEmpty(addressError[index]) && !isEmpty(addressError[index].district) ? (
                          <TextWrapper
                            textAlign='right'
                            marginTop="6"
                            color={colors.red}
                            fontSize="10"
                            marginRight="-5"
                            fontWeight="normal"
                          >
                            {addressError[index].province}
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
                            dispatch(disableButtonEditAction(true));
                            const copyAddresses = Object.values(addresses);
                            const editingAddress = copyAddresses[index];
                            editingAddress.district = text;
                            setAddresses(copyAddresses);
                            dispatch(editDataStepThreeAction(copyAddresses));
                          }}
                          removeText={() => {
                            dispatch(disableButtonEditAction(true));
                            const copyAddresses = Object.values(addresses);
                            const editingAddress = copyAddresses[index];
                            editingAddress.district = '';
                            setAddresses(copyAddresses);
                            dispatch(editDataStepThreeAction(copyAddresses));
                          }}
                          error={
                            !isEmpty(addressError[index]) && !isEmpty(addressError[index].district) &&
                            addressError[index].district
                          }
                          textAlign='right'
                        />
                      </View>
                    </View>
                  </>

                </>
              ))}
              <View style={styles.buttonAddAddress}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => {
                    const copyAddresses = Object.values(addresses);
                    copyAddresses.push({
                      zip_code: '',
                      province: null,
                      district: '',
                      images: {},
                    });
                    setAddresses(copyAddresses);
                    dispatch(editDataStepThreeAction(copyAddresses));
                  }}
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
