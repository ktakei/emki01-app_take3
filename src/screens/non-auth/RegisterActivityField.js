import React, { useRef, useState } from 'react';
import {
  View,
  StatusBar,
  StyleSheet,
  Keyboard,
  Alert,
  Text,
  TouchableOpacity,
} from 'react-native';
import RNPickerSelect from 'react-native-picker-select';
import Icon from 'react-native-vector-icons/FontAwesome';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { useDispatch, useSelector } from 'react-redux';
import ActionSheet from 'react-native-actionsheet';
import { VerticalContainer, TextWrapper } from '../../styles/styledComponent';
import colors from '../../styles/colors';
import styles from '../../styles/non-auth/registerActivityField';
import ButtonComponent from '../../components/ButtonComponent';
import StepIndicatorComponent from '../../styles/component/StepIndicatorComponent';
import i18n from '../../translations';
import provinces from '../../constants/provinces';
import { registerUserLoadingAction, updateUserData } from '../../store/actions/createUserActions';
import LoadingComponent from '../../components/LoadingComponent';
import delay from '../../utils/delay';
import url from '../../repositories/remote/urls';
import configs from '../../constants/configs';
import InputText from '../../components/TextInput';
import {SelectImageComponent} from './CertificateUpload'

const options = [
  i18n.t('pickerImageOptions.takePhotoButtonTitle'),
  i18n.t('pickerImageOptions.chooseFromLibraryButtonTitle'),
  i18n.t('pickerImageOptions.cancelButtonTitle'),
];

const authService = require('../../repositories/remote/service/authService');

function RegisterActivityField({ route, navigation }){
  const pickerRef = useRef();
  const dispatch = useDispatch();
  const isLoading = useSelector((state) => state.createUser.isLoading);
  const userData = useSelector((state) => state.createUser.userData);

  const [selectIndividual] = useState(route.params.individual);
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

  let onSubmitting = false;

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

  const isInvalid = () => {
    let isError = false;
    const validationInputErrors = [];

    for (let i = 0; i < addresses.length; i++) {
      if (addresses[i].zip_code === '') {
        setZipCode('郵便番号を入力してください。')
        validationInputErrors.zipCode = '郵便番号を入力してください。';
        isError = true;
      }

      if (addresses[i].url_Img.length <= 0) {
        validationInputErrors.messageImageError = '営業許可証 を選択してください。';
        isError = true;
      }

      if (addresses[i].zip_code.length > 10) {
        setZipCode('郵便番号を正しく入力してください。')
        validationInputErrors.zipCode = '郵便番号を正しく入力してください。';
        isError = true;
      }

      if (addresses[i].province === null) {
        setProvince('都道府県を選択してください。')
        validationInputErrors.province = '都道府県を選択してください。';
        isError = true;
      }

      if (addresses[i].district === '') {
        setDistrict('都市区を入力してください。')
        validationInputErrors.district = '都市区を入力してください。';
        isError = true;
      }

      if (addresses[i].district.length > 255) {
        setDistrict('都市区が255文字以下で入力してください。')
        validationInputErrors.district = '都市区が255文字以下で入力してください。';
        isError = true;
      }
    }
    setMessageError(validationInputErrors);
    onSubmitting = false;

    return isError;
  };

  const onSubmit = async () => {
    await dispatch(registerUserLoadingAction(true));
    delay(1000).then(async () => {
      Keyboard.dismiss();
      if (onSubmitting) {
        return;
      }
      onSubmitting = true;
      if (!isInvalid()) {
        onSubmitting = false;
        const copyAddress = [...addresses];
        copyAddress.map((item, index) => {
          const thisProvince = provinces.find(province => province.value === item.province);
          if (thisProvince) {
            copyAddress[index].province = thisProvince.label;
          }
        });
        userData.address = copyAddress;
        dispatch(updateUserData(userData));
        navigation.navigate('CertificateUpload', {
          selectIndividual,
        });
      }
      await dispatch(registerUserLoadingAction(false));
    });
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
        <LoadingComponent loading={isLoading} />
        <StatusBar barStyle="light-content" />
        <VerticalContainer style={styles.paddingHorizontal_10}>
          <View style={styles.headerContainer}>
            <View style={styles.wrapperSteps}>
              <StepIndicatorComponent
                currentPosition={3}
              />
            </View>
            <TextWrapper marginTop="0" fontSize={18} fontWeight="bold">
              {i18n.t('registerActivityField.registerActivityField')}
            </TextWrapper>
          </View>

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

              {addresses.length > 0 && addresses.map((item, index) => (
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
                          const copyAddresses = [...addresses];
                          copyAddresses.splice(index, 1);
                          setAddresses(copyAddresses);
                        }}
                      />
                    )}
                  </View>

                  {addresses[index].url_Img.map(image => (
                    <>
                      <SelectImageComponent
                        title={i18n.t('certificateUpload.attachmentBusinessPermit')}
                        des={i18n.t('certificateUpload.selectBusinessPermit')}
                        imgUri={`${url.DOMAIN_IMG}/${image.filename}.${image.extension}`}
                        handleRemoveImage={() => {
                          const copyAddresses = [...addresses];
                          const editingAddress = copyAddresses[index];
                          const indexImg = editingAddress.url_Img.indexOf(image);
                          const indexIdImg = editingAddress.images.indexOf(image.id);
                          if (indexImg !== -1 && indexIdImg !== -1) {
                            editingAddress.url_Img.splice(indexImg, 1);
                            editingAddress.images.splice(indexIdImg, 1);
                          }
                          setAddresses(copyAddresses);
                        }}
                      />
                    </>
                  ))}

                  {addresses[index].url_Img.length < 1 && (
                    <>
                      <SelectImageComponent
                        title={i18n.t('certificateUpload.attachmentBusinessPermit')}
                        des={i18n.t('certificateUpload.selectBusinessPermit')}
                        onPress={async () => {
                          await setImageIndex(index);
                          pickerRef.current.show();
                        }}
                        errorMessage={messageError.messageImageError && item.url_Img.length <= 0 ? messageError.messageImageError : null}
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
                            const copyAddresses = [...addresses];
                            const editingAddress = copyAddresses[index];
                            editingAddress.zip_code = text;
                            setAddresses(copyAddresses);
                          }}
                          removeText={() => {
                            const copyAddresses = [...addresses];
                            const editingAddress = copyAddresses[index];
                            editingAddress.zip_code = '';
                            setAddresses(copyAddresses);
                          }}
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
                          onValueChange={(value) => {
                            const copyAddresses = [...addresses];
                            const editingAddress = copyAddresses[index];
                            editingAddress.province = value;
                            setAddresses(copyAddresses);
                          }}
                          value={addresses.province}
                          style={messageError.province && item.province === null ?
                            pickerSelectStylesError : pickerSelectStyles}
                          useNativeAndroidPickerStyle={false}
                          textInputProps={{
                            paddingRight: 0,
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
                  onPress={() => {
                    const copyAddresses = [...addresses];
                    copyAddresses.push({
                      zip_code: '',
                      province: null,
                      district: '',
                      images: [],
                      url_Img: [],
                    });
                    setAddresses(copyAddresses);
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
        <View style={styles.wrapperButton}>
          <View style={styles.alignItems_center}>
            <ButtonComponent
              fontSize="18"
              height="60"
              paddingLeft="140"
              paddingRight="140"
              borderRadius="30"
              title={i18n.t('registerItem.next')}
              onPress={() => onSubmit()}
              backgroundColor={isLoading ? colors.colorDisabled : colors.yellowColor}
              disabled={isLoading}
            />
          </View>
        </View>
      </KeyboardAwareScrollView>
      <>
        <ActionSheet
          ref={pickerRef}
          title={i18n.t('pickerImageOptions.title')}
          options={options}
          tintColor={colors.lightPrimary}
          cancelButtonIndex={2}
          destructiveButtonIndex={2}
          onPress={(type) => {selectImage(type)}}
        />
      </>
    </>
  );
}

const pickerSelectStyles = StyleSheet.create({
  inputIOS: {
    fontSize: 14,
    paddingVertical: 5,
    paddingHorizontal: 10,
    backgroundColor: colors.white,
    borderRadius: 4,
    color: colors.black,
    paddingRight: 30,
    borderColor: colors.colorDisabled,
    borderWidth: 1,
    height: 32,
    marginTop: 10,
    alignSelf: 'flex-end'
  },
  inputAndroid: {
    fontSize: 14,
    paddingHorizontal: 10,
    paddingVertical: 5,
    color: colors.black,
    paddingRight: 30,
    backgroundColor: colors.white,
    borderRadius: 4,
    height: 32,
    borderColor: colors.colorDisabled,
    borderWidth: 1,
    marginTop: 10,
    alignSelf: 'flex-end'
  },
});

const pickerSelectStylesError = StyleSheet.create({
  inputIOS: {
    fontSize: 14,
    paddingVertical: 5,
    paddingHorizontal: 10,
    backgroundColor: colors.white,
    borderRadius: 4,
    color: colors.black,
    paddingRight: 30,
    borderColor: colors.red,
    borderWidth: 1,
    height: 32,
    marginTop: 10,
    alignSelf: 'flex-end'
  },
  inputAndroid: {
    fontSize: 14,
    paddingHorizontal: 10,
    paddingVertical: 5,
    color: colors.black,
    paddingRight: 30,
    backgroundColor: colors.white,
    borderRadius: 4,
    height: 32,
    borderColor: colors.red,
    borderWidth: 1,
    marginTop: 10,
    alignSelf: 'flex-end'
  },
});

export default RegisterActivityField;
