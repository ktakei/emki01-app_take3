import React, { useState } from 'react';
import { View, StatusBar, Keyboard, Text } from 'react-native';
import CheckBox from 'react-native-check-box';
import RadioForm from 'react-native-simple-radio-button';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview';
import { useDispatch, useSelector } from 'react-redux';
import { VerticalContainer, TextWrapper } from '../../styles/styledComponent';
import colors from '../../styles/colors';
import styles, {InputTextElement} from '../../styles/non-auth/registerItem';
import ButtonComponent from '../../components/ButtonComponent';
import StepIndicatorComponent from '../../styles/component/StepIndicatorComponent';
import i18n from '../../translations';
import { registerUserLoadingAction, updateUserData } from '../../store/actions/createUserActions';
import Validator from '../../utils/validation';
import InputText from '../../components/TextInput';
import delay from '../../utils/delay';
import LoadingComponent from '../../components/LoadingComponent';

function RegisterItem({ route, navigation }){
  const dispatch = useDispatch();
  const isLoading = useSelector((state) => state.createUser.isLoading);
  const userData = useSelector((state) => state.createUser.userData);

  const [restaurantBusiness, setRestaurantBusiness] = useState(false);
  const [meatBusiness, setMeatBusiness] = useState(false);
  const [confectioneryManufacturing, setConfectioneryManufacturing] = useState(false);
  const [dairyBusiness, setDairyBusiness] = useState(false);
  const [coffeeBusiness, setCoffeeBusiness] = useState(false);
  const [seafoodBusiness, setSeafoodBusiness] = useState(false);
  const [foodstuffsIndustry, setFoodstuffsIndustry] = useState(false);

  const [selectIdentity, setSelectIdentity] = useState(0);
  const [individual] = useState(route.params.selectIndividual);
  const [productName, setProductName] = useState('');
  const [priceFrom, setPriceFrom] = useState('');
  const [priceTo, setPriceTo] = useState('');
  const [validationErrors, setValidationErrors] = useState('');

  let onSubmitting = false;

  const isInvalid = () => {
    let isError = false;
    const validationInputErrors = {};
    const errorProductName = Validator.isInvalidPrProductName(productName);

    if (productName.length > 255) {
      if (errorProductName) {
        validationInputErrors.productName = errorProductName;
        isError = true;
      }
    }
    setValidationErrors(validationInputErrors);
    onSubmitting = false;

    return isError;
  };

  const onSubmit = async () => {
    await dispatch(registerUserLoadingAction(true));
    delay(1000).then( async () => {
      Keyboard.dismiss();
      if (onSubmitting) {
        return;
      }
      onSubmitting = true;
      if (!isInvalid()) {
        userData.info.registration_information = [
          restaurantBusiness,
          confectioneryManufacturing,
          coffeeBusiness,
          foodstuffsIndustry,
          meatBusiness,
          dairyBusiness,
          seafoodBusiness,
        ];
        userData.info.product_name = productName;
        userData.info.price_from = priceFrom;
        userData.info.price_to = priceTo;
        userData.info.price_type = selectIdentity;
        dispatch(updateUserData(userData));
        navigation.navigate('RegisterActivityField', {
          individual,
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
        <VerticalContainer style={styles.paddingHorizontal_15}>
          <View style={styles.headerContainer}>
            <View style={styles.wrapperSteps}>
              <StepIndicatorComponent
                currentPosition={2}
              />
            </View>
            <TextWrapper marginTop="0" fontSize={18} fontWeight="bold">
              {i18n.t('registerItem.saleItemRegistration')}
            </TextWrapper>
          </View>
          <View style={styles.wrapperItemContainer}>
            <View style={styles.wrapperMessage}>
              <View style={styles.col_1_align_center}>
                <Text style={styles.fontSize_25}>|</Text>
                <TextWrapper textAlign='left' marginTop="5" fontSize="16" fontWeight="bold" marginLeft="10">
                  {i18n.t('registerItem.saleItemInformationRegistration')}
                </TextWrapper>
              </View>
              <TextWrapper textAlign='left' marginTop="15" fontSize="16" fontWeight="bold">
                {i18n.t('registerItem.pleaseCheckIndustryList')}
              </TextWrapper>
              <View style={styles.wrapperCheckBox}>
                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_2}
                    checkBoxColor={colors.blurYellow}
                    onClick={() => setRestaurantBusiness(!restaurantBusiness)}
                    isChecked={restaurantBusiness}
                    checkedCheckBoxColor={colors.yellowColor}
                  />
                  <TextWrapper fontSize="14" marginTop="5">{i18n.t('registerItem.restaurantBusiness')}</TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_2}
                    checkBoxColor={colors.blurYellow}
                    onClick={() => setMeatBusiness(!meatBusiness)}
                    isChecked={meatBusiness}
                    checkedCheckBoxColor={colors.yellowColor}
                  />
                  <TextWrapper fontSize="14" marginTop="5">{i18n.t('registerItem.meatBusiness')}</TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_2}
                    checkBoxColor={colors.blurYellow}
                    onClick={() => setConfectioneryManufacturing(!confectioneryManufacturing)}
                    isChecked={confectioneryManufacturing}
                    checkedCheckBoxColor={colors.yellowColor}
                  />
                  <TextWrapper fontSize="14" marginTop="5">{i18n.t('registerItem.confectioneryManufacturingIndustry')}</TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_2}
                    checkBoxColor={colors.blurYellow}
                    onClick={() => setDairyBusiness(!dairyBusiness)}
                    isChecked={dairyBusiness}
                    checkedCheckBoxColor={colors.yellowColor}
                  />
                  <TextWrapper fontSize="14" marginTop="5">{i18n.t('registerItem.dairyBusiness')}</TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_2}
                    checkBoxColor={colors.blurYellow}
                    onClick={() => setCoffeeBusiness(!coffeeBusiness)}
                    isChecked={coffeeBusiness}
                    checkedCheckBoxColor={colors.yellowColor}
                  />
                  <TextWrapper fontSize="14" marginTop="5">{i18n.t('registerItem.coffeeBusiness')}</TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_2}
                    checkBoxColor={colors.blurYellow}
                    onClick={() => setSeafoodBusiness(!seafoodBusiness)}
                    isChecked={seafoodBusiness}
                    checkedCheckBoxColor={colors.yellowColor}
                  />
                  <TextWrapper fontSize="14" marginTop="5">{i18n.t('registerItem.seafoodBusiness')}</TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_2}
                    checkBoxColor={colors.blurYellow}
                    onClick={() => setFoodstuffsIndustry(!foodstuffsIndustry)}
                    isChecked={foodstuffsIndustry}
                    checkedCheckBoxColor={colors.yellowColor}
                  />
                  <TextWrapper fontSize="14" marginTop="5">{i18n.t('registerItem.foodstuffsIndustry')}</TextWrapper>
                </View>
              </View>
              <TextWrapper textAlign='left' fontSize="16" fontWeight="bold">{i18n.t('registerItem.mainItemsForSale')}</TextWrapper>
              <InputText
                style={styles.stylesInput}
                placeholder={i18n.t('registerItem.pleaseEnterHere')}
                placeholderTextColor={colors.placeholderColor}
                value={productName}
                onChangeText={setProductName}
                error={validationErrors.productName}
                removeText={() => setProductName('')}
              />

              <TextWrapper textAlign='left' marginTop="10" fontSize="16" fontWeight="bold">{i18n.t('registerItem.price')}</TextWrapper>
              <View style={styles.wrapperLabelFooter}>
                <View style={styles.wrapperInputPrice}>
                  <View style={styles.inputPrice}>
                    <TextWrapper marginTop="10" fontWeight="bold">¥</TextWrapper>
                    <InputTextElement
                      fontSize="14"
                      color={colors.textInputColor}
                      marginLeft="15"
                      width="50"
                      value={priceFrom}
                      onChangeText={setPriceFrom}
                      keyboardType="phone-pad"
                    />
                  </View>
                  <TextWrapper marginTop="10" fontWeight="bold">〜</TextWrapper>
                  <View style={styles.inputPrice}>
                    <TextWrapper marginTop="10" fontWeight="bold">¥</TextWrapper>
                    <InputTextElement
                      fontSize="14"
                      color={colors.textInputColor}
                      marginLeft="15"
                      width="50"
                      value={priceTo}
                      onChangeText={setPriceTo}
                      keyboardType="phone-pad"
                    />
                  </View>
                </View>

                <View style={styles.wrapperRadio}>
                  <RadioForm
                    buttonSize={10}
                    selectedButtonColor={colors.yellowColor}
                    selectedLabelColor={colors.yellowColor}
                    labelStyle={{ fontSize: 12, marginLeft: -8, marginRight: 10 }}
                    buttonColor={colors.labelColorGrey}
                    labelColor={colors.labelColorGrey}
                    radio_props={[
                        {
                          label: i18n.t('registerItem.taxIncluded'),
                          value: 0
                        },
                        {
                          label: i18n.t('registerItem.taxation'),
                          value: 1
                        }
                      ]}
                    initial={0}
                    formHorizontal
                    labelHorizontal
                    onPress={(item) => setSelectIdentity(item)}
                  />
                </View>
              </View>
            </View>
          </View>
        </VerticalContainer>
        <View style={styles.alignItems_center}>
          <ButtonComponent
            fontSize="18"
            paddingLeft="140"
            paddingRight="140"
            height="60"
            borderRadius="30"
            backgroundColor={isLoading ? colors.colorDisabled : colors.yellowColor}
            title={i18n.t('registerItem.next')}
            onPress={() => onSubmit()}
            disabled={isLoading}
          />
        </View>
      </KeyboardAwareScrollView>
    </>
  );
}

export default RegisterItem;
