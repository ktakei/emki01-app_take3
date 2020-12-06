import React, { useEffect, useState } from 'react';
import {
  View,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import _ from 'lodash';
import Icon from 'react-native-vector-icons/FontAwesome';
import ImagePicker from 'react-native-image-picker';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview';
import { useDispatch, useSelector } from 'react-redux';
import { VerticalContainer, TextWrapper } from '../../styles/styledComponent';
import colors from '../../styles/colors';
import styles from '../../styles/non-auth/certificateUpload';
import ButtonComponent from '../../components/ButtonComponent';
import StepIndicatorComponent from '../../styles/component/StepIndicatorComponent';
import i18n from '../../translations';
import { uploadImageAction, updateImageData } from '../../store/actions/createUserActions';
import { post } from '../../repositories/remote/network';
import LoadingComponent from '../../components/LoadingComponent';

function CertificateUpload(props){
  const userData = useSelector((state) => state.createUser.userData);
  const { navigation } = props;
  const dispatch = useDispatch();

  const [attachmentCertificate, setAttachmentCertificate] = useState('');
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
  const [isLoading, setLoading] = useState(false);

  const [individual, setIndividual] = useState(props.route.params.selectIndividual);

  useEffect(() => {
    const lengthImage = selectVehicleInspection.length +
      selectBusinessPermit.length +
      chooseFoodHygieneOfficer.length +
      selectPLInsurance.length +
      faceOwnerOrSeller.length +
      carPhoto.length +
      Others.length;
    const lengthPersonal = selectAnotherEtc.length + lengthImage + 2;
    const lengthLegal = selectRegister.length + lengthImage + 1;

    if (((selectADriverTable !== '' && selectADriverBack !== '' && selectAnotherEtc.length > 0)
      || (attachmentCertificate !== '' && selectRegister.length > 0))
      && selectVehicleInspection.length > 0
      && selectBusinessPermit.length > 0
      && chooseFoodHygieneOfficer.length > 0
      && faceOwnerOrSeller.length > 0
      && carPhoto.length > 0
      && (lengthPersonal >= 9 || lengthLegal >= 8)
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
    Others
  ]);

  const pickerImage = (position, imageId) => {
    const options = {
      title: i18n.t('pickerImageOptions.title'),
      cancelButtonTitle: i18n.t('pickerImageOptions.cancelButtonTitle'),
      takePhotoButtonTitle: i18n.t('pickerImageOptions.takePhotoButtonTitle'),
      chooseFromLibraryButtonTitle: i18n.t('pickerImageOptions.chooseFromLibraryButtonTitle'),
      storageOptions: {
        skipBackup: true,
        path: 'images',
        privateDirectory: true,
      },
      maxWidth: 1000,
      maxHeight: 1000,
    };
    return new Promise(((resolve, reject) => {
      ImagePicker.showImagePicker(options, async (response) => {
          if (response.didCancel) {
              reject('User cancelled image picker');
          } else if (response.error) {
              reject('ImagePicker Error: ', response.error);
          } else if (response.camera) {
              reject('User tapped custom button: ', response.camera);
          } else {
            const uploadImageRes = await dispatch(uploadImageAction({uri: response.uri}));
            if (uploadImageRes) {
              const dataIdImage = dataImage;
              dataIdImage[uploadImageRes.data.id] = position;
              if (imageId) {
                delete dataIdImage[imageId];
              }
              setDataImage(dataIdImage);

              const source = {
                uri: response.uri,
                id: uploadImageRes.data.id
              };
              resolve(source);
            }
          }
      })
  }))
};

const attachmentCertificatePicker =  async (imageId) => {
    const data = await pickerImage('attachment_seal_certificate', imageId);
    setAttachmentCertificate(data);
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

const launchCamera = (position, imageId) => {
    const options = {
      storageOptions: {
        skipBackup: true,
        path: 'images',
        privateDirectory: true,
      },
      maxWidth: 1000,
      maxHeight: 1000,
    };
    return new Promise(((resolve, reject) => {
      ImagePicker.launchCamera(options, async (response) => {
          if (response.didCancel) {
              reject('User cancelled image picker');
          } else if (response.error) {
              reject('ImagePicker Error: ', response.error);
          } else if (response.camera) {
              reject('User tapped custom button: ', response.camera);
          } else {
            const uploadImageRes = await dispatch(uploadImageAction({uri: response.uri}));
            if (uploadImageRes) {
              const dataIdImage = dataImage;
              dataIdImage[uploadImageRes.data.id] = position;
              if (imageId) {
                delete dataIdImage[imageId];
              }
              setDataImage(dataIdImage);

              const source = {
                uri: response.uri,
                id: uploadImageRes.data.id
              };
              resolve(source);
            }
          }
      })
  }))
};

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
              <TextWrapper color={colors.lightBlue} textAlign='left' marginTop="0" fontSize="18" fontWeight="bold">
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
                    <TextWrapper marginTop="0" textAlign="left">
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
                        <TextWrapper marginTop="0" fontSize="12" textAlign="left">
                          {i18n.t('certificateUpload.pleaseSelectADriverIsLicenseTable')}
                        </TextWrapper>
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
                        <TextWrapper marginTop="0" fontSize="12" textAlign="left">
                          {i18n.t('certificateUpload.pleaseSelectADriverIsLicenseBack')}
                        </TextWrapper>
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
                      <TextWrapper marginTop="0" fontSize="12" textAlign="left">
                        {i18n.t('certificateUpload.pleaseSelectAnotherDocument')}
                      </TextWrapper>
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
                    <TextWrapper marginTop="0" textAlign="left">
                      {i18n.t('certificateUpload.attachmentCertificate')}
                      <TextWrapper color={colors.red}>※</TextWrapper>
                    </TextWrapper>
                  </View>

                  {_.isEmpty(attachmentCertificate) ?
                    (
                      <View style={styles.wrapperItem}>
                        <View style={styles.wrapperImgFooter}>
                          <Icon onPress={() => attachmentCertificatePicker()} name="camera-retro" size={20} color={colors.blue} />
                        </View>
                        <TextWrapper marginTop="0" fontSize="12" textAlign="left">
                          {i18n.t('certificateUpload.selectCertificate')}
                        </TextWrapper>
                      </View>
                    ) : (
                      <View style={styles.wrapperItem}>
                        <TouchableOpacity activeOpacity={0.8} onPress={() => attachmentCertificatePicker(attachmentCertificate.id)}>
                          <Image
                            style={styles.imageStyle}
                            source={{uri: attachmentCertificate.uri}}
                          />
                        </TouchableOpacity>
                        <Icon
                          style={styles.iconDelete}
                          name="times"
                          size={20}
                          color={colors.colorDisabled}
                          onPress={() => {
                            setAttachmentCertificate('');
                            const data = {...dataImage};
                            delete data[attachmentCertificate.id];
                            setDataImage(data);
                          }}
                        />
                      </View>
                    )
                  }
                  {/* 2 */}
                  <View style={styles.wrapperTitle}>
                    <View
                      style={styles.verticalLine}
                    />
                    <TextWrapper marginTop="0" textAlign="left">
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
                      <TextWrapper fontSize="12" marginTop="0" textAlign="left">
                        {i18n.t('certificateUpload.selectRegister')}
                      </TextWrapper>
                    </View>
                  )}
                </>
              )}

              {/* 3 */}
              <View style={styles.wrapperTitle}>
                <View
                  style={styles.verticalLine}
                />
                <TextWrapper marginTop="0" textAlign="left">
                  {i18n.t('certificateUpload.attachmentVehicleVerification')}
                  <TextWrapper color={colors.red}>※</TextWrapper>
                </TextWrapper>
              </View>

              {selectVehicleInspection.map(image => (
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
              ))}
              {selectVehicleInspection.length < 3 && (
                <View style={styles.wrapperItem}>
                  <View style={styles.wrapperImgFooter}>
                    <Icon onPress={() => selectVehicleInspectionPicker()} name="camera-retro" size={20} color={colors.blue} />
                  </View>
                  <TextWrapper fontSize="12" marginTop="0" textAlign="left">
                    {i18n.t('certificateUpload.pleaseSelectCarVerification')}
                  </TextWrapper>
                </View>
              )}

              {/* 4 */}
              <View style={styles.wrapperTitle}>
                <View
                  style={styles.verticalLine}
                />
                <TextWrapper marginTop="0" textAlign="left">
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
                  <TextWrapper fontSize="12" marginTop="0" textAlign="left">
                    {i18n.t('certificateUpload.selectBusinessPermit')}
                  </TextWrapper>
                </View>
              )}

              {/* 5 */}
              <View style={styles.wrapperTitle}>
                <View
                  style={styles.verticalLine}
                />
                <TextWrapper marginTop="0" textAlign="left">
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
                  <TextWrapper fontSize="12" marginTop="0" textAlign="left">
                    {i18n.t('certificateUpload.chooseFoodHygieneOfficer')}
                  </TextWrapper>
                </View>
              )}

              {/* 6 */}
              <View style={styles.wrapperTitle}>
                <View
                  style={styles.verticalLine}
                />
                <TextWrapper marginTop="0" textAlign="left">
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
                  <TextWrapper fontSize="12" marginTop="0" textAlign="left">
                    {i18n.t('certificateUpload.selectPLInsurance')}
                  </TextWrapper>
                </View>
              )}
              {/* Footer */}
              <View style={styles.hrStyle} />
              <TextWrapper color={colors.lightBlue} textAlign='left' marginTop="0" fontSize="18" fontWeight="bold">
                {i18n.t('certificateUpload.photosToUseOnYourAccount')}
              </TextWrapper>
              {/* 7 */}
              <View style={styles.wrapperTitle}>
                <View
                  style={styles.verticalLine}
                />
                <TextWrapper marginTop="0" textAlign="left">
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
                  <TextWrapper color={colors.blue} fontSize="12" marginTop="0" textAlign="left">
                    {i18n.t('certificateUpload.photography')}
                  </TextWrapper>
                </View>
              )}

              <View style={styles.wrapperTitle}>
                <View
                  style={styles.verticalLine}
                />
                <TextWrapper marginTop="0" textAlign="left">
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
                  <TextWrapper color={colors.blue} fontSize="12" marginTop="0" textAlign="left">
                    {i18n.t('certificateUpload.photography')}
                  </TextWrapper>
                </View>
              )}

              <View style={styles.wrapperTitle}>
                <View
                  style={styles.verticalLine}
                />
                <TextWrapper marginTop="0" textAlign="left">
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
                  <TextWrapper color={colors.blue} fontSize="12" marginTop="0" textAlign="left">
                    {i18n.t('certificateUpload.photography')}
                  </TextWrapper>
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
                onPress={() => {
                  dispatch(updateImageData(dataImage));
                  userData.images = dataImage;
                  setLoading(true);
                  post('https://emki.ml/api/users', userData, {
                    'Api-secure-key': 'zZh2Yg93rR3uTA4p88th24v2st3CVcdSwK13nuVbg8A=',
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                  }).then(data => {
                    console.log(data);
                    navigation.navigate('RegisterInformationFinished');
                  }).catch(error => {
                    console.log(error);
                  }).finally(() => {
                    setLoading(false);
                  });
                }}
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
