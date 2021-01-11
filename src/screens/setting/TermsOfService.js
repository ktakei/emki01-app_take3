import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import TermsOfServiceContent from '../../components/TermsOfServiceContent';
import colors from '../../styles/colors';

export default function TermsOfService() {
  return (
    <>
      <ScrollView style={styles.container}>
        <TermsOfServiceContent />
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    padding: 15
  },
});
