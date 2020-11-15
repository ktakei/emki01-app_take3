import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StatusBar,
  Platform,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview';
import CheckBox from 'react-native-check-box';
import { VerticalContainer, TextWrapper } from '../../styles/styledComponent';
import colors from '../../styles/colors';
import styles, { InputTextElement } from '../../styles/sign-in/registerUser';
import ButtonComponent from '../../components/ButtonComponent';
import StepIndicatorComponent from '../../styles/component/StepIndicatorComponent';
import i18n from '../../translations';

function RegisterUser (props){
  const { navigation } = props;
  const [isSelected, setIsSelected] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [mailAddress, setMailAddress] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    //
  }, []);

  return (
    <>
      <KeyboardAwareScrollView
        style={styles.container}
        scrollEnabled
        enableOnAndroid
        enableAutomaticScroll
        showsVerticalScrollIndicator={false}
      >
        <StatusBar barStyle="dark-content" />
        <VerticalContainer backgroundColor={colors.aquamarineBlue} style={styles.paddingHorizontal_15}>

          <View style={styles.wrapperSteps}>
            <StepIndicatorComponent
              currentPosition={0}
            />
          </View>

          <View>
            <TextWrapper fontSize={20} fontWeight="bold">{i18n.t('registerUser.accountRegistration')}</TextWrapper>
            <TextWrapper marginTop="20" color={colors.red} textAlign="left">
              ※ {i18n.t('registerUserInformation.isRequiredItem')}
            </TextWrapper>
            <TextWrapper textAlign="left" fontWeight="bold">
              {i18n.t('resetPasswords.mailAddress')} {' '}
              <Text style={styles.iconRequire}>
                ※
              </Text>
            </TextWrapper>
            <InputTextElement onChangeText={(text) => setMailAddress(text)} />
            <TextWrapper textAlign="left" fontWeight="bold">
              {i18n.t('registerUser.passwordRequired')} {' '}
              <Text style={styles.iconRequire}>
                ※
              </Text>
            </TextWrapper>
            <InputTextElement
              secureTextEntry
              onChangeText={(text) => setPassword(text)}
            />
            <TextWrapper textAlign="left" fontWeight="bold">
              {i18n.t('registerUser.passwordRequiredConfirm')} {' '}
              <Text style={styles.iconRequire}>
                ※
              </Text>
            </TextWrapper>
            <InputTextElement
              secureTextEntry
              onChangeText={(text) => setConfirmPassword(text)}
            />
          </View>

          <View style={styles.checkboxContainer}>
            <CheckBox
              style={{marginRight: 5}}
              checkBoxColor={colors.lightBlue}
              onClick={() => setIsSelected(!isSelected)}
              isChecked={isSelected}
            />
            <TouchableOpacity
              // onPress={() => setModalVisible(true)}
            >
              <TextWrapper
                textDecorationLine="underline"
                marginTop={Platform.OS === 'ios' ? 5 : 2}
                color={colors.colorButtonBack}
              >{i18n.t('registerUser.acceptTheTermsOfUse')}
              </TextWrapper>
            </TouchableOpacity>
          </View>
        </VerticalContainer>
        <View style={styles.wrapperSteps} />
      </KeyboardAwareScrollView>

      <View style={styles.wrapperButton}>
        <View style={styles.alignItems_center}>
          <ButtonComponent
            fontSize="30"
            height="55"
            width="130"
            isArrowRight
            onPress={() => navigation.navigate('RegisterUserInformation')}
            title={i18n.t('registerItem.next')}
            backgroundColor={colors.lightBlue}
          />
        </View>
      </View>

      <Modal
        animationType="slide"
        transparent
        visible={modalVisible}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalText}>
              Lorem Ipsumは、印刷および植字業界の単なるダミーテキストです。
              Lorem Ipsumは、1500秒以来、業界標準のダミーテキストです。
              未知の印刷業者がタイプのギャレーを取り、それをスクランブルしてタイプの見本帳を作成したとき。
              それは5世紀を生き延びただけでなく、電子植字への飛躍も本質的に変わらずに残っています。
              1960年代に、Lorem Ipsumのパッセージを含むLetrasetシートがリリースされ、最近では、LoremIpsumのバージョンを含むAldusPageMakerなどのデスクトップパブリッシングソフトウェアで普及しました 。
            </Text>

            <TouchableOpacity
              style={{ ...styles.openButton }}
              onPress={() => { setModalVisible(false) }}
            >
              <Text style={styles.textStyle}>
                OK
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

export default RegisterUser;
