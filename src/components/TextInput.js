import React from 'react';
import { View, Platform, StyleSheet, TextInput, Text } from 'react-native';

import { fonts, colors } from '../styles';
import { TextWrapper } from '../styles/styledComponent';
import i18n from '../translations';

const RNSTextInput = ({
  type,
  dark,
  style,
  editable,
  error,
  hasError,
  messageError,
  placeholderTextColor,
  ...restProps
}) => {
  const finalStyle = [
    styles.default,
    error ? styles.borderRed : styles.borderDisabled,
    editable === false ? styles.backgroundDisabled : styles.backgroundWhite,
    type === 'bordered' && styles.bordered,
    dark && styles.dark,
    style && style,
  ];

  return (
    <View style={{ alignSelf: 'stretch', flexDirection: 'column' }}>
      <TextInput
        placeholderTextColor={placeholderTextColor || colors.white}
        underlineColorAndroid="white"
        editable={editable}
        {...restProps}
        style={finalStyle}
      />
      {Platform.OS === 'ios' && (
        <View style={{ height: 0.5, backgroundColor: 'white' }} />
      )}
      {error ? (
        <TextWrapper
          marginTop="10"
          color={colors.red}
          textAlign="left"
        >※{ error}
        </TextWrapper>
      ) : null}
      {hasError ? (
        <TextWrapper
          marginTop="10"
          color={colors.red}
          textAlign="left"
        >{i18n.t('resetPasswords.userNotFound')}
        </TextWrapper>
      ) : null}
      {messageError ? (
        <Text style={styles.errorInput}>
          {messageError}
        </Text>
      ) : null}
    </View>
  );
};

const HEIGHT = 28;

const styles = StyleSheet.create({
  default: {
    height: HEIGHT,
    padding: 0,
    color: colors.black,
    borderRadius: 4,
    marginTop: 10,
    paddingLeft: 6,
    fontSize: 13,
    // width: '100%',
    // position: 'relative',
    fontFamily: fonts.primaryRegular,
    ...Platform.select({
      android: {
        paddingLeft: 5,
        opacity: 0.9,
      },
    }),
  },
  bordered: {
    borderWidth: 0.5,
    borderColor: colors.lightGray,
    borderRadius: 20,
    paddingHorizontal: 20,
  },
  dark: {
    color: colors.gray,
  },
  borderRed: {
    borderWidth: 1,
    borderColor: colors.red,
  },
  borderDisabled: {
    borderWidth: 1,
    borderColor: colors.colorDisabled,
  },
  backgroundWhite: {
    backgroundColor: colors.white,
  },
  backgroundDisabled: {
    backgroundColor: colors.colorDisabled,
  },
  primary: {
    borderRadius: HEIGHT / 2,
    backgroundColor: 'transparent',
  },
  errorInput: {
    color: colors.red,
    fontSize: 12,
    marginTop: 6,
  },
});

export default RNSTextInput;
