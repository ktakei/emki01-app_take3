import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  StatusBar,
  TouchableOpacity,
  Image,
  Alert,
  Text,
} from 'react-native';
import isEmpty from 'lodash/isEmpty';
import Icon from 'react-native-vector-icons/FontAwesome';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview';
import { useDispatch, useSelector } from 'react-redux';
import ActionSheet from 'react-native-actionsheet'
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
import InputText from '../../components/TextInput';
import IconImage from '../../../assets/images/icons/iconImage';
import IconTakePhotoBig from '../../../assets/images/icons/iconTakePhotoBig';

const authService = require('../../repositories/remote/service/authService');

const options = [
  i18n.t('pickerImageOptions.takePhotoButtonTitle'),
  i18n.t('pickerImageOptions.chooseFromLibraryButtonTitle'),
  i18n.t('pickerImageOptions.cancelButtonTitle'),
];

const SelectImageComponent = ({title, des, onPress, imgUri, handleRemoveImage, footerSelect, noRequired, errorMessage}) => (
  <View style={{ flex: 1, backgroundColor: colors.white, borderWidth: errorMessage ? 1 : 0, borderColor: colors.borderColorBottom }}>
    <View
      style={[styles.selectItemContainer, {
        paddingBottom: errorMessage ? 0 : 10,
        borderWidth: errorMessage ? 0 : 1,
        borderColor: colors.borderColorBottom,
      }]}
    >
      { imgUri ? (
        <View style={styles.wrapperItem}>
          <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
            <Image
              style={[styles.imageStyle, footerSelect && styles.imageFooterStyle]}
              source={{uri: imgUri}}
            />
          </TouchableOpacity>
          <Icon
            style={[styles.iconDelete, footerSelect && {left: 50}]}
            name="times"
            size={20}
            color={colors.colorDisabled}
            onPress={handleRemoveImage}
          />
        </View>
      ) : (
        <TouchableOpacity style={{ paddingRight: 10 }} onPress={onPress}>
          {footerSelect ? <IconTakePhotoBig /> : <IconImage />}
        </TouchableOpacity>
      )}
      <View style={{ justifyContent: 'center' }}>
        <Text>{ title }{ !noRequired && <Text style={{ color: colors.red }}> *</Text> }</Text>
        { !footerSelect && <Text style={styles.textDes}>{ des }</Text> }
      </View>
    </View>
    {errorMessage ? (
      <View style={styles.viewError}>
        <TextWrapper
          marginTop="6"
          fontSize="10"
          color={colors.red}
          fontWeight="normal"
        >
          {errorMessage}
        </TextWrapper>
      </View>
    ) : null}
  </View>
)

function CertificateUpload({ route }){
  const pickerRef = useRef();
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.createUser.userData);
  const isLoading = useSelector((state) => state.createUser.isLoading);

  const [attachmentCertificate, setAttachmentCertificate] = useState([]);
  const [selectRegister, setSelectRegister] = useState([]);
  const [selectVehicleInspection, setSelectVehicleInspection] = useState([]);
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

  const [valueInput, setAValueInput] = useState(false);
  const [vehicle, setVehicle] = useState([]);
  const [bodyNumber, setBodyNumber] = useState([]);

  const [individual] = useState(route.params.selectIndividual);
  const [positionImage, setPositionImage] = useState({});

  useEffect(() => {
    if (bodyNumber.length > 0) {
      // eslint-disable-next-line array-callback-return
      bodyNumber.map((value) => {
        if (value !== '') {
          setAValueInput(true);
        } else {
          setAValueInput(false);
        }
      })
    }
  }, [bodyNumber, valueInput]);

  useEffect(() => {
    if (((selectADriverTable !== '' && selectADriverBack !== '' && selectAnotherEtc.length > 0)
      || (attachmentCertificate.length > 0 && selectRegister.length > 0))
      && selectVehicleInspection.length > 0
      && chooseFoodHygieneOfficer.length > 0
      && faceOwnerOrSeller.length > 0
      && carPhoto.length > 0
      && valueInput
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
    chooseFoodHygieneOfficer,
    faceOwnerOrSeller,
    carPhoto,
    selectPLInsurance,
    Others,
    bodyNumber,
    valueInput,
  ]);

  const imageResponse = async (response, resolve, reject) => {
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
          dataIdImage[uploadImageRes.data.id] = positionImage.position;
          if (positionImage.imageId) {
            delete dataIdImage[positionImage.imageId];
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
  }

  const pickerImage = (type) => new Promise(((resolve, reject) => {
    if (type === 0) {
      launchCamera(configs.IMAGE_PICKER_OPTIONS, response => imageResponse(response, resolve, reject) )
    } else if (type === 1) {
      launchImageLibrary(configs.IMAGE_PICKER_OPTIONS, response => imageResponse(response, resolve, reject) )
    }
  }))

const attachmentCertificatePicker =  async type => {
  const data = await pickerImage(type);

  if (positionImage.imageId && data) {
    const imageData = [...attachmentCertificate];
    const dataIndex = attachmentCertificate.findIndex(item => item.id === positionImage.imageId);
    imageData[dataIndex] = data;
    setAttachmentCertificate(imageData);

  } else {
    setAttachmentCertificate(attachmentCertificate.concat(data));
  }
}

const selectRegisterPicker =  async type => {
  const data = await pickerImage(type);

  if (positionImage.imageId && data) {
    const imageData = [...selectRegister];
    const dataIndex = selectRegister.findIndex(item => item.id === positionImage.imageId);
    imageData[dataIndex] = data;
    setSelectRegister(imageData);

  } else {
    setSelectRegister(selectRegister.concat(data));
  }
}

const selectVehicleInspectionPicker =  async type => {
  const data = await pickerImage(type);

  if (positionImage.imageId && data) {
    const imageData = [...selectVehicleInspection];
    const dataIndex = selectVehicleInspection.findIndex(item => item.id === positionImage.imageId);
    imageData[dataIndex] = data;
    setSelectVehicleInspection(imageData);

  } else {
    setSelectVehicleInspection(selectVehicleInspection.concat(data));
    const newBodyNumber = [...bodyNumber];
    newBodyNumber.push('')
    setBodyNumber(newBodyNumber)
    const newVehicle = [...vehicle];
    newVehicle.push("0")
    setVehicle(newVehicle)

  }
}

const chooseFoodHygieneOfficerPicker =  async type => {
  const data = await pickerImage(type);

  if (positionImage.imageId && data) {
    const imageData = [...chooseFoodHygieneOfficer];
    const dataIndex = chooseFoodHygieneOfficer.findIndex(item => item.id === positionImage.imageId);
    imageData[dataIndex] = data;
    setChooseFoodHygieneOfficer(imageData);

  } else {
    setChooseFoodHygieneOfficer(chooseFoodHygieneOfficer.concat(data));
  }
}

const selectPLInsurancePicker =  async type => {
  const data = await pickerImage(type);

  if (positionImage.imageId && data) {
    const imageData = [...selectPLInsurance];
    const dataIndex = selectPLInsurance.findIndex(item => item.id === positionImage.imageId);
    imageData[dataIndex] = data;
    setSelectPLInsurance(imageData);

  } else {
    setSelectPLInsurance(selectPLInsurance.concat(data));
  }
}

const faceOwnerOrSellerCamera =  async type => {
  const data = await pickerImage(type);

  if (positionImage.imageId && data) {
    const imageData = [...faceOwnerOrSeller];
    const dataIndex = faceOwnerOrSeller.findIndex(item => item.id === positionImage.imageId);
    imageData[dataIndex] = data;
    setFaceOwnerOrSeller(imageData);

  } else {
    setFaceOwnerOrSeller(faceOwnerOrSeller.concat(data));
  }
}

const carPhotoCamera =  async type => {
  const data = await pickerImage(type);

  if (positionImage.imageId && data) {
    const imageData = [...carPhoto];
    const dataIndex = carPhoto.findIndex(item => item.id === positionImage.imageId);
    imageData[dataIndex] = data;
    setCarPhoto(imageData);

  } else {
    setCarPhoto(carPhoto.concat(data));
  }
}

const selectADriverTablePicker =  async type => {
  const data = await pickerImage(type);
  setSelectADriverTable(data);
}

const selectADriverBackPicker =  async type => {
  const data = await pickerImage(type);
  setSelectADriverBack(data);
}

const selectAnotherEtcPicker =  async type => {
  const data = await pickerImage(type );
  if (positionImage.imageId && data) {
    const imageData = [...selectAnotherEtc];
    const dataIndex = selectAnotherEtc.findIndex(item => item.id === positionImage.imageId);
    imageData[dataIndex] = data;
    setSelectAnotherEtc(imageData);

  } else {
    setSelectAnotherEtc(selectAnotherEtc.concat(data));
  }
}

  const othersCamera =  async type => {
    const data = await pickerImage(type);

    if (positionImage.imageId && data) {
      const imageData = [...Others];
      const dataIndex = Others.findIndex(item => item.id === positionImage.imageId);
      imageData[dataIndex] = data;
      setOthers(imageData);

    } else {
      setOthers(Others.concat(data));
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
        userData.info.license_plates = bodyNumber;
        userData.info.type_car = vehicle;
        dispatch(asyncRegisterUserAction(userData))
        await dispatch(registerUserLoadingAction(false));
      }
    }],
    { cancelable: false }
  )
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
        <VerticalContainer style={{backgroundColor: colors.lightYellow}}>
          <View style={styles.headerContainer}>
            <View style={styles.wrapperSteps}>
              <StepIndicatorComponent
                currentPosition={4}
              />
            </View>
          </View>

          <View style={styles.wrapperItemContainer}>
            <View style={styles.wrapperMessage}>
              <View style={styles.paddingHorizontal_15}>
                <TextWrapper marginTop="5" color={colors.red} textAlign="left">
                  * {i18n.t('registerUserInformation.isRequiredItem')}
                </TextWrapper>
              </View>
              {individual === 0 ? (
                <>
                  {/* 1.1 */}
                  <View style={styles.wrapperTitle}>
                    <TextWrapper marginTop="0" fontSize="16" textAlign="left">
                      {i18n.t('certificateUpload.attachmentOfID')}
                      <TextWrapper color={colors.red}> *</TextWrapper>
                    </TextWrapper>
                  </View>

                  {isEmpty(selectADriverTable) ?
                    (
                      <SelectImageComponent
                        title={i18n.t('certificateUpload.pleaseSelectADriverIsLicenseTable')}
                        des={i18n.t('certificateUpload.pleaseSelectADriverIsLicenseTableDes')}
                        onPress={async () => {
                          await setPositionImage({
                            position: 'attachment_id_front',
                            imageId: null,
                          });
                          pickerRef.current.show();
                        }}
                      />
                    ) : (
                      <SelectImageComponent
                        title={i18n.t('certificateUpload.pleaseSelectADriverIsLicenseTable')}
                        des={i18n.t('certificateUpload.pleaseSelectADriverIsLicenseTableDes')}
                        onPress={async () => {
                          await setPositionImage({
                            position: 'attachment_id_front',
                            imageId: null,
                          });
                          pickerRef.current.show();
                        }}
                        imgUri={selectADriverTable.uri}
                        handleRemoveImage={() => {
                          setSelectADriverTable('');
                          const data = {...dataImage};
                          delete data[selectADriverTable.id];
                          setDataImage(data);
                        }}
                      />
                    )
                  }

                  {isEmpty(selectADriverBack) ?
                    (
                      <SelectImageComponent
                        title={i18n.t('certificateUpload.pleaseSelectADriverIsLicenseBack')}
                        des={i18n.t('certificateUpload.pleaseSelectADriverIsLicenseBackDes')}
                        onPress={async () => {
                          await setPositionImage({
                            position: 'attachment_id_back',
                            imageId: null,
                          });
                          pickerRef.current.show();
                        }}
                      />
                    ) : (
                      <SelectImageComponent
                        title={i18n.t('certificateUpload.pleaseSelectADriverIsLicenseBack')}
                        des={i18n.t('certificateUpload.pleaseSelectADriverIsLicenseBackDes')}
                        onPress={async () => {
                          await setPositionImage({
                            position: 'attachment_id_back',
                            imageId: null,
                          });
                          pickerRef.current.show();
                        }}
                        imgUri={selectADriverBack.uri}
                        handleRemoveImage={() => {
                          setSelectADriverBack('');
                          const data = {...dataImage};
                          delete data[selectADriverBack.id];
                          setDataImage(data);
                        }}
                      />
                    )
                  }

                  {selectAnotherEtc.map((image) => (
                    <SelectImageComponent
                      title={i18n.t('certificateUpload.pleaseSelectAnotherDocument')}
                      des={i18n.t('certificateUpload.pleaseSelectAnotherDocumentDes')}
                      onPress={async () => {
                        await setPositionImage({
                          position: 'attachment_id',
                          imageId: image.id,
                        });
                        pickerRef.current.show();
                      }}
                      imgUri={image.uri}
                      handleRemoveImage={() => {
                        setSelectAnotherEtc(selectAnotherEtc.filter(item => item.id !== image.id));
                        const data = {...dataImage};
                        delete data[image.id];
                        setDataImage(data);
                      }}
                    />
                  ))}
                  {selectAnotherEtc.length < 3 && (
                    <SelectImageComponent
                      title={i18n.t('certificateUpload.pleaseSelectAnotherDocument')}
                      des={i18n.t('certificateUpload.pleaseSelectAnotherDocumentDes')}
                      onPress={async () => {
                        await setPositionImage({
                          position: 'attachment_id',
                          imageId: null,
                        });
                        pickerRef.current.show();
                      }}
                    />
                  )}
                </>
              ) : (
                <>
                  {/* 1.2 */}
                  <View style={styles.wrapperTitle}>
                    <TextWrapper marginTop="0" fontSize="16" textAlign="left">
                      {i18n.t('certificateUpload.attachmentOfID')}
                      <TextWrapper color={colors.red}>*</TextWrapper>
                    </TextWrapper>
                  </View>

                  {attachmentCertificate.map(image => (
                    <SelectImageComponent
                      title={i18n.t('certificateUpload.attachmentCertificate')}
                      des={i18n.t('certificateUpload.selectCertificate')}
                      onPress={async () => {
                        await setPositionImage({
                          position: 'attachment_seal_certificate',
                          imageId: image.id,
                        });
                        pickerRef.current.show();
                      }}
                      imgUri={image.uri}
                      handleRemoveImage={() => {
                        setAttachmentCertificate(attachmentCertificate.filter(item => item.id !== image.id));
                        const data = {...dataImage};
                        delete data[image.id];
                        setDataImage(data);
                      }}
                    />
                  ))}
                  {attachmentCertificate.length < 5 && (
                    <SelectImageComponent
                      title={i18n.t('certificateUpload.attachmentCertificate')}
                      des={i18n.t('certificateUpload.selectCertificate')}
                      onPress={async () => {
                        await setPositionImage({
                          position: 'attachment_seal_certificate',
                          imageId: null,
                        });
                        pickerRef.current.show();
                      }}
                    />
                  )}

                  {/* 2 */}
                  {selectRegister.map(image => (
                    <SelectImageComponent
                      title={i18n.t('certificateUpload.attachmentRegister')}
                      des={i18n.t('certificateUpload.attachmentRegisterDes')}
                      onPress={async () => {
                        await setPositionImage({
                          position: 'attachment_registry',
                          imageId: image.id,
                        });
                        pickerRef.current.show();
                      }}
                      imgUri={image.uri}
                      handleRemoveImage={() => {
                        setSelectRegister(selectRegister.filter(item => item.id !== image.id));
                        const data = {...dataImage};
                        delete data[image.id];
                        setDataImage(data);
                      }}
                    />
                  ))}
                  {selectRegister.length < 4 && (
                    <SelectImageComponent
                      title={i18n.t('certificateUpload.attachmentRegister')}
                      des={i18n.t('certificateUpload.attachmentRegisterDes')}
                      onPress={async () => {
                        await setPositionImage({
                          position: 'attachment_registry',
                          imageId: null,
                        });
                        pickerRef.current.show();
                      }}
                    />
                  )}
                </>
              )}

              {/* 3 */}
              <View style={styles.wrapperTitle}>
                <TextWrapper marginTop="0" fontSize="16" textAlign="left">
                  {i18n.t('certificateUpload.vehicleInspectionCertificate')}
                  <TextWrapper color={colors.red}>*</TextWrapper>
                </TextWrapper>
              </View>

              {selectVehicleInspection.map((image, index) => (
                <>
                  <View style={[styles.wrapperItem, {paddingRight: 0, marginTop: 0}]}>
                    <SelectImageComponent
                      title={i18n.t('certificateUpload.attachmentVehicleVerification')}
                      des={i18n.t('certificateUpload.pleaseSelectCarVerification')}
                      onPress={async () => {
                        await setPositionImage({
                          position: 'attachment_vehicle',
                          imageId: image.id,
                        });
                        pickerRef.current.show();
                      }}
                      imgUri={image.uri}
                      handleRemoveImage={() => {
                        setSelectVehicleInspection(selectVehicleInspection.filter(item => item.id !== image.id));
                        const data = {...dataImage};
                        delete data[image.id];
                        bodyNumber.splice(index, 1);
                        vehicle.splice(index, 1);
                        setVehicle([...vehicle]);
                        setBodyNumber([...bodyNumber]);
                        setDataImage(data);
                      }}
                    />
                  </View>

                  <View style={styles.col_2}>
                    <TouchableOpacity
                      style={[styles.viewRadio]}
                      onPress={() => {
                        const newVehicle = [...vehicle];
                        newVehicle[index] = '0'
                        setVehicle(newVehicle);
                        const newBodyNumber = [...bodyNumber];
                        newBodyNumber[index] = '';
                        setBodyNumber(newBodyNumber);
                      }}
                      activeOpacity={0.8}
                    >
                      <View
                        style={[styles.radioForm, {
                          borderColor: colors.black
                        }]}
                      >
                        {vehicle[index] === '0' ? ( <View style={styles.checked} /> ) : null}
                      </View>
                      <Text style={{color: colors.black}}>
                        {i18n.t('registerUserInformation.bodyVehicle')}
                        <TextWrapper color={colors.red}> *</TextWrapper>
                      </Text>
                      <View style={styles.viewInput}>
                        <InputText
                          style={styles.stylesInput}
                          placeholder={i18n.t("searchEvent.pleaseEnter")}
                          placeholderTextColor={colors.placeholderDate}
                          autoCapitalize="none"
                          value={vehicle[index] === '0' ? bodyNumber[index]: ''}
                          onChangeText={text => {
                            const newBodyNumber = [...bodyNumber];
                            newBodyNumber[index] = text
                            setBodyNumber(newBodyNumber)
                          }}
                          disabled={vehicle[index] === '0'}
                          removeText={() => {
                            const newBodyNumber = [...bodyNumber];
                            newBodyNumber[index] = '';
                            setBodyNumber(newBodyNumber);
                          }}
                          textAlign='right'
                        />
                      </View>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[styles.viewRadio]}
                      onPress={() => {
                        const newVehicle = [...vehicle];
                        newVehicle[index] = '1';
                        setVehicle(newVehicle);
                        const newBodyNumber = [...bodyNumber];
                        newBodyNumber[index] = '';
                        setBodyNumber(newBodyNumber);
                      }}
                      activeOpacity={0.8}
                    >
                      <View
                        style={[styles.radioForm, {
                          borderColor: colors.black
                        }]}
                      >
                        {vehicle[index] === '1' ? ( <View style={styles.checked} /> ) : null}
                      </View>
                      <Text style={{color: colors.black}}>
                        {i18n.t('registerUserInformation.towingVehicle')}
                        <TextWrapper color={colors.red}> *</TextWrapper>
                      </Text>
                      <View style={styles.viewInput}>
                        <InputText
                          style={styles.stylesInput}
                          placeholder={i18n.t("searchEvent.pleaseEnter")}
                          placeholderTextColor={colors.placeholderDate}
                          autoCapitalize="none"
                          value={vehicle[index] === '1' ? bodyNumber[index]: ''}
                          onChangeText={text => {
                            const newBodyNumber = [...bodyNumber];
                            newBodyNumber[index] = text
                            setBodyNumber(newBodyNumber)
                          }}
                          disabled={vehicle[index] === '1'}
                          removeText={() => {
                            const newBodyNumber = [...bodyNumber];
                            newBodyNumber[index] = '';
                            setBodyNumber(newBodyNumber);
                          }}
                          textAlign='right'
                        />
                      </View>
                    </TouchableOpacity>
                  </View>
                </>
              ))}
              {selectVehicleInspection.length < 5 && (
                <SelectImageComponent
                  title={i18n.t('certificateUpload.attachmentVehicleVerification')}
                  des={i18n.t('certificateUpload.pleaseSelectCarVerification')}
                  onPress={async () => {
                    await setPositionImage({
                      position: 'attachment_vehicle',
                      imageId: null,
                    });
                    pickerRef.current.show();
                  }}
                />
              )}

              {/* 4 */}

              {/* 5 */}
              <View style={styles.wrapperTitle}>
                <TextWrapper marginTop="0" fontSize="16" textAlign="left">
                  {i18n.t('certificateUpload.otherRequiredDocuments')}
                  <TextWrapper color={colors.red}> *</TextWrapper>
                </TextWrapper>
              </View>

              {chooseFoodHygieneOfficer.map(image => (
                <SelectImageComponent
                  title={i18n.t('certificateUpload.chooseFoodHygieneOfficer')}
                  des={i18n.t('certificateUpload.chooseFoodHygieneOfficerDes')}
                  onPress={async () => {
                    await setPositionImage({
                      position: 'attachment_food_hygiene',
                      imageId: image.id,
                    });
                    pickerRef.current.show();
                  }}
                  imgUri={image.uri}
                  handleRemoveImage={() => {
                    setChooseFoodHygieneOfficer(chooseFoodHygieneOfficer.filter(item => item.id !== image.id));
                    const data = {...dataImage};
                    delete data[image.id];
                    setDataImage(data);
                  }}
                />
              ))}
              {chooseFoodHygieneOfficer.length < 3 && (
                <SelectImageComponent
                  title={i18n.t('certificateUpload.chooseFoodHygieneOfficer')}
                  des={i18n.t('certificateUpload.chooseFoodHygieneOfficerDes')}
                  onPress={async () => {
                    await setPositionImage({
                      position: 'attachment_food_hygiene',
                      imageId: null,
                    });
                    pickerRef.current.show();
                  }}
                />
              )}

              {/* 6 */}
              {selectPLInsurance.map(image => (
                <SelectImageComponent
                  title={i18n.t('certificateUpload.selectPLInsurance')}
                  des={i18n.t('certificateUpload.selectPLInsuranceDes')}
                  onPress={async () => {
                    await setPositionImage({
                      position: 'attachment_insurance',
                      imageId: image.id,
                    });
                    pickerRef.current.show();
                  }}
                  imgUri={image.uri}
                  handleRemoveImage={() => {
                    setSelectPLInsurance(selectPLInsurance.filter(item => item.id !== image.id));
                    const data = {...dataImage};
                    delete data[image.id];
                    setDataImage(data);
                  }}
                />
              ))}
              {selectPLInsurance.length < 3 && (
                <SelectImageComponent
                  title={i18n.t('certificateUpload.selectPLInsurance')}
                  des={i18n.t('certificateUpload.chooseFoodHygieneOfficerDes')}
                  onPress={async () => {
                    await setPositionImage({
                      position: 'attachment_insurance',
                      imageId: null,
                    });
                    pickerRef.current.show();
                  }}
                />
              )}

              {/* Footer */}
              {/* 7 */}
              <View style={styles.wrapperTitle}>
                <TextWrapper marginTop="0" fontSize="16" textAlign="left">
                  {i18n.t('certificateUpload.profileImage')}
                  <TextWrapper color={colors.red}> *</TextWrapper>
                </TextWrapper>
              </View>

              {faceOwnerOrSeller.map(image => (
                <SelectImageComponent
                  title={i18n.t('certificateUpload.faceOwnerOrSeller')}
                  onPress={async () => {
                    await setPositionImage({
                      position: 'attachment_face_photo',
                      imageId: image.id,
                    });
                    pickerRef.current.show();
                  }}
                  imgUri={image.uri}
                  handleRemoveImage={() => {
                    setFaceOwnerOrSeller(faceOwnerOrSeller.filter(item => item.id !== image.id));
                    const data = {...dataImage};
                    delete data[image.id];
                    setDataImage(data);
                  }}
                  footerSelect
                />
              ))}
              {faceOwnerOrSeller.length < 3 && (
                <SelectImageComponent
                  title={i18n.t('certificateUpload.faceOwnerOrSeller')}
                  onPress={async () => {
                    await setPositionImage({
                      position: 'attachment_face_photo',
                      imageId: null,
                    });
                    pickerRef.current.show();
                  }}
                  footerSelect
                />
              )}

              {/* 8 */}
              {carPhoto.map(image => (
                <SelectImageComponent
                  title={i18n.t('certificateUpload.carPhoto')}
                  onPress={async () => {
                    await setPositionImage({
                      position: 'attachment_car_photo',
                      imageId: image.id,
                    });
                    pickerRef.current.show();
                  }}
                  imgUri={image.uri}
                  handleRemoveImage={() => {
                    setCarPhoto(carPhoto.filter(item => item.id !== image.id));
                    const data = {...dataImage};
                    delete data[image.id];
                    setDataImage(data);
                  }}
                  footerSelect
                />
              ))}
              {carPhoto.length < 3 && (
                <SelectImageComponent
                  title={i18n.t('certificateUpload.carPhoto')}
                  onPress={async () => {
                    await setPositionImage({
                      position: 'attachment_car_photo',
                      imageId: null,
                    });
                    pickerRef.current.show();
                  }}
                  footerSelect
                />
              )}

              {/* 9 */}
              {Others.map(image => (
                <SelectImageComponent
                  title={i18n.t('certificateUpload.othersUpTo3PhotosCanBeUploaded')}
                  onPress={async () => {
                    await setPositionImage({
                      position: 'attachment_other_photo',
                      imageId: image.id,
                    });
                    pickerRef.current.show();
                  }}
                  imgUri={image.uri}
                  handleRemoveImage={() => {
                    setOthers(Others.filter(item => item.id !== image.id));
                    const data = {...dataImage};
                    delete data[image.id];
                    setDataImage(data);
                  }}
                  footerSelect
                />
              ))}
              {Others.length < 3 && (
                <SelectImageComponent
                  title={i18n.t('certificateUpload.othersUpTo3PhotosCanBeUploaded')}
                  onPress={async () => {
                    await setPositionImage({
                      position: 'attachment_other_photo',
                      imageId: null,
                    });
                    pickerRef.current.show();
                  }}
                  footerSelect
                  noRequired
                />
              )}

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
              onPress={() => onSubmit()}
              title={i18n.t('registerItem.next')}
              backgroundColor={!canNext || isLoading ? colors.colorDisabled : colors.yellowColor}
              disabled={!canNext || isLoading}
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
          onPress={(index) => {
            if (positionImage.position === 'attachment_seal_certificate') {
              attachmentCertificatePicker(index);
            }
            if (positionImage.position === 'attachment_registry') {
              selectRegisterPicker(index);
            }
            if (positionImage.position === 'attachment_vehicle') {
              selectVehicleInspectionPicker(index);
            }
            if (positionImage.position === 'attachment_food_hygiene') {
              chooseFoodHygieneOfficerPicker(index);
            }
            if (positionImage.position === 'attachment_insurance') {
              selectPLInsurancePicker(index);
            }
            if (positionImage.position === 'attachment_face_photo') {
              faceOwnerOrSellerCamera(index);
            }
            if (positionImage.position === 'attachment_car_photo') {
              carPhotoCamera(index);
            }
            if (positionImage.position === 'attachment_id_front') {
              selectADriverTablePicker(index);
            }
            if (positionImage.position === 'attachment_id_back') {
              selectADriverBackPicker(index);
            }
            if (positionImage.position === 'attachment_id') {
              selectAnotherEtcPicker(index);
            }
            if (positionImage.position === 'attachment_other_photo') {
              othersCamera(index);
            }
          }}
        />
      </>
    </>
  );
}

export default CertificateUpload;
export { SelectImageComponent };
