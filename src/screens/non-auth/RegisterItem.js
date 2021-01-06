import React, { useState } from 'react';
import { View, StatusBar, Keyboard } from 'react-native';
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
        <StatusBar barStyle="dark-content" />
        <VerticalContainer backgroundColor={colors.yellow} style={styles.paddingHorizontal_15}>
          <View style={styles.headerContainer}>
            <View style={styles.wrapperSteps}>
              <StepIndicatorComponent
                currentPosition={2}
              />
            </View>
            <TextWrapper marginTop="0" fontSize={25} fontWeight="bold">{i18n.t('registerItem.saleItemRegistration')}</TextWrapper>
          </View>
          <View style={styles.wrapperItemContainer}>
            <View style={styles.wrapperMessage}>
              <TextWrapper textAlign='left' marginTop="0" fontSize="20" fontWeight="bold">
                {i18n.t('registerItem.saleItemInformationRegistration')}
              </TextWrapper>
              <TextWrapper textAlign='left' marginTop="15" fontSize="16" fontWeight="bold">
                {i18n.t('registerItem.pleaseCheckIndustryList')}
              </TextWrapper>
              <View style={styles.wrapperCheckBox}>
                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_2}
                    checkBoxColor={colors.lightBlue}
                    onClick={() => setRestaurantBusiness(!restaurantBusiness)}
                    isChecked={restaurantBusiness}
                  />
                  <TextWrapper fontSize="16" marginTop="3">{i18n.t('registerItem.restaurantBusiness')}</TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_2}
                    checkBoxColor={colors.lightBlue}
                    onClick={() => setMeatBusiness(!meatBusiness)}
                    isChecked={meatBusiness}
                  />
                  <TextWrapper fontSize="16" marginTop="3">{i18n.t('registerItem.meatBusiness')}</TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_2}
                    checkBoxColor={colors.lightBlue}
                    onClick={() => setConfectioneryManufacturing(!confectioneryManufacturing)}
                    isChecked={confectioneryManufacturing}
                  />
                  <TextWrapper fontSize="16" marginTop="3">{i18n.t('registerItem.confectioneryManufacturingIndustry')}</TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_2}
                    checkBoxColor={colors.lightBlue}
                    onClick={() => setDairyBusiness(!dairyBusiness)}
                    isChecked={dairyBusiness}
                  />
                  <TextWrapper fontSize="16" marginTop="3">{i18n.t('registerItem.dairyBusiness')}</TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_2}
                    checkBoxColor={colors.lightBlue}
                    onClick={() => setCoffeeBusiness(!coffeeBusiness)}
                    isChecked={coffeeBusiness}
                  />
                  <TextWrapper fontSize="16" marginTop="3">{i18n.t('registerItem.coffeeBusiness')}</TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_2}
                    checkBoxColor={colors.lightBlue}
                    onClick={() => setSeafoodBusiness(!seafoodBusiness)}
                    isChecked={seafoodBusiness}
                  />
                  <TextWrapper fontSize="16" marginTop="3">{i18n.t('registerItem.seafoodBusiness')}</TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_2}
                    checkBoxColor={colors.lightBlue}
                    onClick={() => setFoodstuffsIndustry(!foodstuffsIndustry)}
                    isChecked={foodstuffsIndustry}
                  />
                  <TextWrapper fontSize="16" marginTop="3">{i18n.t('registerItem.foodstuffsIndustry')}</TextWrapper>
                </View>
              </View>
              <TextWrapper textAlign='left' fontSize="16" fontWeight="bold">{i18n.t('registerItem.mainItemsForSale')}</TextWrapper>
              <InputText
                placeholder={i18n.t('registerItem.pleaseEnterHere')}
                placeholderTextColor={colors.colorDisabled}
                value={productName}
                onChangeText={setProductName}
                error={validationErrors.productName}
              />

              <TextWrapper textAlign='left' marginTop="10" fontSize="16" fontWeight="bold">{i18n.t('registerItem.price')}</TextWrapper>
              <View style={styles.wrapperLabelFooter}>
                <View style={styles.wrapperInputPrice}>
                  <View style={styles.inputPrice}>
                    <TextWrapper marginTop="10" fontWeight="bold">¥</TextWrapper>
                    <InputTextElement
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
                    selectedButtonColor={colors.lightBlue}
                    selectedLabelColor={colors.lightBlue}
                    labelStyle={{ fontSize: 12, marginLeft: -8, marginRight: 10 }}
                    buttonColor={colors.colorDisabled}
                    labelColor={colors.colorDisabled}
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
      </KeyboardAwareScrollView>
      <View style={styles.wrapperButton}>
        <View style={styles.alignItems_center}>
          <ButtonComponent
            fontSize="30"
            height="55"
            width="130"
            isArrowRight
            backgroundColor={isLoading ? colors.colorDisabled : colors.lightBlue}
            title={i18n.t('registerItem.next')}
            onPress={() => onSubmit()}
            disabled={isLoading}
          />
        </View>
      </View>
    </>
  );
}

export default RegisterItem;
