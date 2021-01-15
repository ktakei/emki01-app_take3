import React  from 'react';
import { StyleSheet, Text } from 'react-native';
import i18n from '../translations';

export default function renderEmptyComponent () {
  return (
    <>
      <Text style={styles.dataNotFound}>
        {i18n.t('rateEvent.dataNotFound')}
      </Text>
    </>
  )
}

const styles = StyleSheet.create({
  dataNotFound: {
    marginTop: 10,
    alignItems: 'center',
    fontSize: 18,
    justifyContent: 'center',
    textAlign: 'center',
  },
});
