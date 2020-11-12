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
import { VerticalContainer, TextWrapper } from '../../styles/styledComponent';
import colors from '../../styles/colors';
import styles from '../../styles/sign-in/certificateUpload';
import ButtonComponent from '../../components/ButtonComponent';
import StepIndicatorComponent from '../../styles/component/StepIndicatorComponent';
import i18n from '../../translations';

function CertificateUpload(props){
  const { navigation } = props;

  const [attachmentCertificate, setAttachmentCertificate] = useState('');
  const [selectRegister, setSelectRegister] = useState('');
  const [selectVehicleInspection, setSelectVehicleInspection] = useState('');
  const [selectBusinessPermit, setSelectBusinessPermit] = useState('');
  const [chooseFoodHygieneOfficer, setChooseFoodHygieneOfficer] = useState('');
  const [selectPLInsurance, setSelectPLInsurance] = useState('');

  const [selectADriverTable, setSelectADriverTable] = useState('');
  const [selectADriverBack, setSelectADriverBack] = useState('');
  const [selectAnotherEtc, setSelectAnotherEtc] = useState('');

  const [faceOwnerOrSeller, setFaceOwnerOrSeller] = useState('');
  const [carPhoto, setCarPhoto] = useState('');
  const [Others, setOthers] = useState('');

  const [individual, setIndividual] = useState(props.route.params.selectIndividual);

  const pickerImage = () => {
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
      maxWidth: 240,
      maxHeight: 240,
    };
    return new Promise(((resolve, reject) => {
      ImagePicker.showImagePicker(options, (response) => {
          if (response.didCancel) {
              reject('User cancelled image picker');
          } else if (response.error) {
              reject('ImagePicker Error: ', response.error);
          } else if (response.camera) {
              reject('User tapped custom button: ', response.camera);
          } else {
              const source = response.uri;
              resolve(source);
          }
      })
  }))
};

const attachmentCertificatePicker =  async () => {
    const data = await pickerImage();
    setAttachmentCertificate(data);
  }

const selectRegisterPicker =  async () => {
    const data = await pickerImage();
    setSelectRegister(data);
}

const selectVehicleInspectionPicker =  async () => {
    const data = await pickerImage();
    setSelectVehicleInspection(data);
}

const selectBusinessPermitPicker =  async () => {
    const data = await pickerImage();
    setSelectBusinessPermit(data);
}

const chooseFoodHygieneOfficerPicker =  async () => {
    const data = await pickerImage();
    setChooseFoodHygieneOfficer(data);
}

const selectPLInsurancePicker =  async () => {
    const data = await pickerImage();
    setSelectPLInsurance(data);
}

const launchCamera = () => {
    const options = {
      storageOptions: {
        skipBackup: true,
        path: 'images',
        privateDirectory: true,
      },
      maxWidth: 240,
      maxHeight: 240,
    };
    return new Promise(((resolve, reject) => {
      ImagePicker.launchCamera(options, (response) => {
          if (response.didCancel) {
              reject('User cancelled image picker');
          } else if (response.error) {
              reject('ImagePicker Error: ', response.error);
          } else if (response.camera) {
              reject('User tapped custom button: ', response.camera);
          } else {
              const source = response.uri;
              resolve(source);
          }
      })
  }))
};

const faceOwnerOrSellerCamera =  async () => {
  const data = await launchCamera();
  setFaceOwnerOrSeller(data);
}

const carPhotoCamera =  async () => {
  const data = await launchCamera();
  setCarPhoto(data);
}

const selectADriverTablePicker =  async () => {
  const data = await pickerImage();
  setSelectADriverTable(data);
}

const selectADriverBackPicker =  async () => {
  const data = await pickerImage();
  setSelectADriverBack(data);
}

const selectAnotherEtcPicker =  async () => {
  const data = await pickerImage();
  setSelectAnotherEtc(data);
}

  const othersCamera =  async () => {
    const data = await launchCamera();
    setOthers(data);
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
                        <View style={styles.wrapperImg}>
                          <Icon onPress={() => selectADriverTablePicker()} name="image" size={20} color={colors.colorDisabled} />
                        </View>
                        <TextWrapper marginTop="0" fontSize="12" textAlign="left">
                          {i18n.t('certificateUpload.pleaseSelectADriverIsLicenseTable')}
                        </TextWrapper>
                      </View>
                    ) : (
                      <View style={styles.wrapperItem}>
                        <TouchableOpacity activeOpacity={0.8} onPress={() => selectADriverTablePicker()}>
                          <Image
                            style={styles.imageStyle}
                            source={{uri: selectADriverTable}}
                          />
                        </TouchableOpacity>
                        <Icon style={styles.iconDelete} onPress={() => setSelectADriverTable('')} name="times" size={20} color={colors.colorDisabled} />
                      </View>
                    )
                  }

                  {_.isEmpty(selectADriverBack) ?
                    (
                      <View style={styles.wrapperItem}>
                        <View style={styles.wrapperImg}>
                          <Icon onPress={() => selectADriverBackPicker()} name="image" size={20} color={colors.colorDisabled} />
                        </View>
                        <TextWrapper marginTop="0" fontSize="12" textAlign="left">
                          {i18n.t('certificateUpload.pleaseSelectADriverIsLicenseBack')}
                        </TextWrapper>
                      </View>
                    ) : (
                      <View style={styles.wrapperItem}>
                        <TouchableOpacity activeOpacity={0.8} onPress={() => selectADriverBackPicker()}>
                          <Image
                            style={styles.imageStyle}
                            source={{uri: selectADriverBack}}
                          />
                        </TouchableOpacity>
                        <Icon style={styles.iconDelete} onPress={() => setSelectADriverBack('')} name="times" size={20} color={colors.colorDisabled} />
                      </View>
                    )
                  }

                  {_.isEmpty(selectAnotherEtc) ?
                    (
                      <View style={styles.wrapperItem}>
                        <View style={styles.wrapperImg}>
                          <Icon onPress={() => selectAnotherEtcPicker()} name="image" size={20} color={colors.colorDisabled} />
                        </View>
                        <TextWrapper marginTop="0" fontSize="12" textAlign="left">
                          {i18n.t('certificateUpload.pleaseSelectAnotherDocument')}
                        </TextWrapper>
                      </View>
                    ) : (
                      <View style={styles.wrapperItem}>
                        <TouchableOpacity activeOpacity={0.8} onPress={() => selectAnotherEtcPicker()}>
                          <Image
                            style={styles.imageStyle}
                            source={{uri: selectAnotherEtc}}
                          />
                        </TouchableOpacity>
                        <Icon style={styles.iconDelete} onPress={() => setSelectAnotherEtc('')} name="times" size={20} color={colors.colorDisabled} />
                      </View>
                    )
                  }
                </>
              ) : (
                <>
                  {/* 1.2 */}
                  <View style={styles.wrapperTitle}>
                    <View
                      style={styles.verticalLine}
                    />
                    <TextWrapper marginTop="0" textAlign="left">
                      {i18n.t('certificateUpload.AttachmentCertificate')}
                      <TextWrapper color={colors.red}>※</TextWrapper>
                    </TextWrapper>
                  </View>

                  {_.isEmpty(attachmentCertificate) ?
                    (
                      <View style={styles.wrapperItem}>
                        <View style={styles.wrapperImg}>
                          <Icon onPress={() => attachmentCertificatePicker()} name="image" size={20} color={colors.colorDisabled} />
                        </View>
                        <TextWrapper marginTop="0" fontSize="12" textAlign="left">
                          {i18n.t('certificateUpload.selectCertificate')}
                        </TextWrapper>
                      </View>
                    ) : (
                      <View style={styles.wrapperItem}>
                        <TouchableOpacity activeOpacity={0.8} onPress={() => attachmentCertificatePicker()}>
                          <Image
                            style={styles.imageStyle}
                            source={{uri: attachmentCertificate}}
                          />
                        </TouchableOpacity>
                        <Icon style={styles.iconDelete} onPress={() => setAttachmentCertificate('')} name="times" size={20} color={colors.colorDisabled} />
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

                  {_.isEmpty(selectRegister) ?
                    (
                      <View style={styles.wrapperItem}>
                        <View style={styles.wrapperImg}>
                          <Icon onPress={() => selectRegisterPicker()} name="image" size={20} color={colors.colorDisabled} />
                        </View>
                        <TextWrapper fontSize="12" marginTop="0" textAlign="left">
                          {i18n.t('certificateUpload.selectRegister')}
                        </TextWrapper>
                      </View>
                    ) : (
                      <View style={styles.wrapperItem}>
                        <TouchableOpacity activeOpacity={0.8} onPress={() => selectRegisterPicker()}>
                          <Image
                            style={styles.imageStyle}
                            source={{uri: selectRegister}}
                          />
                        </TouchableOpacity>
                        <Icon style={styles.iconDelete} onPress={() => setSelectRegister('')} name="times" size={20} color={colors.colorDisabled} />
                      </View>
                    )
                  }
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

              {_.isEmpty(selectVehicleInspection) ?
                  (
                    <View style={styles.wrapperItem}>
                      <View style={styles.wrapperImg}>
                        <Icon onPress={() => selectVehicleInspectionPicker()} name="image" size={20} color={colors.colorDisabled} />
                      </View>
                      <TextWrapper fontSize="12" marginTop="0" textAlign="left">
                        {i18n.t('certificateUpload.pleaseSelectCarVerification')}
                      </TextWrapper>
                    </View>
                  ) : (
                    <View style={styles.wrapperItem}>
                      <TouchableOpacity activeOpacity={0.8} onPress={() => selectVehicleInspectionPicker()}>
                        <Image
                          style={styles.imageStyle}
                          source={{uri: selectVehicleInspection}}
                        />
                      </TouchableOpacity>
                      <Icon style={styles.iconDelete} onPress={() => setSelectVehicleInspection('')} name="times" size={20} color={colors.colorDisabled} />
                    </View>
                  )
                }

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

              {_.isEmpty(selectBusinessPermit) ?
                  (
                    <View style={styles.wrapperItem}>
                      <View style={styles.wrapperImg}>
                        <Icon onPress={() => selectBusinessPermitPicker()} name="image" size={20} color={colors.colorDisabled} />
                      </View>
                      <TextWrapper fontSize="12" marginTop="0" textAlign="left">
                        {i18n.t('certificateUpload.selectBusinessPermit')}
                      </TextWrapper>
                    </View>
                  ) : (
                    <View style={styles.wrapperItem}>
                      <TouchableOpacity activeOpacity={0.8} onPress={() => selectBusinessPermitPicker()}>
                        <Image
                          style={styles.imageStyle}
                          source={{uri: selectBusinessPermit}}
                        />
                      </TouchableOpacity>
                      <Icon style={styles.iconDelete} onPress={() => setSelectBusinessPermit('')} name="times" size={20} color={colors.colorDisabled} />
                    </View>
                  )
                }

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

              {_.isEmpty(chooseFoodHygieneOfficer) ?
                  (
                    <View style={styles.wrapperItem}>
                      <View style={styles.wrapperImg}>
                        <Icon onPress={() => chooseFoodHygieneOfficerPicker()} name="image" size={20} color={colors.colorDisabled} />
                      </View>
                      <TextWrapper fontSize="12" marginTop="0" textAlign="left">
                        {i18n.t('certificateUpload.chooseFoodHygieneOfficer')}
                      </TextWrapper>
                    </View>
                  ) : (
                    <View style={styles.wrapperItem}>
                      <TouchableOpacity activeOpacity={0.8} onPress={() => chooseFoodHygieneOfficerPicker()}>
                        <Image
                          style={styles.imageStyle}
                          source={{uri: chooseFoodHygieneOfficer}}
                        />
                      </TouchableOpacity>
                      <Icon style={styles.iconDelete} onPress={() => setChooseFoodHygieneOfficer('')} name="times" size={20} color={colors.colorDisabled} />
                    </View>
                  )
                }

              {/* 6 */}
              <View style={styles.wrapperTitle}>
                <View
                  style={styles.verticalLine}
                />
                <TextWrapper marginTop="0" textAlign="left">
                  {i18n.t('certificateUpload.attachmentAboutPLInsurance')}
                </TextWrapper>
              </View>

              {_.isEmpty(selectPLInsurance) ?
                  (
                    <View style={styles.wrapperItem}>
                      <View style={styles.wrapperImg}>
                        <Icon onPress={() => selectPLInsurancePicker()} name="image" size={20} color={colors.colorDisabled} />
                      </View>
                      <TextWrapper fontSize="12" marginTop="0" textAlign="left">
                        {i18n.t('certificateUpload.selectPLInsurance')}
                      </TextWrapper>
                    </View>
                  ) : (
                    <View style={styles.wrapperItem}>
                      <TouchableOpacity activeOpacity={0.8} onPress={() => selectPLInsurancePicker()}>
                        <Image
                          style={styles.imageStyle}
                          source={{uri: selectPLInsurance}}
                        />
                      </TouchableOpacity>
                      <Icon style={styles.iconDelete} onPress={() => setSelectPLInsurance('')} name="times" size={20} color={colors.colorDisabled} />
                    </View>
                  )
                }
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
                  {i18n.t('certificateUpload.FaceOwnerOrSeller')}
                  <TextWrapper color={colors.red}>※</TextWrapper>
                </TextWrapper>
              </View>

              {_.isEmpty(faceOwnerOrSeller) ?
                  (
                    <View style={styles.wrapperItem}>
                      <View style={styles.wrapperImgFooter}>
                        <Icon onPress={() => faceOwnerOrSellerCamera()} name="camera-retro" size={20} color={colors.blue} />
                      </View>
                      <TextWrapper color={colors.blue} fontSize="12" marginTop="0" textAlign="left">
                        {i18n.t('certificateUpload.photography')}
                      </TextWrapper>
                    </View>
                  ) : (
                    <View style={styles.wrapperItem}>
                      <TouchableOpacity activeOpacity={0.8} onPress={() => faceOwnerOrSellerCamera()}>
                        <Image
                          style={styles.imageStyle}
                          source={{uri: faceOwnerOrSeller}}
                        />
                      </TouchableOpacity>
                      <Icon style={styles.iconDelete} onPress={() => setFaceOwnerOrSeller('')} name="times" size={20} color={colors.colorDisabled} />
                    </View>
                  )
                }
              <View style={styles.wrapperTitle}>
                <View
                  style={styles.verticalLine}
                />
                <TextWrapper marginTop="0" textAlign="left">
                  {i18n.t('certificateUpload.carPhoto')}
                  <TextWrapper color={colors.red}>※</TextWrapper>
                </TextWrapper>
              </View>

              {_.isEmpty(carPhoto) ?
                  (
                    <View style={styles.wrapperItem}>
                      <View style={styles.wrapperImgFooter}>
                        <Icon onPress={() => carPhotoCamera()} name="camera-retro" size={20} color={colors.blue} />
                      </View>
                      <TextWrapper color={colors.blue} fontSize="12" marginTop="0" textAlign="left">
                        {i18n.t('certificateUpload.photography')}
                      </TextWrapper>
                    </View>
                  ) : (
                    <View style={styles.wrapperItem}>
                      <TouchableOpacity activeOpacity={0.8} onPress={() => carPhotoCamera()}>
                        <Image
                          style={styles.imageStyle}
                          source={{uri: carPhoto}}
                        />
                      </TouchableOpacity>
                      <Icon style={styles.iconDelete} onPress={() => setCarPhoto('')} name="times" size={20} color={colors.colorDisabled} />
                    </View>
                  )
                }

              <View style={styles.wrapperTitle}>
                <View
                  style={styles.verticalLine}
                />
                <TextWrapper marginTop="0" textAlign="left">
                  {i18n.t('certificateUpload.OthersUpTo3PhotosCanBeUploaded')}
                </TextWrapper>
              </View>

              {_.isEmpty(Others) ?
                (
                  <View style={styles.wrapperItem}>
                    <View style={styles.wrapperImgFooter}>
                      <Icon onPress={() => othersCamera()} name="camera-retro" size={20} color={colors.blue} />
                    </View>
                    <TextWrapper color={colors.blue} fontSize="12" marginTop="0" textAlign="left">
                      {i18n.t('certificateUpload.photography')}
                    </TextWrapper>
                  </View>
                ) : (
                  <View style={styles.wrapperItem}>
                    <TouchableOpacity activeOpacity={0.8} onPress={() => othersCamera()}>
                      <Image
                        style={styles.imageStyle}
                        source={{uri: Others}}
                      />
                    </TouchableOpacity>
                    <Icon style={styles.iconDelete} onPress={() => setCarPhoto('')} name="times" size={20} color={colors.colorDisabled} />
                  </View>
                )
              }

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
            backgroundColor={colors.lightBlue}
            title={i18n.t('registerUser.registration')}
            onPress={() => navigation.navigate('RegisterInformationFinished')}
          />
        </View>
      </View>
    </>
  );
}

export default CertificateUpload;
