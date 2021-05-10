import React, { useState, useEffect } from 'react';
import { ScrollView, StyleSheet, Text, View, Keyboard, Alert } from 'react-native';
import colors from '../../styles/colors';
import i18n from '../../translations';
import InputText from '../../components/TextInput';
import ButtonComponent from '../../components/ButtonComponent';
import Validator from '../../utils/validation';
import { changePassword } from '../../repositories/remote/service/editProfile';
import LoadingComponent from '../../components/LoadingComponent';

export default function ChangePassword({navigation}) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newPasswordConfirmation, setNewPasswordConfirmation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});
  let onSubmitting = false;

  useEffect(
    () => () => {
      setCurrentPassword('');
      setNewPassword('');
      setNewPasswordConfirmation('');
      setValidationErrors({});
      setIsLoading(false);
    },
    [],
  );

  const isInvalid = () => {
    let isError = false;
    const validationInputErrors = {};
    const errorCurrentPassword = Validator.isInvalidCurrentPassword(
      currentPassword,
    );
    const errorNewPassword = Validator.isInvalidNewPassword(newPassword);
    const errorNewPasswordConfirmation = Validator.isInvalidNewPasswordConfirmation(
      newPassword,
      newPasswordConfirmation,
    );
    if (errorCurrentPassword) {
      validationInputErrors.currentPassword = errorCurrentPassword;
      isError = true;
    }
    if (errorNewPassword) {
      validationInputErrors.newPassword = errorNewPassword;
      isError = true;
    }
    if (errorNewPasswordConfirmation) {
      validationInputErrors.newPasswordConfirmation = errorNewPasswordConfirmation;
      isError = true;
    }
    setValidationErrors(validationInputErrors);
    onSubmitting = false;
    return isError;
  };

  const submit = async () => {
    Keyboard.dismiss();
    if (onSubmitting) {
      return;
    }
    onSubmitting = true;
    if (!isInvalid()) {
      setIsLoading(true);
      const data = {
        current_password: currentPassword,
        new_password: newPassword,
        new_password_confirmation: newPasswordConfirmation,
      };
      const response = await changePassword(data);
      setIsLoading(false);
      if(response.status === 200) {
        Alert.alert('', 'パスワードが変更しました！', [
          { text: "OK", onPress: () => navigation.navigate('Setting') }
        ]);
      } else {
        const validationInputErrors = {};
        validationInputErrors.passwordExists =
          'パスワードが間違っています。もう一度やり直してください。';
        setValidationErrors(validationInputErrors);
      }
    }
  };

  return (
    <ScrollView style={{ backgroundColor: colors.lightYellow }}>
      <LoadingComponent loading={isLoading} />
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
          placeholder="例：1234567890"
          placeholderTextColor={colors.placeholderColor}
          value={currentPassword}
          keyboardType="email-address"
          error={validationErrors.currentPassword || validationErrors.passwordExists}
          multiline={false}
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
          error={validationErrors.newPassword}
          multiline={false}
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
          onChangeText={(text) => setNewPasswordConfirmation(text.replace(/\s/g, ''))}
          returnKeyType="done"
          autoCapitalize="none"
          value={newPasswordConfirmation}
          keyboardType="email-address"
          error={validationErrors.newPasswordConfirmation}
          multiline={false}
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
