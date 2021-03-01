import React, { useState } from 'react';
import {
  View,
  StatusBar,
  StyleSheet,
  Keyboard,
  Image,
  Alert,
} from 'react-native';
import RNPickerSelect from 'react-native-picker-select';
import Icon from 'react-native-vector-icons/FontAwesome';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview';
import ImagePicker from 'react-native-image-picker';
import { useDispatch, useSelector } from 'react-redux';
import { VerticalContainer, TextWrapper } from '../../styles/styledComponent';
import colors from '../../styles/colors';
import styles, {InputTextElement} from '../../styles/non-auth/registerActivityField';
import ButtonComponent from '../../components/ButtonComponent';
import StepIndicatorComponent from '../../styles/component/StepIndicatorComponent';
import i18n from '../../translations';
import provinces from '../../constants/provinces';
import { registerUserLoadingAction, updateUserData } from '../../store/actions/createUserActions';
import LoadingComponent from '../../components/LoadingComponent';
import delay from '../../utils/delay';
import url from '../../repositories/remote/urls';
import configs from '../../constants/configs';

const authService = require('../../repositories/remote/service/authService');

function RegisterActivityField({ route, navigation }){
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

  let onSubmitting = false;

  const pickerImage = () => new Promise(((resolve, reject) => {
    ImagePicker.showImagePicker(configs.IMAGE_PICKER_OPTIONS, async (response) => {
      console.log(3333, 'response', response)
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
    })
  }));

const selectImage =  async (index) => {
  const data = await pickerImage();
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
    const editingAddress = copyAddresses[index];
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
        <StatusBar barStyle="dark-content" />
        <VerticalContainer backgroundColor={colors.yellow} style={styles.paddingHorizontal_15}>
          <View style={styles.headerContainer}>
            <View style={styles.wrapperSteps}>
              <StepIndicatorComponent
                currentPosition={3}
              />
            </View>
            <TextWrapper marginTop="0" fontSize={25} fontWeight="bold">{i18n.t('registerActivityField.registerActivityField')}</TextWrapper>
          </View>
          <View style={styles.wrapperItemContainer}>
            <View style={styles.wrapperMessage}>
              <TextWrapper textAlign='left' marginTop="0" fontSize="20" fontWeight="bold">
                {i18n.t('registerActivityField.ActivityFieldInformationRegistration')}
              </TextWrapper>
              <TextWrapper textAlign='left' marginTop="10" color={colors.red}>
                ※ {i18n.t('registerActivityField.requiredItem')}
              </TextWrapper>

              {addresses.length > 0 && addresses.map((item, index) => (
                <>
                  <View style={{
                    justifyContent: 'space-between',
                    flexDirection: 'row',
                  }}
                  >
                    <TextWrapper marginTop='15' color={colors.lightBlue} fontSize='18' textAlign='left' fontWeight="bold">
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

                  <View style={styles.wrapperTitle}>
                    <View
                      style={styles.verticalLine}
                    />
                    <TextWrapper marginTop="0" fontWeight="bold" fontSize="16" textAlign="left">
                      {i18n.t('certificateUpload.attachmentBusinessPermit')}
                      <TextWrapper color={colors.red}>※</TextWrapper>
                    </TextWrapper>
                  </View>
                  {addresses[index].url_Img.map(image => (
                    <View style={styles.wrapperItem}>
                      <Image
                        style={styles.imageStyle}
                        source={{uri: `${url.DOMAIN_IMG}/${image.filename}.${image.extension}`}}
                      />
                      <Icon
                        style={styles.iconDelete}
                        name="times"
                        size={20}
                        color={colors.colorDisabled}
                        onPress={() => {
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
                    </View>
                  ))}
                  {addresses[index].url_Img.length < 5 && (
                  <View style={styles.wrapperItem}>
                    <View style={styles.wrapperImgFooter}>
                      <Icon onPress={() => selectImage(index)} name="camera-retro" size={20} color={colors.blue} />
                    </View>
                    <View style={styles.col_1}>
                      <TextWrapper fontSize="16" marginTop="0" textAlign="left">
                        {i18n.t('certificateUpload.selectBusinessPermit')}
                      </TextWrapper>
                    </View>
                  </View>
                  )}

                  {messageError.messageImageError && item.url_Img.length <= 0 ? (
                    <TextWrapper textAlign='left' marginTop="10" color={colors.red}>{messageError.messageImageError}</TextWrapper>
                  ) : null}

                  <TextWrapper marginTop='20' fontSize="16" textAlign='left' fontWeight="bold">
                    {i18n.t('registerActivityField.postalCode')}
                    <TextWrapper color={colors.red}> ※</TextWrapper>
                  </TextWrapper>
                  <InputTextElement
                    placeholder={i18n.t('registerActivityField.EnterYourZipCode')}
                    value={item.zip_code}
                    keyboardType="phone-pad"
                    onChangeText={text => {
                      const copyAddresses = [...addresses];
                      const editingAddress = copyAddresses[index];
                      editingAddress.zip_code = text;
                      setAddresses(copyAddresses);
                    }}
                    borderColor={messageError.zipCode &&
                    (item.zip_code === '' || item.zip_code.length > 10) ?
                      colors.red : colors.colorDisabled}
                  />
                  {messageError.zipCode && (item.zip_code === '' || item.zip_code.length > 10) ? (
                    <TextWrapper textAlign='left' marginTop="10" color={colors.red}>{zipCode}</TextWrapper>
                  ) : null}

                  <TextWrapper textAlign='left' fontSize="16" fontWeight="bold">
                    {i18n.t('registerActivityField.Prefectures')}
                    <TextWrapper color={colors.red}> ※</TextWrapper>
                  </TextWrapper>
                  <RNPickerSelect
                    placeholder={{
                      label: i18n.t('registerUserInformation.none'),
                      value: null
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
                    Icon={() => <Icon name="chevron-down" size={20} style={styles.iconStyle} color={colors.colorDisabled} />}
                  />
                  {messageError.province && item.province === null ? (
                    <TextWrapper textAlign='left' marginTop="10" color={colors.red}>{province}</TextWrapper>
                  ) : null}

                  <TextWrapper textAlign='left' fontSize="16" fontWeight="bold">
                    {i18n.t('registerActivityField.metropolitanArea')}
                    <TextWrapper color={colors.red}> ※</TextWrapper>
                  </TextWrapper>
                  <InputTextElement
                    placeholder=""
                    value={item.district}
                    onChangeText={text => {
                      const copyAddresses = [...addresses];
                      const editingAddress = copyAddresses[index];
                      editingAddress.district = text;
                      setAddresses(copyAddresses);
                    }}
                    borderColor={messageError.district &&
                    (item.district === '' || item.district.length > 255) ?
                      colors.red : colors.colorDisabled}
                  />
                  {messageError.district && (item.district === '' || item.district.length > 255) ? (
                    <TextWrapper textAlign='left' marginTop="10" color={colors.red}>{district}</TextWrapper>
                  ) : null}

                </>
              ))}
              <View style={styles.buttonAddAddress}>
                <ButtonComponent
                  fontSize="30"
                  height="55"
                  backgroundColor={colors.red}
                  title={i18n.t('registerActivityField.addAddress')}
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
                />
              </View>
            </View>
          </View>
        </VerticalContainer>
      </KeyboardAwareScrollView>
      <View style={styles.wrapperButton}>
        <View style={styles.alignItems_center}>
          <ButtonComponent
            fontSize="30"
            height="55"
            width="130"
            isArrowRight
            title={i18n.t('registerItem.next')}
            onPress={() => onSubmit()}
            backgroundColor={isLoading ? colors.colorDisabled : colors.lightBlue}
            disabled={isLoading}
          />
        </View>
      </View>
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
  },
});

export default RegisterActivityField;
