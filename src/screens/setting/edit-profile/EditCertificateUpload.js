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

const authService = require('../../../repositories/remote/service/authService');

function EditCertificateUpload ({ route, navigation }) {
  // step 5
  const pickerRef = useRef();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.editProfileReducer.user);

  const [individual] = useState(user?.info?.user_type);

  const [attachmentCertificate, setAttachmentCertificate] = useState(user?.images?.attachment_seal_certificate);
  const [selectRegister, setSelectRegister] = useState(user?.images?.attachment_registry);
  const [selectVehicleInspection, setSelectVehicleInspection] = useState(user?.images?.attachment_vehicle);
  const [chooseFoodHygieneOfficer, setChooseFoodHygieneOfficer] = useState(user?.images?.attachment_food_hygiene);
  const [selectPLInsurance, setSelectPLInsurance] = useState(user?.images?.attachment_insurance);
  const [faceOwnerOrSeller, setFaceOwnerOrSeller] = useState(user?.images?.attachment_face_photo);
  const [carPhoto, setCarPhoto] = useState(user?.images?.attachment_car_photo);
  const [Others, setOthers] = useState(user?.images?.attachment_other_photo)
  const [selectADriverTable, setSelectADriverTable] = useState(user?.images?.attachment_id_front);
  const [selectADriverBack, setSelectADriverBack] = useState(user?.images?.attachment_id_back);
  const [selectAnotherEtc, setSelectAnotherEtc] = useState(user?.images?.attachment_id);

  const [vehicle, setVehicle] = useState(user?.info?.type_car);
  const [bodyNumber, setBodyNumber] = useState(user?.info?.license_plates);

  const [dataImage, setDataImage] = useState({});
  const [positionImage, setPositionImage] = useState({});

  useEffect(() => {
    //
  }, []);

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

                  {isEmpty(user?.images?.attachment_id_front) ?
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
                        // imgUri={selectADriverTable.uri}
                        imgUri={`${urls.DOMAIN_IMG}/${user?.images?.attachment_id_front[0].filename}.${user?.images?.attachment_id_front[0].extension}`}
                        handleRemoveImage={() => {
                          // setSelectADriverTable([]);
                          const data = {...dataImage};
                          delete data[selectADriverTable.id];
                          setDataImage(data);
                        }}
                      />
                    )
                  }

                  {isEmpty(user?.images?.attachment_id_back) ?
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
                        // imgUri={selectADriverBack.uri}
                        imgUri={`${urls.DOMAIN_IMG}/${user?.images?.attachment_id_back[0].filename}.${user?.images?.attachment_id_back[0].extension}`}
                        handleRemoveImage={() => {
                          // setSelectADriverBack([]);
                          const data = {...dataImage};
                          delete data[selectADriverBack.id];
                          setDataImage(data);
                        }}
                      />
                    )
                  }

                  {user?.images?.attachment_id.map((image) => (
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
                      // imgUri={image.uri}
                      imgUri={`${urls.DOMAIN_IMG}/${image.filename}.${image.extension}`}
                      handleRemoveImage={() => {
                        // setSelectAnotherEtc(selectAnotherEtc.filter(item => item.id !== image.id));
                        const data = {...dataImage};
                        delete data[image.id];
                        setDataImage(data);
                      }}
                    />
                  ))}
                  {user?.images?.attachment_id.length < 3 && (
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

                  {user?.images?.attachment_seal_certificate.map(image => (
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
                      imgUri={`${urls.DOMAIN_IMG}/${image.filename}.${image.extension}`}
                      handleRemoveImage={() => {
                        // setAttachmentCertificate(attachmentCertificate.filter(item => item.id !== image.id));
                        const data = {...dataImage};
                        delete data[image.id];
                        setDataImage(data);
                      }}
                    />
                  ))}
                  {user?.images?.attachment_seal_certificate.length < 5 && (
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
                  {user?.images?.attachment_registry.map(image => (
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
                      imgUri={`${urls.DOMAIN_IMG}/${image.filename}.${image.extension}`}
                      handleRemoveImage={() => {
                        // setSelectRegister(selectRegister.filter(item => item.id !== image.id));
                        const data = {...dataImage};
                        delete data[image.id];
                        setDataImage(data);
                      }}
                    />
                  ))}
                  {user?.images?.attachment_registry.length < 5 && (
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

              {user?.images?.attachment_vehicle.map((image, index) => (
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
                      imgUri={`${urls.DOMAIN_IMG}/${image.filename}.${image.extension}`}
                      handleRemoveImage={() => {
                        // setSelectVehicleInspection(selectVehicleInspection.filter(item => item.id !== image.id));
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
                        {/* {vehicle[index] === '0' ? ( <View style={styles.checked} /> ) : null} */}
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
                          // value={vehicle[index] === '0' ? bodyNumber[index]: ''}
                          onChangeText={text => {
                            const newBodyNumber = [...bodyNumber];
                            newBodyNumber[index] = text
                            setBodyNumber(newBodyNumber)
                          }}
                          // disabled={vehicle[index] === '0'}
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
                        {/* {vehicle[index] === '1' ? ( <View style={styles.checked} /> ) : null} */}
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
                          // value={vehicle[index] === '1' ? bodyNumber[index]: ''}
                          onChangeText={text => {
                            const newBodyNumber = [...bodyNumber];
                            newBodyNumber[index] = text
                            setBodyNumber(newBodyNumber)
                          }}
                          // disabled={vehicle[index] === '1'}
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
              {user?.images?.attachment_vehicle.length < 5 && (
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

              {user?.images?.attachment_food_hygiene.map(image => (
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
                  imgUri={`${urls.DOMAIN_IMG}/${image.filename}.${image.extension}`}
                  handleRemoveImage={() => {
                    // setChooseFoodHygieneOfficer(chooseFoodHygieneOfficer.filter(item => item.id !== image.id));
                    const data = {...dataImage};
                    delete data[image.id];
                    setDataImage(data);
                  }}
                />
              ))}
              {user?.images?.attachment_food_hygiene.length < 5 && (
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
              {user?.images?.attachment_insurance.map(image => (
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
                  imgUri={`${urls.DOMAIN_IMG}/${image.filename}.${image.extension}`}
                  handleRemoveImage={() => {
                    // setSelectPLInsurance(selectPLInsurance.filter(item => item.id !== image.id));
                    const data = {...dataImage};
                    delete data[image.id];
                    setDataImage(data);
                  }}
                />
              ))}
              {user?.images?.attachment_insurance.length < 5 && (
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

              {user?.images?.attachment_face_photo.map(image => (
                <SelectImageComponent
                  title={i18n.t('certificateUpload.faceOwnerOrSeller')}
                  onPress={async () => {
                    await setPositionImage({
                      position: 'attachment_face_photo',
                      imageId: image.id,
                    });
                    pickerRef.current.show();
                  }}
                  imgUri={`${urls.DOMAIN_IMG}/${image.filename}.${image.extension}`}
                  handleRemoveImage={() => {
                    // setFaceOwnerOrSeller(faceOwnerOrSeller.filter(item => item.id !== image.id));
                    const data = {...dataImage};
                    delete data[image.id];
                    setDataImage(data);
                  }}
                  footerSelect
                />
              ))}
              {user?.images?.attachment_face_photo.length < 5 && (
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
              {user?.images?.attachment_car_photo.map(image => (
                <SelectImageComponent
                  title={i18n.t('certificateUpload.carPhoto')}
                  onPress={async () => {
                    await setPositionImage({
                      position: 'attachment_car_photo',
                      imageId: image.id,
                    });
                    pickerRef.current.show();
                  }}
                  imgUri={`${urls.DOMAIN_IMG}/${image.filename}.${image.extension}`}
                  handleRemoveImage={() => {
                    // setCarPhoto(carPhoto.filter(item => item.id !== image.id));
                    const data = {...dataImage};
                    delete data[image.id];
                    setDataImage(data);
                  }}
                  footerSelect
                />
              ))}
              {user?.images?.attachment_car_photo.length < 5 && (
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
              {user?.images?.attachment_other_photo.map(image => (
                <SelectImageComponent
                  title={i18n.t('certificateUpload.othersUpTo3PhotosCanBeUploaded')}
                  onPress={async () => {
                    await setPositionImage({
                      position: 'attachment_other_photo',
                      imageId: image.id,
                    });
                    pickerRef.current.show();
                  }}
                  imgUri={`${urls.DOMAIN_IMG}/${image.filename}.${image.extension}`}
                  handleRemoveImage={() => {
                    // setOthers(Others.filter(item => item.id !== image.id));
                    const data = {...dataImage};
                    delete data[image.id];
                    setDataImage(data);
                  }}
                  footerSelect
                />
              ))}
              {user?.images?.attachment_other_photo.length < 5 && (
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
