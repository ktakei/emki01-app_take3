import React from 'react';
import { View, Platform, StyleSheet, TextInput, Text, TouchableOpacity } from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';

import { fonts, colors } from '../styles';

const RNSTextInput = ({
  type,
  dark,
  style,
  editable,
  disabled,
  error,
  placeholderTextColor,
  removeText,
  multiline=true,
  ...restProps
}) => {
  const finalStyle = [
    styles.default,
    error ? styles.borderRed : styles.borderDisabled,
    editable === false ? styles.backgroundDisabled : styles.backgroundWhite,
    type === 'bordered' && styles.bordered,
    dark && styles.dark,
    style && style,
    removeText && removeText,
  ];

  return (
    <View style={{ alignSelf: 'stretch', flexDirection: 'column' }}>
      <TextInput
        placeholderTextColor={placeholderTextColor || colors.white}
        // underlineColorAndroid="white"
        editable={editable || disabled}
        {...restProps}
        style={[finalStyle, { paddingRight: restProps.value !== '' ? 35 : 10 }]}
        multiline={multiline}
        numberOfLines={1}
      />
      {removeText && restProps.value !== '' && (
        <TouchableOpacity
          style={styles.buttonRemove}
          onPress={removeText}
          hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
        >
          <AntDesign
            name="closecircle"
            color={colors.blurYellow}
            size={20}
          />
        </TouchableOpacity>
      )}
      {Platform.OS === 'ios' && (
        <View style={{ height: 0.5, backgroundColor: 'white' }} />
      )}
      {error ? (
        <Text style={styles.errorInput}>
          {error}
        </Text>
      ) : null}
    </View>
  );
};

const HEIGHT = 50;

const styles = StyleSheet.create({
  default: {
    height: HEIGHT,
    paddingTop: 10,
    color: colors.black,
    borderRadius: 8,
    marginTop: 10,
    paddingLeft: 10,
    paddingRight: 10,
    paddingBottom: 10,
    fontSize: 14,
    fontFamily: fonts.primaryRegular,
    ...Platform.select({
      android: {
        paddingLeft: 10,
        paddingRight: 10,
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
    fontSize: 10,
    marginTop: 6,
    textAlign: 'right',
    marginRight: 5,
  },
  buttonRemove: {
    position: 'absolute',
    right: 10,
    top: 20,
  },
});

export default RNSTextInput;
