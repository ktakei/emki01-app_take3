/* eslint-disable no-nested-ternary, prefer-promise-reject-errors, array-callback-return */
import React from 'react';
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
import { disableButtonEditAction, editDataSteptwoAction } from '../../../store/actions/editProfileActions';

function EditItem () {
  const dispatch = useDispatch();
  const dataSteptwo = useSelector((state) => state.editProfileReducer.dataSteptwo);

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
                    onClick={() => {
                      dispatch(disableButtonEditAction(true));
                      dispatch(editDataSteptwoAction(
                        { restaurantBusiness: !dataSteptwo.restaurantBusiness },
                        'restaurantBusiness',
                      ));
                    }}
                    isChecked={dataSteptwo.restaurantBusiness}
                    checkedCheckBoxColor={colors.yellowColor}
                  />
                  <TextWrapper fontSize="14" marginTop="5">{i18n.t('registerItem.restaurantBusiness')}</TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_2}
                    checkBoxColor={colors.blurYellow}
                    onClick={() => {
                      dispatch(disableButtonEditAction(true));
                      dispatch(editDataSteptwoAction(
                        { meatBusiness: !dataSteptwo.meatBusiness },
                        'meatBusiness',
                      ));
                    }}
                    isChecked={dataSteptwo.meatBusiness}
                    checkedCheckBoxColor={colors.yellowColor}
                  />
                  <TextWrapper fontSize="14" marginTop="5">{i18n.t('registerItem.meatBusiness')}</TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_2}
                    checkBoxColor={colors.blurYellow}
                    onClick={() => {
                      dispatch(disableButtonEditAction(true));
                      dispatch(editDataSteptwoAction(
                        { confectioneryManufacturing: !dataSteptwo.confectioneryManufacturing },
                        'confectioneryManufacturing',
                      ));
                    }}
                    isChecked={dataSteptwo.confectioneryManufacturing}
                    checkedCheckBoxColor={colors.yellowColor}
                  />
                  <TextWrapper fontSize="14" marginTop="5">{i18n.t('registerItem.confectioneryManufacturingIndustry')}</TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_2}
                    checkBoxColor={colors.blurYellow}
                    onClick={() => {
                      dispatch(disableButtonEditAction(true));
                      dispatch(editDataSteptwoAction(
                        { dairyBusiness: !dataSteptwo.dairyBusiness },
                        'dairyBusiness',
                      ));
                    }}
                    isChecked={dataSteptwo.dairyBusiness}
                    checkedCheckBoxColor={colors.yellowColor}
                  />
                  <TextWrapper fontSize="14" marginTop="5">{i18n.t('registerItem.dairyBusiness')}</TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_2}
                    checkBoxColor={colors.blurYellow}
                    onClick={() => {
                      dispatch(disableButtonEditAction(true));
                      dispatch(editDataSteptwoAction(
                        { coffeeBusiness: !dataSteptwo.coffeeBusiness },
                        'coffeeBusiness',
                      ));
                    }}
                    isChecked={dataSteptwo.coffeeBusiness}
                    checkedCheckBoxColor={colors.yellowColor}
                  />
                  <TextWrapper fontSize="14" marginTop="5">{i18n.t('registerItem.coffeeBusiness')}</TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_2}
                    checkBoxColor={colors.blurYellow}
                    onClick={() => {
                      dispatch(disableButtonEditAction(true));
                      dispatch(editDataSteptwoAction(
                        { seafoodBusiness: !dataSteptwo.seafoodBusiness },
                        'seafoodBusiness',
                      ));
                    }}
                    isChecked={dataSteptwo.seafoodBusiness}
                    checkedCheckBoxColor={colors.yellowColor}
                  />
                  <TextWrapper fontSize="14" marginTop="5">{i18n.t('registerItem.seafoodBusiness')}</TextWrapper>
                </View>

                <View style={styles.wrapperItemCheckBox}>
                  <CheckBox
                    style={styles.marginRight_2}
                    checkBoxColor={colors.blurYellow}
                    onClick={() => {
                      dispatch(disableButtonEditAction(true));
                      dispatch(editDataSteptwoAction(
                        { foodstuffsIndustry: !dataSteptwo.foodstuffsIndustry },
                        'foodstuffsIndustry',
                      ));
                    }}
                    isChecked={dataSteptwo.foodstuffsIndustry}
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
                value={dataSteptwo.mainProductNames === null ? '' : dataSteptwo.mainProductNames}
                onChangeText={(text) => {
                  dispatch(disableButtonEditAction(true));
                  dispatch(editDataSteptwoAction(
                    { mainProductNames: text },
                    'mainProductNames',
                  ));
                }}
                removeText={() => {
                  dispatch(disableButtonEditAction(true));
                  dispatch(editDataSteptwoAction(
                    { mainProductNames: '' },
                    'mainProductNames',
                  ));
                }}
                multiline={false}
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
                      value={dataSteptwo.priceFrom}
                      onChangeText={(text) => {
                        dispatch(disableButtonEditAction(true));
                        dispatch(editDataSteptwoAction(
                          { priceFrom: text },
                          'priceFrom',
                        ));
                      }}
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
                      value={dataSteptwo.priceTo}
                      onChangeText={(text) => {
                        dispatch(disableButtonEditAction(true));
                        dispatch(editDataSteptwoAction(
                          { priceTo: text },
                          'priceTo',
                        ));
                      }}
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
                    initial={dataSteptwo.priceType}
                    key={dataSteptwo.priceType}
                    formHorizontal
                    labelHorizontal
                    onPress={(item) => {
                      dispatch(disableButtonEditAction(true));
                      dispatch(editDataSteptwoAction(
                        { priceType: item },
                        'priceType',
                      ));
                    }}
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
