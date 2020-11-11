import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import DatePicker from 'react-native-datepicker';
import { colors } from '../index';

export const DatepickerComponent = React.forwardRef((props, ref) => (
  <View style={[styles.containerStyle, props.containerStyle]}>
    <Text style={[styles.labelStyle, props.labelStyle]}>
      {props.labelInput}
      {props.isRequired && <Text style={{color: colors.red, fontWeight: '200'}}> ※</Text>}
    </Text>
    <DatePicker
      {...props}
      style={[styles.datepickerStyle, props.datepickerStyle]}
      placeholder="yyyy/mm/dd"
      mode="date"
      format="YYYY/MM/DD"
      minDate="1900-01-01"
      confirmBtnText="確認"
      cancelBtnText="キャンセル"
      customStyles={{
        dateInput: {
          borderWidth: 0,
          alignItems: 'flex-start',
        },
        dateText: {
          fontSize: 16,
          colors: 'red',
        },
      }}
      onDateChange={async (date) => {
          props.onSelect(new Date(date));
        }}
      showIcon
      locale="ja"
    />
  </View>
  ));

const styles = StyleSheet.create({
  containerStyle: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  labelStyle: {
    flex: 35,
    fontSize: 14,
    color: colors.black,
    fontWeight: 'bold',
  },
  datepickerStyle: {
    flex: 63,
    backgroundColor: colors.white,
    paddingLeft: 10,
    borderRadius: 5,
    borderWidth: 0.3,
    borderColor: colors.borderColor,
  },
});
