/* eslint-disable no-nested-ternary, prefer-promise-reject-errors, array-callback-return */
import React, { useEffect, useState } from 'react';
import moment from 'moment';
import { View, Keyboard, Alert } from 'react-native';
import { SceneMap, TabView } from 'react-native-tab-view';
import isEmpty from 'lodash/isEmpty';
import { useDispatch, useSelector } from 'react-redux';
import TabBar from '../../components/TabBar';
import EditUserInformation from './edit-profile/EditUserInformation';
import EditItem from './edit-profile/EditItem';
import EditActivityField from './edit-profile/EditActivityField';
import EditCertificateUpload from './edit-profile/EditCertificateUpload';
import {
  disableButtonEditAction,
  getAuthUser,
  registerAccountErrorAction,
  resetStateEditProfile,
} from '../../store/actions/editProfileActions';
import { styles } from '../../styles/non-auth/registerUserInformation';
import ButtonComponent from '../../components/ButtonComponent';
import colors from '../../styles/colors';
import LoadingComponent from '../../components/LoadingComponent';
import validator, { ATTACHMENT } from '../../utils/validation';
import { editProfile } from '../../repositories/remote/service/editProfile';
import i18n from '../../translations';

const Route1 = () => (
  <View style={{ flex: 1 }}>
    <EditUserInformation />
  </View>
);

const Route2 = () => (
  <View style={{ flex: 1 }}>
    <EditItem />
  </View>
);

const Route3 = () => (
  <View style={{ flex: 1 }}>
    <EditActivityField />
  </View>
);

const Route4 = () => (
  <View style={{ flex: 1 }}>
    <EditCertificateUpload />
  </View>
);

export default function EditProfile({ navigation }) {
  const dispatch = useDispatch();

  const user = useSelector((state) => state.editProfileReducer.user);
  const isLoading = useSelector((state) => state.editProfileReducer.isLoading);
  const addresses = useSelector((state) => state.editProfileReducer.addresses);
  const images = useSelector((state) => state.editProfileReducer.images);
  const dataStepOne = useSelector((state) => state.editProfileReducer.dataStepOne);
  const dataSteptwo = useSelector((state) => state.editProfileReducer.dataSteptwo);
  const isDisabled = useSelector((state) => state.editProfileReducer.isDisabled);
  const attachmentVehicle = useSelector((state) => state.editProfileReducer.attachmentVehicle);

  let onSubmittingIndividual = false;
  let onSubmittingCorporation = false;
  const [
    messageErrorInputLicensePlates,
    setmessageErrorInputLicensePlates,
  ] = React.useState(false);

  const [
    activeTabOneError,
    setcAtiveTabOneError,
  ] = React.useState(false);

  const [
    activeTabTwoError,
    setcAtiveTabTwoError,
  ] = React.useState(false);

  const [
    activeTabThreeError,
    setcAtiveTabThreeError,
  ] = React.useState(false);

  const [index, setIndex] = useState(0);

  useEffect(() => {
    let count = 0;
    if (!isEmpty(images)) {
    Object.entries(images.bodyNumber).map(value => {
      if (value[1] === '') {
        count += 1;
      }
    });
    if (count !== 0) {
      setmessageErrorInputLicensePlates(true);
    } else {
      setmessageErrorInputLicensePlates(false);
    }
  }
  }, [images, messageErrorInputLicensePlates]);

  useEffect(() => {
    dispatch(getAuthUser());
  }, []);

  useEffect(
    () => () => {
      dispatch(resetStateEditProfile());
    },
    [],
  );

  let imageIndividual = {};
  let imageCorporation = {};
  Object.entries(images).map(key => {
    if (user?.info?.user_type === 1) {
      if (
        key[0] === ATTACHMENT.SEAL_CERTIFICATE ||
        key[0] === ATTACHMENT.REGISTRY ||
        key[0] === ATTACHMENT.VEHICLE ||
        key[0] === ATTACHMENT.BUSINESS ||
        key[0] === ATTACHMENT.FOOD_HYGIENE ||
        key[0] === ATTACHMENT.INSURANCE ||
        key[0] === ATTACHMENT.FACE_PHOTO ||
        key[0] === ATTACHMENT.OTHER_PHOTO ||
        key[0] === ATTACHMENT.CAR_PHOTO ||
        key[0] === ATTACHMENT.VEHICLE_EXTRA
      ) {
       key[1].map((val) => {
          imageCorporation = {
            ...imageCorporation,
            [val.id]: key[0],
          };
        })
      }
    } else if (user?.info?.user_type === 0) {
      if (
        key[0] === ATTACHMENT.ID ||
        key[0] === ATTACHMENT.ID_FRONT ||
        key[0] === ATTACHMENT.ID_BACK ||
        key[0] === ATTACHMENT.VEHICLE ||
        key[0] === ATTACHMENT.BUSINESS ||
        key[0] === ATTACHMENT.FOOD_HYGIENE ||
        key[0] === ATTACHMENT.INSURANCE ||
        key[0] === ATTACHMENT.FACE_PHOTO ||
        key[0] === ATTACHMENT.OTHER_PHOTO ||
        key[0] === ATTACHMENT.CAR_PHOTO ||
        key[0] === ATTACHMENT.VEHICLE_EXTRA
      ) {
        (key[1]).map((val) => {
          imageIndividual = {
            ...imageIndividual,
            [val.id]: key[0],
          };
        })
      }
    }
  });

  const dataAddress = {};

  // eslint-disable-next-line array-callback-return
  Object.entries(addresses).map(value => {
    dataAddress[value[0]] = {
      ...addresses[value[0]],
      images: Object.keys(addresses[value[0]].images),
    };
  });
  const [routes] = useState([
    { key: 'Route1', title: '基本情報' },
    { key: 'Route2', title: '販売品' },
    { key: 'Route3', title: '活動場' },
    { key: 'Route4', title: '証明書' },
  ]);
  let objectMessageError = {};
  const invalidIndividual = () => {
    let isError = false;
    let objectImageError = {};
    let objectLicenseError = {};
    const imageError = validator.isInvalidImageEdit(images, user.info.user_type, attachmentVehicle);
    if (
      Object.keys(imageError).length !== 0
      || messageErrorInputLicensePlates
    ) {
      objectImageError = {
        ...objectImageError,
        images: { ...imageError },
      }
      routes[3].title = '証明書*';
      setcAtiveTabThreeError(true);
      setIndex(3);
      isError = true;
      Object.entries(images.bodyNumber).map(value => {
        if (value[1] === '') {
          objectMessageError = {
            ...objectMessageError,
            [value[0]]:
                      '車体のナンバー(ナンバープレート番号)を入力してください。',
          };
          objectLicenseError = {
            ...objectLicenseError,
            licensePlates: { ...objectMessageError },
          }
          routes[3].title = '証明書*';
          setcAtiveTabThreeError(true);
          setIndex(3);
          isError = true;
        } else {
          objectMessageError = { ...objectMessageError, [value[0]]: '' };
          objectLicenseError = {
            ...objectLicenseError,
            licensePlates: { ...objectMessageError },
          }
        }
      });
    } else {
      Object.entries(images.bodyNumber).map(value => {
        objectMessageError = { ...objectMessageError, [value[0]]: '' };
        objectLicenseError = {
          ...objectLicenseError,
          licensePlates: { ...objectMessageError },
        }
      });
      routes[3].title = '証明書';
      setcAtiveTabThreeError(false);
    }
    let arrError = {};
    let objectInfoError = {};
    let objectError = {};
    let flag = false;
    Object.keys(addresses).map(key => {
      const errorZipCode = validator.isInvalidZipCode(
        addresses[key].zip_code,
      );
      const errorProvince = validator.isInvalidProvince(
        addresses[key].province,
      );
      const errorDistrict = validator.isInvalidDistrict(
        addresses[key].district,
      );
      const errorImages = validator.isInvalidImagesAddress(
        addresses[key].images,
      );
      if (errorZipCode || errorProvince || errorDistrict || errorImages) {
        flag = true;
        arrError = {
          ...arrError,
          [key]: {
            zip_code: errorZipCode,
            province: errorProvince,
            district: errorDistrict,
            images: errorImages,
          },
        };
        setIndex(2);
        isError = true;
      }
    });
    if (flag) {
      setcAtiveTabTwoError(flag);
      routes[2].title = '活動場*';
    } else {
      setcAtiveTabTwoError(flag);
      routes[2].title = '活動場';
    }
    let errorOtherInput;

    // infor
    const errorPrProduct = validator.isInvalidPrProduct(dataStepOne.PRAboutProducts);

    const errorName = validator.isInvalidName(dataStepOne.name);
    const errorPhoneNumber = validator.isInvalidPhone(dataStepOne.phoneNumber);
    const errorFrigana = validator.isInvalidFrigana(dataStepOne.frigana);
    const errorStreetAddress = validator.isInvalidAddress(
      dataStepOne.streetAddress,
    );
    const errorSelectBusiness = validator.isInvalidMainBusiness(
      dataStepOne.mainBusiness,
    );
    if (dataStepOne.other) {
      errorOtherInput = validator.isInvalidOther(dataStepOne.otherInput);
    }
    if (
      errorName ||
      errorPhoneNumber ||
      errorFrigana ||
      errorStreetAddress ||
      errorSelectBusiness ||
      errorOtherInput ||
      errorPrProduct
    ) {
      objectInfoError = {
        ...objectInfoError,
        name: errorName,
        phoneNumber: errorPhoneNumber,
        frigana: errorFrigana,
        streetAddress: errorStreetAddress,
        currentOccupation: errorSelectBusiness,
        otherInput: errorOtherInput,
        PRAboutProducts: errorPrProduct
      }
      setcAtiveTabOneError(true)
      routes[0].title = '基本情報*';
      setIndex(0)
      isError = true;
    } else {
      setcAtiveTabOneError(false);
      routes[0].title = '基本情報';
    }
    objectError = {
      ...objectError,
      arrError,
      ...objectInfoError,
      ...objectImageError,
      ...objectLicenseError,
    }
    dispatch(registerAccountErrorAction(objectError));
    onSubmittingIndividual = false;
    return isError;
  }

  const invalidCorprate = () => {
    let isError = false;
    let objectImageError = {};
    let objectLicenseError = {};
    const imageError = validator.isInvalidImageEdit(images, user.info.user_type, attachmentVehicle);
    if (
      Object.keys(imageError).length !== 0
      || messageErrorInputLicensePlates
    ) {
      objectImageError = {
        ...objectImageError,
        images: { ...imageError },
      }
      routes[3].title = '証明書*';
      setcAtiveTabThreeError(true);
      setIndex(3)
      isError = true;
      Object.entries(images.bodyNumber).map(value => {
        if (value[1] === '') {
          objectMessageError = {
            ...objectMessageError,
            [value[0]]:
                      '車体のナンバー(ナンバープレート番号)を入力してください。',
          };
          objectLicenseError = {
            ...objectLicenseError,
            licensePlates: { ...objectMessageError },
          }
          routes[3].title = '証明書*';
          setcAtiveTabThreeError(true);
          setIndex(3)
          isError = true;
        } else {
          objectMessageError = { ...objectMessageError, [value[0]]: '' };
          objectLicenseError = {
            ...objectLicenseError,
            licensePlates: { ...objectMessageError },
          }
        }
      });
    } else {
      Object.entries(images.bodyNumber).map(value => {
        objectMessageError = { ...objectMessageError, [value[0]]: '' };
        objectLicenseError = {
          ...objectLicenseError,
          licensePlates: { ...objectMessageError },
        }
      });
      routes[3].title = '証明書';
      setcAtiveTabThreeError(false);
    }
    let arrError = {};
    let objectInfoError = {};
    let objectError = {};
    let flag = false;
    Object.keys(addresses).map(key => {
      const errorZipCode = validator.isInvalidZipCode(
        addresses[key].zip_code,
      );
      const errorProvince = validator.isInvalidProvince(
        addresses[key].province,
      );
      const errorDistrict = validator.isInvalidDistrict(
        addresses[key].district,
      );
      const errorImages = validator.isInvalidImagesAddress(
        addresses[key].images,
      );
      if (errorZipCode || errorProvince || errorDistrict || errorImages) {
        flag = true;
        arrError = {
          ...arrError,
          [key]: {
            zip_code: errorZipCode,
            province: errorProvince,
            district: errorDistrict,
            images: errorImages,
          },
        };
        setIndex(2)
        isError = true;
      }
    });
    if (flag) {
      setcAtiveTabTwoError(flag);
      routes[2].title = '活動場*';
    } else {
      setcAtiveTabTwoError(flag);
      routes[2].title = '活動場';
    }

    let errorOtherInput;

    if (dataStepOne.other) {
      errorOtherInput = validator.isInvalidOther(dataStepOne.otherInput);
    }
    const errorCompanyName = validator.isInvalidCompanyNameName(dataStepOne.companyName);
    const errorRepresentativeName = validator.isInvalidRepresentativeName(
      dataStepOne.representativeName,
    );
    const errorRepresentativeNameFrigana = validator.isInvalidRepresentativeNameFrigana(
      dataStepOne.representativeNameFrigana,
    );
    const errorRepresentativePhone = validator.isInvalidRepresentativePhone(
      dataStepOne.representativePhone,
    );
    const errorPersonChargeName = validator.isInvalidCurator(
      dataStepOne.personChargeName,
    );
    const errorPersonChargeFrigana = validator.isInvalidCuratorFurigana(
      dataStepOne.personChargeFrigana,
    );
    const errorPersonChargePhone = validator.isInvalidSmartPhone(
      dataStepOne.personChargePhone,
    );
    const errorstreetBusiness = validator.isInvalidMainBusiness(
      dataStepOne.currentOccupation,
    );
    const errorStreetAddress = validator.isInvalidAddress(
      dataStepOne.streetAddress,
    );
    const isInvalidPrProduct = validator.isInvalidPrProduct(
      dataStepOne.PRAboutProducts,
    );
    if (
      errorCompanyName ||
      errorRepresentativeName ||
      errorRepresentativeNameFrigana ||
      errorPersonChargeName ||
      errorPersonChargeFrigana ||
      errorPersonChargePhone ||
      errorstreetBusiness ||
      errorRepresentativePhone ||
      errorOtherInput ||
      errorStreetAddress ||
      isInvalidPrProduct
    ) {
      objectInfoError = {
        ...objectInfoError,
        companyName: errorCompanyName,
        representativeName: errorRepresentativeName,
        representativeNameFrigana: errorRepresentativeNameFrigana,
        personChargeFrigana: errorPersonChargeFrigana,
        personChargePhone: errorPersonChargePhone,
        representativePhone: errorRepresentativePhone,
        personChargeName: errorPersonChargeName,

        mainBusiness: errorstreetBusiness,
        otherInput: errorOtherInput,
        PRAboutProducts: isInvalidPrProduct,
        streetAddress: errorStreetAddress,
      }
      setcAtiveTabOneError(true)
      routes[0].title = '基本情報*';
      setIndex(0)
      isError = true;
    } else {
      setcAtiveTabOneError(false);
      routes[0].title = '基本情報';
    }
    objectError = {
      ...objectError,
      arrError,
      ...objectInfoError,
      ...objectImageError,
      ...objectLicenseError,
    }
    dispatch(registerAccountErrorAction(objectError));
    onSubmittingCorporation = false;
    return isError;
  }

  const onSubmit = async () => {
    //
    let dataLicensePlates = {};
    attachmentVehicle.forEach(item => {
      if (item.image) {
        dataLicensePlates[item.image.id] = {
          "license_plate": item.license_plate ? item.license_plate : null,
          "id_image_extra": item.image_extra?.id ? item.image_extra.id.toString() : null,
          "license_plate_extra": item.license_plate_extra ? item.license_plate_extra : null
        }
      }
    })

    if (user?.info?.user_type === 1) {
      Keyboard.dismiss();
      if (onSubmittingCorporation) {
        return;
      }
      onSubmittingCorporation = true;
      if (!invalidCorprate()) {
        setcAtiveTabThreeError(false);
        setcAtiveTabTwoError(false);
        setcAtiveTabOneError(false);
        const dataCorporation = {
          info: {
            type_know: [dataStepOne.sns,
              dataStepOne.signboard,
              dataStepOne.acquaintances,
              dataStepOne.relationship,
              dataStepOne.other],
            open_store_times: dataStepOne.numberJoin,
            company_name: dataStepOne.companyName,
            representative_name: dataStepOne.representativeName,
            representative_name_furigana: dataStepOne.representativeNameFrigana,
            curator: dataStepOne.personChargeName,
            store_description: dataStepOne.storeDescription,
            occupation: dataStepOne.currentOccupation,
            pro_product: dataStepOne.PRAboutProducts,
            type_know_other: dataStepOne.other ? dataStepOne.otherInput : '',
            // type_car: [...images.vehicle],
            license_plates: dataLicensePlates,
            address: dataStepOne.streetAddress,
            representative_phone_number: dataStepOne.representativePhone,
            curator_furigana: dataStepOne.personChargeFrigana,
            landline_number: dataStepOne.personChargePhone,
            registration_information: [
              dataSteptwo.restaurantBusiness,
              dataSteptwo.meatBusiness,
              dataSteptwo.confectioneryManufacturing,
              dataSteptwo.dairyBusiness,
              dataSteptwo.coffeeBusiness,
              dataSteptwo.seafoodBusiness,
              dataSteptwo.foodstuffsIndustry,
            ],
            product_name: dataSteptwo.mainProductNames,
            price_from: dataSteptwo.priceFrom,
            price_to: dataSteptwo.priceTo,
            price_type: dataSteptwo.priceType,
          },
          address: dataAddress,
          images: imageCorporation,
        };
        Alert.alert(null, 'ユーザ情報を変更しますが、よろしいでしょうか？', [
          {
            text: 'キャンセル',
            onPress: () => {
            },
            style: 'cancel',
          },
          {
            text: '確定',
            onPress: async () => {
              editUser(dataCorporation, user.id)
            },
          },
        ]);
      }
    } else {
      Keyboard.dismiss();
      if (onSubmittingIndividual) {
        return;
      }
      onSubmittingIndividual = true;
    if (!invalidIndividual()) {
      setcAtiveTabThreeError(false);
      setcAtiveTabTwoError(false);
      setcAtiveTabOneError(false);
      const dataIndividual = {
        name: dataStepOne.name,
        phone: dataStepOne.phoneNumber,
        address: dataAddress,
        images: imageIndividual,
        info: {
          address: dataStepOne.streetAddress,
          type_know: [dataStepOne.sns,
            dataStepOne.signboard,
            dataStepOne.acquaintances,
            dataStepOne.relationship,
            dataStepOne.other],
          occupation: dataStepOne.mainBusiness,
          open_store_times: dataStepOne.numberJoin,
          store_description: dataStepOne.storeDescription,
          gender: dataStepOne.gender,
          furigana: dataStepOne.frigana,
          birthday: dataStepOne.birthday ? moment(dataStepOne.birthday).format('YYYY-MM-DD') : null,
          pro_product: dataStepOne.PRAboutProducts,
          type_know_other: dataStepOne.other ? dataStepOne.otherInput : '',
          // type_car: [...images.vehicle],
          license_plates: dataLicensePlates,
          registration_information: [
            dataSteptwo.restaurantBusiness,
            dataSteptwo.meatBusiness,
            dataSteptwo.confectioneryManufacturing,
            dataSteptwo.dairyBusiness,
            dataSteptwo.coffeeBusiness,
            dataSteptwo.seafoodBusiness,
            dataSteptwo.foodstuffsIndustry,
          ],
          product_name: dataSteptwo.mainProductNames,
          price_from: dataSteptwo.priceFrom,
          price_to: dataSteptwo.priceTo,
          price_type: dataSteptwo.priceType,
        },
      };
      Alert.alert(null, 'ユーザ情報を変更しますが、よろしいでしょうか？', [
        {
          text: 'キャンセル',
          onPress: () => {
          },
          style: 'cancel',
        },
        {
          text: '確定',
          onPress: async () => {
            editUser(dataIndividual, user.id)
          },
        },
      ]);
    }
  }
}

  const editUser = async (data, id) => {
    const response = await editProfile(id, data);
    if (response.status === 200) {
      Alert.alert('', 'プロフィールが変更できました', [
        { text: "OK", onPress: () => navigation.navigate('Setting')}
      ]);
    } else {
      Alert.alert('プロフィールが変更できません');
    }
  }

  const renderScene = SceneMap({
    Route1,
    Route2,
    Route3,
    Route4,
  });

  const renderTabBar = () => (
    <>
      <TabBar
        routes={routes}
        setIndex={setIndex}
        currentIndex={index}
        activeTabOneError={activeTabOneError}
        activeTabTwoError={activeTabTwoError}
        activeTabThreeError={activeTabThreeError}
      />
    </>
  );

  return (
    <>
      <LoadingComponent loading={isLoading} />
      <View style={{ flex: 1, backgroundColor: colors.lightYellow }}>
        <TabView
          renderTabBar={renderTabBar}
          navigationState={{ index, routes }}
          renderScene={renderScene}
          onIndexChange={setIndex}
        />
      </View>
      <>
        <View style={styles.wrapperButton}>
          <View style={styles.alignItems_center}>
            <ButtonComponent
              fontSize="18"
              height="60"
              paddingLeft="120"
              paddingRight="120"
              borderRadius="30"
              backgroundColor={!isDisabled ? colors.colorDisabled : colors.yellowColor}
              title={i18n.t('setting.save')}
              onPress={() => onSubmit()}
              disabled={!isDisabled}
            />
          </View>
        </View>
      </>
    </>
  );
}
