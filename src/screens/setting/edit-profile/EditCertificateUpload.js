/* eslint-disable no-nested-ternary, prefer-promise-reject-errors, array-callback-return */
import React, { useEffect, useState, useRef } from 'react';
import {
  Alert,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview';
import isEmpty from 'lodash/isEmpty';
import ActionSheet from 'react-native-actionsheet';
import i18n from '../../../translations';
import styles from '../../../styles/non-auth/certificateUpload';
import configs, { optionsPicker }  from '../../../constants/configs';
import { TextWrapper, VerticalContainer } from '../../../styles/styledComponent';
import colors from '../../../styles/colors';
import InputText from '../../../components/TextInput';
import { SelectImageComponent } from '../../non-auth/CertificateUpload';
import urls from '../../../repositories/remote/urls';
import {
  disableButtonEditAction,
  editDataStepFourAction,
  registerAccountErrorAction,
} from '../../../store/actions/editProfileActions';

const authService = require('../../../repositories/remote/service/authService');

function EditCertificateUpload () {
  // step 5
  const pickerRef = useRef();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.editProfileReducer.user);
  const imageError = useSelector((state) => state.editProfileReducer.errors.images);
  const licensePlates = useSelector((state) => state.editProfileReducer.errors.licensePlates);

// user_type0
  const [selectADriverTable, setSelectADriverTable] = useState([]);
  const [selectADriverBack, setSelectADriverBack] = useState([]);
  const [selectAnotherEtc, setSelectAnotherEtc] = useState([]);
  const [Others, setOthers] = useState([]);
  const [selectVehicleInspection, setSelectVehicleInspection] = useState([]);
  const [chooseFoodHygieneOfficer, setChooseFoodHygieneOfficer] = useState([]);
  const [selectPLInsurance, setSelectPLInsurance] = useState([]);
  const [faceOwnerOrSeller, setFaceOwnerOrSeller] = useState([]);
  const [carPhoto, setCarPhoto] = useState([]);
  const [vehicle, setVehicle] = useState([]);
  const [bodyNumber, setBodyNumber] = useState([]);
// user_type1
  const [attachmentCertificate, setAttachmentCertificate] = useState([]);
  const [selectRegister, setSelectRegister] = useState([]);

  const [dataImage, setDataImage] = useState({});
  const [positionImage, setPositionImage] = useState({});
  useEffect(() => {
    if (!isEmpty(user) && !isEmpty(user.images) && !isEmpty(user.images) && user.info.user_type === 0) {
    setOthers([...user.images.attachment_other_photo]);
    dispatch(editDataStepFourAction({
      attachment_other_photo: [...user.images.attachment_other_photo],
    }, 'attachment_other_photo'));

    setSelectADriverTable([...user.images.attachment_id_front]);
    dispatch(editDataStepFourAction({
      attachment_id_front: [...user.images.attachment_id_front],
    }, 'attachment_id_front'));

    setSelectADriverBack([...user.images.attachment_id_back]);
    dispatch(editDataStepFourAction({
      attachment_id_back: [...user.images.attachment_id_back],
    }, 'attachment_id_back'));

    setSelectAnotherEtc([...user.images.attachment_id]);
    dispatch(editDataStepFourAction({
      attachment_id: [...user.images.attachment_id],
    }, 'attachment_id'));

    setSelectVehicleInspection([...user.images.attachment_vehicle]);
    dispatch(editDataStepFourAction({
      attachment_vehicle: [...user.images.attachment_vehicle],
    }, 'attachment_vehicle'));

    setVehicle([...user.info.type_car]);
    setBodyNumber([...user.info.license_plates]);
    dispatch(editDataStepFourAction({
      vehicle: [...user.info.type_car],
    }, 'vehicle'));
    dispatch(editDataStepFourAction({
      bodyNumber: [...user.info.license_plates],
    }, 'bodyNumber'));

    setChooseFoodHygieneOfficer([...user.images.attachment_food_hygiene]);
    dispatch(editDataStepFourAction({
      attachment_food_hygiene: [...user.images.attachment_food_hygiene],
    }, 'attachment_food_hygiene'));

    setSelectPLInsurance([...user.images.attachment_insurance]);
    dispatch(editDataStepFourAction({
      attachment_insurance: [...user.images.attachment_insurance],
    }, 'attachment_insurance'));

    setFaceOwnerOrSeller([...user.images.attachment_face_photo]);
    dispatch(editDataStepFourAction({
      attachment_face_photo: [...user.images.attachment_face_photo],
    }, 'attachment_face_photo'));

    setCarPhoto([...user.images.attachment_car_photo]);
    dispatch(editDataStepFourAction({
      attachment_car_photo: [...user.images.attachment_car_photo],
    }, 'attachment_car_photo'));

  } else if (!isEmpty(user) && !isEmpty(user.images) && !isEmpty(user.images) && user.info.user_type === 1){
    setOthers([...user.images.attachment_other_photo]);
    dispatch(editDataStepFourAction({
      attachment_other_photo: [...user.images.attachment_other_photo],
    }, 'attachment_other_photo'));

    setSelectVehicleInspection([...user.images.attachment_vehicle]);
    dispatch(editDataStepFourAction({
      attachment_vehicle: [...user.images.attachment_vehicle],
    }, 'attachment_vehicle'));

    setVehicle([...user.info.type_car]);
    setBodyNumber([...user.info.license_plates]);
    dispatch(editDataStepFourAction({
      vehicle: [...user.info.type_car],
    }, 'vehicle'));
    dispatch(editDataStepFourAction({
      bodyNumber: [...user.info.license_plates],
    }, 'bodyNumber'));

    setChooseFoodHygieneOfficer([...user.images.attachment_food_hygiene]);
    dispatch(editDataStepFourAction({
      attachment_food_hygiene: [...user.images.attachment_food_hygiene],
    }, 'attachment_food_hygiene'));

    setSelectPLInsurance([...user.images.attachment_insurance]);
    dispatch(editDataStepFourAction({
      attachment_insurance: [...user.images.attachment_insurance],
    }, 'attachment_insurance'));

    setFaceOwnerOrSeller([...user.images.attachment_face_photo]);
    dispatch(editDataStepFourAction({
      attachment_face_photo: [...user.images.attachment_face_photo],
    }, 'attachment_face_photo'));

    setCarPhoto([...user.images.attachment_car_photo]);
    dispatch(editDataStepFourAction({
      attachment_car_photo: [...user.images.attachment_car_photo],
    }, 'attachment_car_photo'));

    setAttachmentCertificate([...user.images.attachment_seal_certificate]);
    dispatch(editDataStepFourAction({
      attachment_seal_certificate: [...user.images.attachment_seal_certificate],
    }, 'attachment_seal_certificate'));

    setSelectRegister([...user.images.attachment_registry]);
    dispatch(editDataStepFourAction({
      attachment_registry: [...user.images.attachment_registry],
    }, 'attachment_registry'));
  }
  }, [user]);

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
            // uri: response.uri,
            data: uploadImageRes.data,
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
      setAttachmentCertificate([...attachmentCertificate, data.data]);
      dispatch(editDataStepFourAction({
        attachment_seal_certificate: [...attachmentCertificate, data.data],
      }, 'attachment_seal_certificate'));
      dispatch(disableButtonEditAction(true));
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
      setSelectRegister([...selectRegister, data.data]);
      dispatch(editDataStepFourAction({
        attachment_registry: [...selectRegister, data.data],
      }, 'attachment_registry'));
      dispatch(disableButtonEditAction(true));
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
      setSelectVehicleInspection([...selectVehicleInspection, data.data]);
      const newBodyNumber = [...bodyNumber];
      newBodyNumber.push('')
      setBodyNumber(newBodyNumber)
      const newVehicle = [...vehicle];
      newVehicle.push("0")
      setVehicle(newVehicle)
      dispatch(editDataStepFourAction({
        attachment_vehicle: [...selectVehicleInspection, data.data],
      }, 'attachment_vehicle'));
      dispatch(editDataStepFourAction({
        vehicle: newVehicle,
      }, 'vehicle'));
      dispatch(editDataStepFourAction({
        bodyNumber: newBodyNumber,
      }, 'bodyNumber'));
      dispatch(disableButtonEditAction(true));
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
      setChooseFoodHygieneOfficer([...chooseFoodHygieneOfficer, data.data]);
      dispatch(editDataStepFourAction({
        attachment_food_hygiene: [...chooseFoodHygieneOfficer, data.data],
      }, 'attachment_food_hygiene'));
      dispatch(disableButtonEditAction(true));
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
      setSelectPLInsurance([...selectPLInsurance, data.data]);
      dispatch(editDataStepFourAction({
        attachment_insurance: [...selectPLInsurance, data.data],
      }, 'attachment_insurance'));
      dispatch(disableButtonEditAction(true));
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
      setFaceOwnerOrSeller([...faceOwnerOrSeller, data.data]);
      dispatch(editDataStepFourAction({
        attachment_face_photo: [...faceOwnerOrSeller, data.data],
      }, 'attachment_face_photo'));
      dispatch(disableButtonEditAction(true));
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
      setCarPhoto([...carPhoto, data.data]);
      dispatch(editDataStepFourAction({
        attachment_car_photo: [...carPhoto, data.data],
      }, 'attachment_car_photo'));
      dispatch(disableButtonEditAction(true));
    }
  }

  const selectADriverTablePicker =  async type => {
    const data = await pickerImage(type);
    setSelectADriverTable([...selectADriverTable, data.data]);
    dispatch(editDataStepFourAction({
      attachment_id_front: [...selectADriverTable, data.data],
    }, 'attachment_id_front'));
    dispatch(disableButtonEditAction(true));
  }

  const selectADriverBackPicker =  async type => {
    const data = await pickerImage(type);
    setSelectADriverBack([...selectADriverBack, data.data]);
    dispatch(editDataStepFourAction({
      attachment_id_back: [...selectADriverBack, data.data],
    }, 'attachment_id_back'));
    dispatch(disableButtonEditAction(true));
  }

  const selectAnotherEtcPicker =  async type => {
    const data = await pickerImage(type );
    if (positionImage.imageId && data) {
      const imageData = [...selectAnotherEtc];
      const dataIndex = selectAnotherEtc.findIndex(item => item.id === positionImage.imageId);
      imageData[dataIndex] = data;
      setSelectAnotherEtc(imageData);

    } else {
      setSelectAnotherEtc([...selectAnotherEtc, data.data]);
      dispatch(editDataStepFourAction({
        attachment_id: [...selectAnotherEtc, data.data],
      }, 'attachment_id'));
      dispatch(disableButtonEditAction(true));
    }
  }

  const othersCamera =  async type => {
    const data = await pickerImage(type);
    if (positionImage.imageId && data) {
      const imageData = [...Others];
      const dataIndex = Others.findIndex(item => item.id === positionImage.imageId);
      imageData[dataIndex] = data;
      setOthers(data);

    } else {
      setOthers([...Others, data.data]);
      dispatch(editDataStepFourAction({
        attachment_other_photo: [...Others, data.data],
      }, 'attachment_other_photo'));
      dispatch(disableButtonEditAction(true));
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
        <VerticalContainer style={{backgroundColor: colors.lightYellow}}>
          <View style={styles.wrapperItemContainer}>
            <View style={styles.wrapperMessage}>
              <View style={styles.paddingHorizontal_15}>
                <TextWrapper marginTop="5" color={colors.red} textAlign="left">
                  * {i18n.t('registerUserInformation.isRequiredItem')}
                </TextWrapper>
              </View>
              {user?.info?.user_type === 0 ? (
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
                          dispatch(registerAccountErrorAction({
                            images: {}
                          }));
                        }}
                        errorMessage={!isEmpty(imageError) && imageError.attachment_id_front}
                      />
                    ) : (
                      <SelectImageComponent
                        title={i18n.t('certificateUpload.pleaseSelectADriverIsLicenseTable')}
                        des={i18n.t('certificateUpload.pleaseSelectADriverIsLicenseTableDes')}
                        imgUri={`${urls.DOMAIN_IMG}/${selectADriverTable[0].filename}.${selectADriverTable[0].extension}`}
                        handleRemoveImage={() => {
                          dispatch(disableButtonEditAction(true));
                          const array = [...selectADriverTable];
                          const index = array.indexOf(selectADriverTable[0]);
                          if (index !== -1) {
                            array.splice(index, 1);
                            setSelectADriverTable(array);
                            dispatch(editDataStepFourAction({
                              attachment_id_front: array,
                            }, 'attachment_id_front'));
                          }
                          dispatch(registerAccountErrorAction({
                            images: {}
                          }));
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
                          dispatch(registerAccountErrorAction({
                            images: {}
                          }));
                        }}
                        errorMessage={!isEmpty(imageError) && imageError.attachment_id_back}
                      />
                    ) : (
                      <SelectImageComponent
                        title={i18n.t('certificateUpload.pleaseSelectADriverIsLicenseBack')}
                        des={i18n.t('certificateUpload.pleaseSelectADriverIsLicenseBackDes')}
                        imgUri={`${urls.DOMAIN_IMG}/${selectADriverBack[0].filename}.${selectADriverBack[0].extension}`}
                        handleRemoveImage={() => {
                          dispatch(disableButtonEditAction(true));
                          const array = [...selectADriverBack];
                          const index = array.indexOf(selectADriverBack[0]);
                          if (index !== -1) {
                            array.splice(index, 1);
                            setSelectADriverBack(array);
                            dispatch(editDataStepFourAction({
                              attachment_id_back: array,
                            }, 'attachment_id_back'));
                          }
                          dispatch(registerAccountErrorAction({
                            images: {}
                          }));
                        }}
                      />
                    )
                  }

                  {selectAnotherEtc.map((image) => (
                    <SelectImageComponent
                      title={i18n.t('certificateUpload.pleaseSelectAnotherDocument')}
                      des={i18n.t('certificateUpload.pleaseSelectAnotherDocumentDes')}
                      imgUri={`${urls.DOMAIN_IMG}/${image.filename}.${image.extension}`}
                      handleRemoveImage={() => {
                        dispatch(disableButtonEditAction(true));
                        const array = [...selectAnotherEtc];
                        const index = array.indexOf(image);
                        if (index !== -1) {
                          array.splice(index, 1);
                          setSelectAnotherEtc(array);
                          dispatch(editDataStepFourAction({
                            attachment_id: array,
                          }, 'attachment_id'));
                        }
                        dispatch(registerAccountErrorAction({
                          images: {}
                        }));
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
                        dispatch(registerAccountErrorAction({
                          images: {}
                        }));
                      }}
                      errorMessage={!isEmpty(imageError) && imageError.attachment_id}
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
                      imgUri={`${urls.DOMAIN_IMG}/${image.filename}.${image.extension}`}
                      handleRemoveImage={() => {
                        dispatch(disableButtonEditAction(true));
                        const array = [...attachmentCertificate];
                        const index = array.indexOf(image);
                        if (index !== -1) {
                          array.splice(index, 1);
                          setAttachmentCertificate(array);
                          dispatch(editDataStepFourAction({
                            attachment_seal_certificate: array,
                          }, 'attachment_seal_certificate'));
                        }
                        dispatch(registerAccountErrorAction({
                          images: {}
                        }));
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
                        dispatch(registerAccountErrorAction({
                          images: {}
                        }));
                      }}
                      errorMessage={!isEmpty(imageError) && imageError.attachment_seal_certificate}
                    />
                  )}

                  {/* 2 */}
                  {selectRegister.map(image => (
                    <SelectImageComponent
                      title={i18n.t('certificateUpload.attachmentRegister')}
                      des={i18n.t('certificateUpload.attachmentRegisterDes')}
                      imgUri={`${urls.DOMAIN_IMG}/${image.filename}.${image.extension}`}
                      handleRemoveImage={() => {
                        dispatch(disableButtonEditAction(true));
                        const array = [...selectRegister];
                        const index = array.indexOf(image);
                        if (index !== -1) {
                          array.splice(index, 1);
                          setSelectRegister(array);
                          dispatch(editDataStepFourAction({
                            attachment_registry: array,
                          }, 'attachment_registry'));
                        }
                        dispatch(registerAccountErrorAction({
                          images: {}
                        }));
                      }}
                    />
                  ))}
                  {selectRegister.length < 5 && (
                    <SelectImageComponent
                      title={i18n.t('certificateUpload.attachmentRegister')}
                      des={i18n.t('certificateUpload.attachmentRegisterDes')}
                      onPress={async () => {
                        await setPositionImage({
                          position: 'attachment_registry',
                          imageId: null,
                        });
                        pickerRef.current.show();
                        dispatch(registerAccountErrorAction({
                          images: {}
                        }));
                      }}
                      errorMessage={!isEmpty(imageError) && imageError.attachment_registry}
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
              {/* CHua lamf */}
              {selectVehicleInspection.map((image, index) => (
                <>
                  <View style={[styles.wrapperItem, {paddingRight: 0, marginTop: 0}]}>
                    <SelectImageComponent
                      title={i18n.t('certificateUpload.attachmentVehicleVerification')}
                      des={i18n.t('certificateUpload.pleaseSelectCarVerification')}
                      imgUri={`${urls.DOMAIN_IMG}/${image.filename}.${image.extension}`}
                      handleRemoveImage={() => {
                        dispatch(disableButtonEditAction(true));
                        const array = [...selectVehicleInspection];
                        const indexs = array.indexOf(image);
                        if (indexs !== -1) {
                          array.splice(indexs, 1);
                          bodyNumber.splice(index, 1);
                          vehicle.splice(index, 1);
                          setVehicle([...vehicle]);
                          setBodyNumber([...bodyNumber]);
                          setSelectVehicleInspection(array);
                          dispatch(editDataStepFourAction({
                            attachment_vehicle: array,
                          }, 'attachment_vehicle'));
                          dispatch(editDataStepFourAction({
                            vehicle: [...vehicle],
                          }, 'vehicle'));
                          dispatch(editDataStepFourAction({
                            bodyNumber: [...bodyNumber],
                          }, 'bodyNumber'));
                        }
                        dispatch(registerAccountErrorAction({
                          images: {},
                        }));
                        dispatch(registerAccountErrorAction({
                          licensePlates: {}
                        }));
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
                        dispatch(editDataStepFourAction({
                          vehicle: newVehicle,
                        }, 'vehicle'));
                        dispatch(editDataStepFourAction({
                          bodyNumber: newBodyNumber,
                        }, 'bodyNumber'));
                        dispatch(registerAccountErrorAction({
                          licensePlates: {}
                        }));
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
                            dispatch(disableButtonEditAction(true));
                            const newBodyNumber = [...bodyNumber];
                            newBodyNumber[index] = text
                            setBodyNumber(newBodyNumber)
                            dispatch(editDataStepFourAction({
                              bodyNumber: newBodyNumber,
                            }, 'bodyNumber'));
                          }}
                          disabled={vehicle[index] === '0'}
                          removeText={() => {
                            dispatch(disableButtonEditAction(true));
                            const newBodyNumber = [...bodyNumber];
                            newBodyNumber[index] = '';
                            setBodyNumber(newBodyNumber);
                            dispatch(editDataStepFourAction({
                              bodyNumber: newBodyNumber,
                            }, 'bodyNumber'));
                          }}
                          textAlign='right'
                          error={vehicle[index] === '0' && !isEmpty(licensePlates) && licensePlates[index]}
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
                        dispatch(editDataStepFourAction({
                          vehicle: newVehicle,
                        }, 'vehicle'));
                        dispatch(editDataStepFourAction({
                          bodyNumber: newBodyNumber,
                        }, 'bodyNumber'));
                        dispatch(registerAccountErrorAction({
                          licensePlates: {}
                        }));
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
                            dispatch(disableButtonEditAction(true));
                            const newBodyNumber = [...bodyNumber];
                            newBodyNumber[index] = text
                            setBodyNumber(newBodyNumber)
                            dispatch(editDataStepFourAction({
                              bodyNumber: newBodyNumber,
                            }, 'bodyNumber'));
                          }}
                          disabled={vehicle[index] === '1'}
                          removeText={() => {
                            dispatch(disableButtonEditAction(true));
                            const newBodyNumber = [...bodyNumber];
                            newBodyNumber[index] = '';
                            setBodyNumber(newBodyNumber);
                            dispatch(editDataStepFourAction({
                              bodyNumber: newBodyNumber,
                            }, 'bodyNumber'));
                          }}
                          textAlign='right'
                          error={vehicle[index] === '1' && !isEmpty(licensePlates) && licensePlates[index]}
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
                    dispatch(registerAccountErrorAction({
                      images: {},
                    }));
                    dispatch(registerAccountErrorAction({
                      licensePlates: {}
                    }));
                  }}
                  errorMessage={!isEmpty(imageError) && imageError.attachment_vehicle}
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
                  imgUri={`${urls.DOMAIN_IMG}/${image.filename}.${image.extension}`}
                  handleRemoveImage={() => {
                    dispatch(disableButtonEditAction(true));
                    const array = [...chooseFoodHygieneOfficer];
                    const index = array.indexOf(image);
                    if (index !== -1) {
                      array.splice(index, 1);
                      setChooseFoodHygieneOfficer(array);
                      dispatch(editDataStepFourAction({
                        attachment_food_hygiene: array,
                      }, 'attachment_food_hygiene'));
                    }
                    dispatch(registerAccountErrorAction({
                      images: {}
                    }));
                  }}
                />
              ))}
              {chooseFoodHygieneOfficer.length < 5 && (
                <SelectImageComponent
                  title={i18n.t('certificateUpload.chooseFoodHygieneOfficer')}
                  des={i18n.t('certificateUpload.chooseFoodHygieneOfficerDes')}
                  onPress={async () => {
                    await setPositionImage({
                      position: 'attachment_food_hygiene',
                      imageId: null,
                    });
                    pickerRef.current.show();
                    dispatch(registerAccountErrorAction({
                      images: {}
                    }));
                  }}
                  errorMessage={!isEmpty(imageError) && imageError.attachment_food_hygiene}
                />
              )}

              {/* 6 */}
              {selectPLInsurance.map(image => (
                <SelectImageComponent
                  title={i18n.t('certificateUpload.selectPLInsurance')}
                  des={i18n.t('certificateUpload.selectPLInsuranceDes')}
                  imgUri={`${urls.DOMAIN_IMG}/${image.filename}.${image.extension}`}
                  handleRemoveImage={() => {
                    dispatch(disableButtonEditAction(true));
                    const array = [...selectPLInsurance];
                    const index = array.indexOf(image);
                    if (index !== -1) {
                      array.splice(index, 1);
                      setSelectPLInsurance(array);
                      dispatch(editDataStepFourAction({
                        attachment_insurance: array,
                      }, 'attachment_insurance'));
                    }
                    dispatch(registerAccountErrorAction({
                      images: {}
                    }));
                  }}
                />
              ))}
              {selectPLInsurance.length < 5 && (
                <SelectImageComponent
                  title={i18n.t('certificateUpload.selectPLInsurance')}
                  des={i18n.t('certificateUpload.chooseFoodHygieneOfficerDes')}
                  onPress={async () => {
                    await setPositionImage({
                      position: 'attachment_insurance',
                      imageId: null,
                    });
                    pickerRef.current.show();
                    dispatch(registerAccountErrorAction({
                      images: {}
                    }));
                  }}
                  errorMessage={!isEmpty(imageError) && imageError.attachment_insurance}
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
                  imgUri={`${urls.DOMAIN_IMG}/${image.filename}.${image.extension}`}
                  handleRemoveImage={() => {
                    dispatch(disableButtonEditAction(true));
                    const array = [...faceOwnerOrSeller];
                    const index = array.indexOf(image);
                    if (index !== -1) {
                      array.splice(index, 1);
                      setFaceOwnerOrSeller(array);
                      dispatch(editDataStepFourAction({
                        attachment_face_photo: array,
                      }, 'attachment_face_photo'));
                    }
                    dispatch(registerAccountErrorAction({
                      images: {}
                    }));
                  }}
                  footerSelect
                />
              ))}
              {faceOwnerOrSeller.length < 5 && (
                <SelectImageComponent
                  title={i18n.t('certificateUpload.faceOwnerOrSeller')}
                  onPress={async () => {
                    await setPositionImage({
                      position: 'attachment_face_photo',
                      imageId: null,
                    });
                    pickerRef.current.show();
                    dispatch(registerAccountErrorAction({
                      images: {}
                    }));
                  }}
                  errorMessage={!isEmpty(imageError) && imageError.attachment_face_photo}
                  footerSelect
                />
              )}

              {/* 8 */}
              {carPhoto.map(image => (
                <SelectImageComponent
                  title={i18n.t('certificateUpload.carPhoto')}
                  imgUri={`${urls.DOMAIN_IMG}/${image.filename}.${image.extension}`}
                  handleRemoveImage={() => {
                    dispatch(disableButtonEditAction(true));
                    const array = [...carPhoto];
                    const index = array.indexOf(image);
                    if (index !== -1) {
                      array.splice(index, 1);
                      setCarPhoto(array);
                      dispatch(editDataStepFourAction({
                        attachment_car_photo: array,
                      }, 'attachment_car_photo'));
                    }
                    dispatch(registerAccountErrorAction({
                      images: {}
                    }));
                  }}
                  footerSelect
                />
              ))}
              {carPhoto.length < 5 && (
                <SelectImageComponent
                  title={i18n.t('certificateUpload.carPhoto')}
                  onPress={async () => {
                    await setPositionImage({
                      position: 'attachment_car_photo',
                      imageId: null,
                    });
                    pickerRef.current.show();
                    dispatch(registerAccountErrorAction({
                      images: {}
                    }));
                  }}
                  errorMessage={!isEmpty(imageError) && imageError.attachment_car_photo}
                  footerSelect
                />
              )}

              {/* 9 */}
              {Others.map(image => (
                <SelectImageComponent
                  title={i18n.t('certificateUpload.othersUpTo3PhotosCanBeUploaded')}
                  imgUri={`${urls.DOMAIN_IMG}/${image.filename}.${image.extension}`}
                  handleRemoveImage={() => {
                    dispatch(disableButtonEditAction(true));
                    const array = [...Others];
                    const index = array.indexOf(image);
                    if (index !== -1) {
                      array.splice(index, 1);
                      setOthers(array);
                      dispatch(editDataStepFourAction({
                        attachment_other_photo: array,
                      }, 'attachment_other_photo'));
                    }
                    dispatch(registerAccountErrorAction({
                      images: {}
                    }));
                  }}
                  footerSelect
                />
              ))}
              {Others.length < 5 && (
                <SelectImageComponent
                  title={i18n.t('certificateUpload.othersUpTo3PhotosCanBeUploaded')}
                  onPress={async () => {
                    await setPositionImage({
                      position: 'attachment_other_photo',
                      imageId: null,
                    });
                    pickerRef.current.show();
                    dispatch(registerAccountErrorAction({
                      images: {}
                    }));
                  }}
                  footerSelect
                  noRequired
                />
              )}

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

export default EditCertificateUpload;
