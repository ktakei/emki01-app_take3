/* eslint-disable no-nested-ternary, prefer-promise-reject-errors, array-callback-return */
import React, { useEffect, useState } from 'react';
import {
  Text,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview';
import CheckBox from 'react-native-check-box';
import RadioForm from 'react-native-simple-radio-button';
import styles, {InputTextElement} from '../../../styles/non-auth/registerItem';
import { TextWrapper, VerticalContainer } from '../../../styles/styledComponent';
import i18n from '../../../translations';
import colors from '../../../styles/colors';
import InputText from '../../../components/TextInput';
import common from '../../../constants/common';

function EditItem ({ route, navigation }) {
  // step 3
  const dispatch = useDispatch();
  const user = useSelector((state) => state.editProfileReducer.user);

  const [individual] = useState(user?.info?.user_type);

  const [restaurantBusiness, setRestaurantBusiness] = useState(user?.info?.registration_information[0]);
  const [meatBusiness, setMeatBusiness] = useState(user?.info?.registration_information[1]);
  const [confectioneryManufacturing, setConfectioneryManufacturing] = useState(user?.info?.registration_information[2]);
  const [dairyBusiness, setDairyBusiness] = useState(user?.info?.registration_information[3]);
  const [coffeeBusiness, setCoffeeBusiness] = useState(user?.info?.registration_information[4]);
  const [seafoodBusiness, setSeafoodBusiness] = useState(user?.info?.registration_information[5]);
  const [foodstuffsIndustry, setFoodstuffsIndustry] = useState(user?.info?.registration_information[6]);

  const [selectIdentity, setSelectIdentity] = useState(user?.info?.price_type);

  const [productName, setProductName] = useState(user?.info?.product_name);
  const [priceFrom, setPriceFrom] = useState(user?.info?.price_from);
  const [priceTo, setPriceTo] = useState(user?.info?.price_to);
  const [validationErrors, setValidationErrors] = useState('');

  return (
    <>
      <KeyboardAwareScrollView
        style={styles.container}
        scrollEnabled
        enableOnAndroid
        enableAutomaticScroll
        showsVerticalScrollIndicator={false}
      >
        <VerticalContainer style={styles.paddingHorizontal_15}>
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
                    isChecked={user?.info?.registration_information[0]}
                    checkedCheckBoxColor={colors.yellowColor}
                  />
                  <TextWrapper fontSize="14" marginTop="5">{i18n.t('registerItem.restaurantBusiness')}</TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_2}
                    checkBoxColor={colors.blurYellow}
                    onClick={() => setMeatBusiness(!meatBusiness)}
                    isChecked={user?.info?.registration_information[1]}
                    checkedCheckBoxColor={colors.yellowColor}
                  />
                  <TextWrapper fontSize="14" marginTop="5">{i18n.t('registerItem.meatBusiness')}</TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_2}
                    checkBoxColor={colors.blurYellow}
                    onClick={() => setConfectioneryManufacturing(!confectioneryManufacturing)}
                    isChecked={user?.info?.registration_information[2]}
                    checkedCheckBoxColor={colors.yellowColor}
                  />
                  <TextWrapper fontSize="14" marginTop="5">{i18n.t('registerItem.confectioneryManufacturingIndustry')}</TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_2}
                    checkBoxColor={colors.blurYellow}
                    onClick={() => setDairyBusiness(!dairyBusiness)}
                    isChecked={user?.info?.registration_information[3]}
                    checkedCheckBoxColor={colors.yellowColor}
                  />
                  <TextWrapper fontSize="14" marginTop="5">{i18n.t('registerItem.dairyBusiness')}</TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_2}
                    checkBoxColor={colors.blurYellow}
                    onClick={() => setCoffeeBusiness(!coffeeBusiness)}
                    isChecked={user?.info?.registration_information[4]}
                    checkedCheckBoxColor={colors.yellowColor}
                  />
                  <TextWrapper fontSize="14" marginTop="5">{i18n.t('registerItem.coffeeBusiness')}</TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_2}
                    checkBoxColor={colors.blurYellow}
                    onClick={() => setSeafoodBusiness(!seafoodBusiness)}
                    isChecked={user?.info?.registration_information[5]}
                    checkedCheckBoxColor={colors.yellowColor}
                  />
                  <TextWrapper fontSize="14" marginTop="5">{i18n.t('registerItem.seafoodBusiness')}</TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_2}
                    checkBoxColor={colors.blurYellow}
                    onClick={() => setFoodstuffsIndustry(!foodstuffsIndustry)}
                    isChecked={user?.info?.registration_information[6]}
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
                value={user?.info?.product_name}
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
                      value={user?.info?.price_from}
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
                      value={user?.info?.price_to}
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
                    radio_props={common.tax}
                    // initial={parseInt(user?.info?.gender)}
                    initial={parseInt(user?.info?.price_type)}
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
    </>
  );
}

export default EditItem;
