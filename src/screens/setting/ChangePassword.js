import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import colors from '../../styles/colors';
import i18n from '../../translations';
import InputText from '../../components/TextInput';
import ButtonComponent from '../../components/ButtonComponent';

export default function ChangePassword() {

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [reenterPassword, setReenterPassword] = useState('');

  const submit = async () => {
    console.log(2);
  };

  return (
    <ScrollView style={{ backgroundColor: colors.lightYellow }}>
      <View style={styles.inputContainer}>
        <View style={styles.row}>
          <Text style={styles.textEmail}>
            {i18n.t('setting.currentPassword')}
          </Text>
          <Text style={[styles.textEmail, styles.colorRed]}>
            *
          </Text>
        </View>
        <InputText
          onChangeText={(text) => setCurrentPassword(text.replace(/\s/g, ''))}
          returnKeyType="done"
          autoCapitalize="none"
          placeholder="例：12345667@8900.com"
          placeholderTextColor={colors.placeholderColor}
          value={currentPassword}
          keyboardType="email-address"
          // error={}
        />
      </View>

      <View style={styles.inputContainer}>
        <View style={styles.row}>
          <Text style={styles.textEmail}>
            {i18n.t('setting.newPassword')}
          </Text>
          <Text style={[styles.textEmail, styles.colorRed]}>
            *
          </Text>
        </View>
        <InputText
          placeholder="例：1234567890"
          placeholderTextColor={colors.placeholderColor}
          onChangeText={(text) => setNewPassword(text.replace(/\s/g, ''))}
          returnKeyType="done"
          autoCapitalize="none"
          value={newPassword}
          keyboardType="email-address"
          // error={}
        />
      </View>

      <View style={styles.inputContainer}>
        <View style={styles.row}>
          <Text style={styles.textEmail}>
            {i18n.t('setting.reenterPassword')}
          </Text>
          <Text style={[styles.textEmail, styles.colorRed]}>
            *
          </Text>
        </View>
        <InputText
          placeholder="例：1234567890"
          placeholderTextColor={colors.placeholderColor}
          onChangeText={(text) => setReenterPassword(text.replace(/\s/g, ''))}
          returnKeyType="done"
          autoCapitalize="none"
          value={reenterPassword}
          keyboardType="email-address"
          // error={}
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.textEmail}>
          {i18n.t('setting.pleaseEnterThePasswordInEnglishCharactersFrom8To15Characters')}
        </Text>
      </View>

      <View style={styles.wrapperButton}>
        <ButtonComponent
          onPress={() => submit()}
          marginTop="25"
          fontSize="18"
          backgroundColor={colors.yellowColor}
          title={i18n.t('setting.change')}
          fontWeight="bold"
          height="60"
          width="295"
          borderRadius="30"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    width: '90%',
    marginLeft: '5%',
    marginTop: 20,
  },
  textEmail: {
    fontSize: 14,
    color: colors.darkGrey,
    fontWeight: 'bold',
  },
  wrapperButton: {
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
  },
  colorRed: {
    color: colors.red,
  },
});
