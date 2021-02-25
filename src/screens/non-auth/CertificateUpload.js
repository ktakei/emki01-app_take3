import React, { useEffect, useState } from 'react';
import {
  View,
  StatusBar,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import _ from 'lodash';
import Icon from 'react-native-vector-icons/FontAwesome';
import ImagePicker from 'react-native-image-picker';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview';
import { useDispatch, useSelector } from 'react-redux';
import RadioForm from 'react-native-simple-radio-button';
import { VerticalContainer, TextWrapper } from '../../styles/styledComponent';
import colors from '../../styles/colors';
import styles from '../../styles/non-auth/certificateUpload';
import ButtonComponent from '../../components/ButtonComponent';
import StepIndicatorComponent from '../../styles/component/StepIndicatorComponent';
import i18n from '../../translations';
import {
  updateImageData,
  asyncRegisterUserAction,
  registerUserLoadingAction,
} from '../../store/actions/createUserActions';
import LoadingComponent from '../../components/LoadingComponent';
import configs from '../../constants/configs';
import delay from '../../utils/delay';
import common from '../../constants/common';
import InputText from '../../components/TextInput';

const authService = require('../../repositories/remote/service/authService');

function CertificateUpload({ route }){
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.createUser.userData);
  const isLoading = useSelector((state) => state.createUser.isLoading);

  const [attachmentCertificate, setAttachmentCertificate] = useState([]);
  const [selectRegister, setSelectRegister] = useState([]);
  const [selectVehicleInspection, setSelectVehicleInspection] = useState([]);
  const [selectBusinessPermit, setSelectBusinessPermit] = useState([]);
  const [chooseFoodHygieneOfficer, setChooseFoodHygieneOfficer] = useState([]);
  const [selectPLInsurance, setSelectPLInsurance] = useState([]);

  const [selectADriverTable, setSelectADriverTable] = useState('');
  const [selectADriverBack, setSelectADriverBack] = useState('');
  const [selectAnotherEtc, setSelectAnotherEtc] = useState([]);

  const [faceOwnerOrSeller, setFaceOwnerOrSeller] = useState([]);
  const [carPhoto, setCarPhoto] = useState([]);
  const [Others, setOthers] = useState([]);
  const [dataImage, setDataImage] = useState({});

  const [canNext, setCanNext] = useState(false);

  const [vehicle, SetVehicle] = useState(0);
  const [bodyNumber, setBodyNumber] = useState('');

  const [individual] = useState(route.params.selectIndividual);

  useEffect(() => {
    if (((selectADriverTable !== '' && selectADriverBack !== '' && selectAnotherEtc.length > 0)
      || (attachmentCertificate.length > 0 && selectRegister.length > 0))
      && selectVehicleInspection.length > 0
      && selectBusinessPermit.length > 0
      && chooseFoodHygieneOfficer.length > 0
      && faceOwnerOrSeller.length > 0
      && carPhoto.length > 0
      && bodyNumber !== ''
      && bodyNumber.length < 256
    ) {
      setCanNext(true);
    } else {
      setCanNext(false);
    }
  }, [
    selectADriverTable,
    selectADriverBack,
    selectAnotherEtc,
    attachmentCertificate,
    selectRegister,
    selectVehicleInspection,
    selectBusinessPermit,
    chooseFoodHygieneOfficer,
    faceOwnerOrSeller,
    carPhoto,
    selectPLInsurance,
    Others,
    bodyNumber
  ]);

  const pickerImage = (position, imageId) => new Promise(((resolve, reject) => {
    ImagePicker.showImagePicker(configs.IMAGE_PICKER_OPTIONS, async (response) => {
      if (response.didCancel) {
        reject('User cancelled image picker');
      } else if (response.error) {
        reject('ImagePicker Error: ', response.error);
      } else if (response.camera) {
        reject('User tapped custom button: ', response.camera);
      } else {
        const file = {
          name: response.fileName || Math.random().toString(36).substring(7),
          type: response.type,
          uri: response.uri
        }

        const uploadImageRes = await authService.uploadImage({ file });
        if (uploadImageRes.status === 200) {
          if (uploadImageRes) {
            const dataIdImage = dataImage;
            dataIdImage[uploadImageRes.data.id] = position;
            if (imageId) {
              delete dataIdImage[imageId];
            }
            setDataImage(dataIdImage);

            const source = {
              uri: response.uri,
              id: uploadImageRes.data.id,
            };
            resolve(source);
          }
        } else {
          Alert.alert(i18n.t('registerUser.iCanNotUploadAnImage'));
        }
      }
    });
  }))

const attachmentCertificatePicker =  async (imageId) => {
  const data = await pickerImage('attachment_seal_certificate', imageId);

  if (imageId && data) {
    const imageData = [...attachmentCertificate];
    const dataIndex = attachmentCertificate.findIndex(item => item.id === imageId);
    imageData[dataIndex] = data;
    setAttachmentCertificate(imageData);

  } else {
    setAttachmentCertificate(attachmentCertificate.concat(data));
  }
}

const selectRegisterPicker =  async (imageId) => {
  const data = await pickerImage('attachment_registry', imageId);

  if (imageId && data) {
    const imageData = [...selectRegister];
    const dataIndex = selectRegister.findIndex(item => item.id === imageId);
    imageData[dataIndex] = data;
    setSelectRegister(imageData);

  } else {
    setSelectRegister(selectRegister.concat(data));
  }
}

const selectVehicleInspectionPicker =  async (imageId) => {
  const data = await pickerImage('attachment_vehicle', imageId);

  if (imageId && data) {
    const imageData = [...selectVehicleInspection];
    const dataIndex = selectVehicleInspection.findIndex(item => item.id === imageId);
    imageData[dataIndex] = data;
    setSelectVehicleInspection(imageData);

  } else {
    setSelectVehicleInspection(selectVehicleInspection.concat(data));
  }
}

const selectBusinessPermitPicker =  async (imageId) => {
  const data = await pickerImage('attachment_business', imageId);

  if (imageId && data) {
    const imageData = [...selectBusinessPermit];
    const dataIndex = selectBusinessPermit.findIndex(item => item.id === imageId);
    imageData[dataIndex] = data;
    setSelectBusinessPermit(imageData);

  } else {
    setSelectBusinessPermit(selectBusinessPermit.concat(data));
  }
}

const chooseFoodHygieneOfficerPicker =  async (imageId) => {
  const data = await pickerImage('attachment_food_hygiene', imageId);

  if (imageId && data) {
    const imageData = [...chooseFoodHygieneOfficer];
    const dataIndex = chooseFoodHygieneOfficer.findIndex(item => item.id === imageId);
    imageData[dataIndex] = data;
    setChooseFoodHygieneOfficer(imageData);

  } else {
    setChooseFoodHygieneOfficer(chooseFoodHygieneOfficer.concat(data));
  }
}

const selectPLInsurancePicker =  async (imageId) => {
  const data = await pickerImage('attachment_insurance', imageId);

  if (imageId && data) {
    const imageData = [...selectPLInsurance];
    const dataIndex = selectPLInsurance.findIndex(item => item.id === imageId);
    imageData[dataIndex] = data;
    setSelectPLInsurance(imageData);

  } else {
    setSelectPLInsurance(selectPLInsurance.concat(data));
  }
}

const faceOwnerOrSellerCamera =  async (imageId) => {
  const data = await pickerImage('attachment_face_photo', imageId);

  if (imageId && data) {
    const imageData = [...faceOwnerOrSeller];
    const dataIndex = faceOwnerOrSeller.findIndex(item => item.id === imageId);
    imageData[dataIndex] = data;
    setFaceOwnerOrSeller(imageData);

  } else {
    setFaceOwnerOrSeller(faceOwnerOrSeller.concat(data));
  }
}

const carPhotoCamera =  async (imageId) => {
  const data = await pickerImage('attachment_car_photo', imageId);

  if (imageId && data) {
    const imageData = [...carPhoto];
    const dataIndex = carPhoto.findIndex(item => item.id === imageId);
    imageData[dataIndex] = data;
    setCarPhoto(imageData);

  } else {
    setCarPhoto(carPhoto.concat(data));
  }
}

const selectADriverTablePicker =  async (imageId) => {
  const data = await pickerImage('attachment_id_front', imageId);
  setSelectADriverTable(data);
}

const selectADriverBackPicker =  async (imageId) => {
  const data = await pickerImage('attachment_id_back', imageId);
  setSelectADriverBack(data);
}

const selectAnotherEtcPicker =  async (imageId) => {
  const data = await pickerImage('attachment_id', imageId);
  if (imageId && data) {
    const imageData = [...selectAnotherEtc];
    const dataIndex = selectAnotherEtc.findIndex(item => item.id === imageId);
    imageData[dataIndex] = data;
    setSelectAnotherEtc(imageData);

  } else {
    setSelectAnotherEtc(selectAnotherEtc.concat(data));
  }
}

const onSubmit = async () => {
  Alert.alert(null, i18n.t('registerUser.confirmInformationRegisterUser'), [
    {
      text: i18n.t('common.cancel'),
      onPress: () => {},
      style: "cancel"
    },
    {
      text: i18n.t('registerUser.makeNewRegistration'),
      onPress: async () => {
        await dispatch(registerUserLoadingAction(true));
        await delay(1000);
        dispatch(updateImageData(dataImage));
        userData.images = dataImage;
        dispatch(asyncRegisterUserAction(userData))
        await dispatch(registerUserLoadingAction(false));
      }
    }],
    { cancelable: false }
  )
}

  const othersCamera =  async (imageId) => {
    const data = await pickerImage('attachment_other_photo', imageId);

    if (imageId && data) {
      const imageData = [...Others];
      const dataIndex = Others.findIndex(item => item.id === imageId);
      imageData[dataIndex] = data;
      setOthers(imageData);

    } else {
      setOthers(Others.concat(data));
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
        <LoadingComponent loading={isLoading} />
        <StatusBar barStyle="dark-content" />
        <LoadingComponent loading={isLoading} />
        <VerticalContainer style={styles.paddingHorizontal_15}>
          <View style={styles.headerContainer}>
            <View style={styles.wrapperSteps}>
              <StepIndicatorComponent
                currentPosition={4}
              />
            </View>
            <TextWrapper marginTop="0" fontSize={25} fontWeight="bold">{i18n.t('certificateUpload.certificateUpload')}</TextWrapper>
          </View>

          <View style={styles.wrapperItemContainer}>
            <View style={styles.wrapperMessage}>
              <TextWrapper color={colors.lightBlue} textAlign='left' marginTop="0" fontSize="20" fontWeight="bold">
                {i18n.t('certificateUpload.certificateUpload')}
              </TextWrapper>
              <TextWrapper marginTop="5" color={colors.red} textAlign="left">
                ※ {i18n.t('registerUserInformation.isRequiredItem')}
              </TextWrapper>

              {individual === 0 ? (
                <>
                  {/* 1.1 */}
                  <View style={styles.wrapperTitle}>
                    <View
                      style={styles.verticalLine}
                    />
                    <TextWrapper marginTop="0" fontSize="16" textAlign="left">
                      {i18n.t('certificateUpload.attachmentOfID')}
                      <TextWrapper color={colors.red}>※</TextWrapper>
                    </TextWrapper>
                  </View>

                  {_.isEmpty(selectADriverTable) ?
                    (
                      <View style={styles.wrapperItem}>
                        <View style={styles.wrapperImgFooter}>
                          <Icon onPress={() => selectADriverTablePicker()} name="camera-retro" size={20} color={colors.blue} />
                        </View>
                        <View style={styles.col_1}>
                          <TextWrapper marginTop="0" fontSize="16" textAlign="left">
                            {i18n.t('certificateUpload.pleaseSelectADriverIsLicenseTable')}
                          </TextWrapper>
                        </View>
                      </View>
                    ) : (
                      <View style={styles.wrapperItem}>
                        <TouchableOpacity activeOpacity={0.8} onPress={() => selectADriverTablePicker(selectADriverTable.id)}>
                          <Image
                            style={styles.imageStyle}
                            source={{uri: selectADriverTable.uri}}
                          />
                        </TouchableOpacity>
                        <Icon
                          style={styles.iconDelete}
                          name="times"
                          size={20}
                          color={colors.colorDisabled}
                          onPress={() => {
                            setSelectADriverTable('');
                            const data = {...dataImage};
                            delete data[selectADriverTable.id];
                            setDataImage(data);
                          }}
                        />
                      </View>
                    )
                  }

                  {_.isEmpty(selectADriverBack) ?
                    (
                      <View style={styles.wrapperItem}>
                        <View style={styles.wrapperImgFooter}>
                          <Icon onPress={() => selectADriverBackPicker()} name="camera-retro" size={20} color={colors.blue} />
                        </View>
                        <View style={styles.col_1}>
                          <TextWrapper marginTop="0" fontSize="16" textAlign="left">
                            {i18n.t('certificateUpload.pleaseSelectADriverIsLicenseBack')}
                          </TextWrapper>
                        </View>
                      </View>
                    ) : (
                      <View style={styles.wrapperItem}>
                        <TouchableOpacity activeOpacity={0.8} onPress={() => selectADriverBackPicker(selectADriverBack.id)}>
                          <Image
                            style={styles.imageStyle}
                            source={{uri: selectADriverBack.uri}}
                          />
                        </TouchableOpacity>
                        <Icon
                          style={styles.iconDelete}
                          name="times"
                          size={20}
                          color={colors.colorDisabled}
                          onPress={() => {
                            setSelectADriverBack('');
                            const data = {...dataImage};
                            delete data[selectADriverBack.id];
                            setDataImage(data);
                          }}
                        />
                      </View>
                    )
                  }

                  {selectAnotherEtc.map((image) => (
                    <View style={styles.wrapperItem}>
                      <TouchableOpacity activeOpacity={0.8} onPress={() => selectAnotherEtcPicker(image.id)}>
                        <Image
                          style={styles.imageStyle}
                          source={{uri: image.uri}}
                        />
                      </TouchableOpacity>
                      <Icon
                        style={styles.iconDelete}
                        name="times"
                        size={20}
                        color={colors.colorDisabled}
                        onPress={() => {
                          setSelectAnotherEtc(selectAnotherEtc.filter(item => item.id !== image.id));
                          const data = {...dataImage};
                          delete data[image.id];
                          setDataImage(data);
                        }}
                      />
                    </View>
                  ))}
                  {selectAnotherEtc.length < 3 && (
                    <View style={styles.wrapperItem}>
                      <View style={styles.wrapperImgFooter}>
                        <Icon onPress={() => selectAnotherEtcPicker()} name="camera-retro" size={20} color={colors.blue} />
                      </View>
                      <View style={styles.col_1}>
                        <TextWrapper marginTop="0" fontSize="16" textAlign="left">
                          {i18n.t('certificateUpload.pleaseSelectAnotherDocument')}
                        </TextWrapper>
                      </View>
                    </View>
                  )}
                </>
              ) : (
                <>
                  {/* 1.2 */}
                  <View style={styles.wrapperTitle}>
                    <View
                      style={styles.verticalLine}
                    />
                    <TextWrapper marginTop="0" fontSize="16" textAlign="left">
                      {i18n.t('certificateUpload.attachmentCertificate')}
                      <TextWrapper color={colors.red}>※</TextWrapper>
                    </TextWrapper>
                  </View>

                  {attachmentCertificate.map(image => (
                    <View style={styles.wrapperItem}>
                      <TouchableOpacity activeOpacity={0.8} onPress={() => attachmentCertificatePicker(image.id)}>
                        <Image
                          style={styles.imageStyle}
                          source={{uri: image.uri}}
                        />
                      </TouchableOpacity>
                      <Icon
                        style={styles.iconDelete}
                        name="times"
                        size={20}
                        color={colors.colorDisabled}
                        onPress={() => {
                          setAttachmentCertificate(attachmentCertificate.filter(item => item.id !== image.id));
                          const data = {...dataImage};
                          delete data[image.id];
                          setDataImage(data);
                        }}
                      />
                    </View>
                  ))}
                  {attachmentCertificate.length < 5 && (
                    <View style={styles.wrapperItem}>
                      <View style={styles.wrapperImgFooter}>
                        <Icon onPress={() => attachmentCertificatePicker()} name="camera-retro" size={20} color={colors.blue} />
                      </View>
                      <View style={styles.col_1}>
                        <TextWrapper fontSize="16" marginTop="0" textAlign="left">
                          {i18n.t('certificateUpload.selectCertificate')}
                        </TextWrapper>
                      </View>
                    </View>
                  )}

                  {/* 2 */}
                  <View style={styles.wrapperTitle}>
                    <View
                      style={styles.verticalLine}
                    />
                    <TextWrapper marginTop="0" fontSize="16" textAlign="left">
                      {i18n.t('certificateUpload.attachmentRegister')}
                      <TextWrapper color={colors.red}>※</TextWrapper>
                    </TextWrapper>
                  </View>

                  {selectRegister.map(image => (
                    <View style={styles.wrapperItem}>
                      <TouchableOpacity activeOpacity={0.8} onPress={() => selectRegisterPicker(image.id)}>
                        <Image
                          style={styles.imageStyle}
                          source={{uri: image.uri}}
                        />
                      </TouchableOpacity>
                      <Icon
                        style={styles.iconDelete}
                        name="times"
                        size={20}
                        color={colors.colorDisabled}
                        onPress={() => {
                          setSelectRegister(selectRegister.filter(item => item.id !== image.id));
                          const data = {...dataImage};
                          delete data[image.id];
                          setDataImage(data);
                        }}
                      />
                    </View>
                  ))}
                  {selectRegister.length < 4 && (
                    <View style={styles.wrapperItem}>
                      <View style={styles.wrapperImgFooter}>
                        <Icon onPress={() => selectRegisterPicker()} name="camera-retro" size={20} color={colors.blue} />
                      </View>
                      <View style={styles.col_1}>
                        <TextWrapper fontSize="16" marginTop="0" textAlign="left">
                          {i18n.t('certificateUpload.selectRegister')}
                        </TextWrapper>
                      </View>
                    </View>
                  )}
                </>
              )}

              {/* 3 */}
              <View style={styles.wrapperTitle}>
                <View
                  style={styles.verticalLine}
                />
                <TextWrapper marginTop="0" fontSize="16" textAlign="left">
                  {i18n.t('certificateUpload.attachmentVehicleVerification')}
                  <TextWrapper color={colors.red}>※</TextWrapper>
                </TextWrapper>
              </View>

              {selectVehicleInspection.map(image => (
                <>
                  <View style={styles.wrapperItem}>
                    <View style={styles.wrapperItem}>
                      <TouchableOpacity activeOpacity={0.8} onPress={() => selectVehicleInspectionPicker(image.id)}>
                        <Image
                          style={styles.imageStyle}
                          source={{uri: image.uri}}
                        />
                      </TouchableOpacity>
                      <Icon
                        style={styles.iconDelete}
                        name="times"
                        size={20}
                        color={colors.colorDisabled}
                        onPress={() => {
                          setSelectVehicleInspection(selectVehicleInspection.filter(item => item.id !== image.id));
                          const data = {...dataImage};
                          delete data[image.id];
                          setDataImage(data);
                        }}
                      />
                    </View>

                    <View style={styles.col_2}>
                      <RadioForm
                        style={[styles.alignItems_center, styles.marginTop_10]}
                        buttonSize={16}
                        selectedButtonColor={colors.lightBlue}
                        selectedLabelColor={colors.lightBlue}
                        labelStyle={styles.fontSize_16}
                        buttonColor={colors.colorDisabled}
                        labelColor={colors.colorDisabled}
                        radio_props={common.vehicleInspectionCertificate}
                        initial={0}
                        labelHorizontal
                        onPress={(item) => SetVehicle(item)}
                      />
                    </View>
                  </View>

                  <View style={[styles.col_1, styles.marginTop_10]}>
                    <TextWrapper marginTop="0" fontSize="15" textAlign="left">
                      {i18n.t('certificateUpload.bodyNumber')}
                      <TextWrapper color={colors.red}>※</TextWrapper>
                    </TextWrapper>
                    <InputText
                      autoCapitalize="none"
                      value={bodyNumber}
                      onChangeText={text => setBodyNumber(text.replace(/\s/g, ''))}
                      // error={bodyNumber.email}
                    />
                  </View>
                </>
              ))}
              {selectVehicleInspection.length < 3 && (
                <View style={styles.wrapperItem}>
                  <View style={styles.wrapperImgFooter}>
                    <Icon onPress={() => selectVehicleInspectionPicker()} name="camera-retro" size={20} color={colors.blue} />
                  </View>
                  <View style={styles.col_1}>
                    <TextWrapper fontSize="16" marginTop="0" textAlign="left">
                      {i18n.t('certificateUpload.pleaseSelectCarVerification')}
                    </TextWrapper>
                  </View>
                </View>
              )}

              {/* 4 */}
              <View style={styles.wrapperTitle}>
                <View
                  style={styles.verticalLine}
                />
                <TextWrapper marginTop="0" fontSize="16" textAlign="left">
                  {i18n.t('certificateUpload.attachmentBusinessPermit')}
                  <TextWrapper color={colors.red}>※</TextWrapper>
                </TextWrapper>
              </View>

              {selectBusinessPermit.map(image => (
                <View style={styles.wrapperItem}>
                  <TouchableOpacity activeOpacity={0.8} onPress={() => selectBusinessPermitPicker(image.id)}>
                    <Image
                      style={styles.imageStyle}
                      source={{uri: image.uri}}
                    />
                  </TouchableOpacity>
                  <Icon
                    style={styles.iconDelete}
                    name="times"
                    size={20}
                    color={colors.colorDisabled}
                    onPress={() => {
                      setSelectBusinessPermit(selectBusinessPermit.filter(item => item.id !== image.id));
                      const data = {...dataImage};
                      delete data[image.id];
                      setDataImage(data);
                    }}
                  />
                </View>
              ))}
              {selectBusinessPermit.length < 3 && (
                <View style={styles.wrapperItem}>
                  <View style={styles.wrapperImgFooter}>
                    <Icon onPress={() => selectBusinessPermitPicker()} name="camera-retro" size={20} color={colors.blue} />
                  </View>
                  <View style={styles.col_1}>
                    <TextWrapper fontSize="16" marginTop="0" textAlign="left">
                      {i18n.t('certificateUpload.selectBusinessPermit')}
                    </TextWrapper>
                  </View>
                </View>
              )}

              {/* 5 */}
              <View style={styles.wrapperTitle}>
                <View
                  style={styles.verticalLine}
                />
                <TextWrapper marginTop="0" fontSize="16" textAlign="left">
                  {i18n.t('certificateUpload.attachmentFoodHygieneManager')}
                  <TextWrapper color={colors.red}>※</TextWrapper>
                </TextWrapper>
              </View>

              {chooseFoodHygieneOfficer.map(image => (
                <View style={styles.wrapperItem}>
                  <TouchableOpacity activeOpacity={0.8} onPress={() =>  chooseFoodHygieneOfficerPicker(image.id)}>
                    <Image
                      style={styles.imageStyle}
                      source={{uri: image.uri}}
                    />
                  </TouchableOpacity>
                  <Icon
                    style={styles.iconDelete}
                    name="times"
                    size={20}
                    color={colors.colorDisabled}
                    onPress={() => {
                      setChooseFoodHygieneOfficer(chooseFoodHygieneOfficer.filter(item => item.id !== image.id));
                      const data = {...dataImage};
                      delete data[image.id];
                      setDataImage(data);
                    }}
                  />
                </View>
              ))}
              {chooseFoodHygieneOfficer.length < 3 && (
                <View style={styles.wrapperItem}>
                  <View style={styles.wrapperImgFooter}>
                    <Icon onPress={() => chooseFoodHygieneOfficerPicker()} name="camera-retro" size={20} color={colors.blue} />
                  </View>
                  <View style={styles.col_1}>
                    <TextWrapper fontSize="16" marginTop="0" textAlign="left">
                      {i18n.t('certificateUpload.chooseFoodHygieneOfficer')}
                    </TextWrapper>
                  </View>
                </View>
              )}

              {/* 6 */}
              <View style={styles.wrapperTitle}>
                <View
                  style={styles.verticalLine}
                />
                <TextWrapper marginTop="0" fontSize="16" textAlign="left">
                  {i18n.t('certificateUpload.attachmentAboutPLInsurance')}
                </TextWrapper>
              </View>

              {selectPLInsurance.map(image => (
                <View style={styles.wrapperItem}>
                  <TouchableOpacity activeOpacity={0.8} onPress={() => selectPLInsurancePicker(image.id)}>
                    <Image
                      style={styles.imageStyle}
                      source={{uri: image.uri}}
                    />
                  </TouchableOpacity>
                  <Icon
                    style={styles.iconDelete}
                    name="times"
                    size={20}
                    color={colors.colorDisabled}
                    onPress={() => {
                      setSelectPLInsurance(selectPLInsurance.filter(item => item.id !== image.id));
                      const data = {...dataImage};
                      delete data[image.id];
                      setDataImage(data);
                    }}
                  />
                </View>
              ))}
              {selectPLInsurance.length < 3 && (
                <View style={styles.wrapperItem}>
                  <View style={styles.wrapperImgFooter}>
                    <Icon onPress={() => selectPLInsurancePicker()} name="camera-retro" size={20} color={colors.blue} />
                  </View>
                  <View style={styles.col_1}>
                    <TextWrapper fontSize="16" marginTop="0" textAlign="left">
                      {i18n.t('certificateUpload.selectPLInsurance')}
                    </TextWrapper>
                  </View>
                </View>
              )}

              {/* Footer */}
              <View style={styles.hrStyle} />
              <TextWrapper color={colors.lightBlue} textAlign='left' marginTop="0" fontSize="20" fontWeight="bold">
                {i18n.t('certificateUpload.photosToUseOnYourAccount')}
              </TextWrapper>

              {/* 7 */}
              <View style={styles.wrapperTitle}>
                <View
                  style={styles.verticalLine}
                />
                <TextWrapper marginTop="0" fontSize="16" textAlign="left">
                  {i18n.t('certificateUpload.faceOwnerOrSeller')}
                  <TextWrapper color={colors.red}>※</TextWrapper>
                </TextWrapper>
              </View>

              {faceOwnerOrSeller.map(image => (
                <View style={styles.wrapperItem}>
                  <TouchableOpacity activeOpacity={0.8} onPress={() => faceOwnerOrSellerCamera(image.id)}>
                    <Image
                      style={styles.imageStyle}
                      source={{uri: image.uri}}
                    />
                  </TouchableOpacity>
                  <Icon
                    style={styles.iconDelete}
                    name="times"
                    size={20}
                    color={colors.colorDisabled}
                    onPress={() => {
                      setFaceOwnerOrSeller(faceOwnerOrSeller.filter(item => item.id !== image.id));
                      const data = {...dataImage};
                      delete data[image.id];
                      setDataImage(data);
                    }}
                  />
                </View>
              ))}
              {faceOwnerOrSeller.length < 3 && (
                <View style={styles.wrapperItem}>
                  <View style={styles.wrapperImgFooter}>
                    <Icon onPress={() => faceOwnerOrSellerCamera()} name="camera-retro" size={20} color={colors.blue} />
                  </View>
                  <View style={styles.col_1}>
                    <TextWrapper color={colors.blue} fontSize="16" marginTop="0" textAlign="left">
                      {i18n.t('certificateUpload.photography')}
                    </TextWrapper>
                  </View>
                </View>
              )}

              {/* 8 */}
              <View style={styles.wrapperTitle}>
                <View
                  style={styles.verticalLine}
                />
                <TextWrapper marginTop="0" fontSize="16" textAlign="left">
                  {i18n.t('certificateUpload.carPhoto')}
                  <TextWrapper color={colors.red}>※</TextWrapper>
                </TextWrapper>
              </View>

              {carPhoto.map(image => (
                <View style={styles.wrapperItem}>
                  <TouchableOpacity activeOpacity={0.8} onPress={() => carPhotoCamera(image.id)}>
                    <Image
                      style={styles.imageStyle}
                      source={{uri: image.uri}}
                    />
                  </TouchableOpacity>
                  <Icon
                    style={styles.iconDelete}
                    name="times"
                    size={20}
                    color={colors.colorDisabled}
                    onPress={() => {
                      setCarPhoto(carPhoto.filter(item => item.id !== image.id));
                      const data = {...dataImage};
                      delete data[image.id];
                      setDataImage(data);
                    }}
                  />
                </View>
              ))}
              {carPhoto.length < 3 && (
                <View style={styles.wrapperItem}>
                  <View style={styles.wrapperImgFooter}>
                    <Icon onPress={() => carPhotoCamera()} name="camera-retro" size={20} color={colors.blue} />
                  </View>
                  <View style={styles.col_1}>
                    <TextWrapper color={colors.blue} fontSize="16" marginTop="0" textAlign="left">
                      {i18n.t('certificateUpload.photography')}
                    </TextWrapper>
                  </View>
                </View>
              )}

              {/* 9 */}
              <View style={styles.wrapperTitle}>
                <View
                  style={styles.verticalLine}
                />
                <TextWrapper marginTop="0" fontSize="16" textAlign="left">
                  {i18n.t('certificateUpload.othersUpTo3PhotosCanBeUploaded')}
                </TextWrapper>
              </View>

              {Others.map(image => (
                <View style={styles.wrapperItem}>
                  <TouchableOpacity activeOpacity={0.8} onPress={() => othersCamera(image.id)}>
                    <Image
                      style={styles.imageStyle}
                      source={{uri: image.uri}}
                    />
                  </TouchableOpacity>
                  <Icon
                    style={styles.iconDelete}
                    name="times"
                    size={20}
                    color={colors.colorDisabled}
                    onPress={() => {
                      setOthers(Others.filter(item => item.id !== image.id));
                      const data = {...dataImage};
                      delete data[image.id];
                      setDataImage(data);
                    }}
                  />
                </View>
              ))}
              {Others.length < 3 && (
                <View style={styles.wrapperItem}>
                  <View style={styles.wrapperImgFooter}>
                    <Icon onPress={() => othersCamera()} name="camera-retro" size={20} color={colors.blue} />
                  </View>
                  <View style={styles.col_1}>
                    <TextWrapper color={colors.blue} fontSize="16" marginTop="0" textAlign="left">
                      {i18n.t('certificateUpload.photography')}
                    </TextWrapper>
                  </View>
                </View>
              )}

            </View>
          </View>
        </VerticalContainer>
      </KeyboardAwareScrollView>
      <View style={styles.wrapperButton}>
        <View style={styles.alignItems_center}>
          {canNext
            ? (
              <ButtonComponent
                fontSize="30"
                height="55"
                width="130"
                isArrowRight
                backgroundColor={colors.lightBlue}
                title={i18n.t('registerUser.registration')}
                onPress={() => onSubmit()}
              />
          ) : (
            <ButtonComponent
              fontSize="30"
              height="55"
              width="130"
              isArrowRight
              backgroundColor={colors.colorDisabled}
              title={i18n.t('registerUser.registration')}
              disabled
            />
          )}

        </View>
      </View>
    </>
  );
}

export default CertificateUpload;
