import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  CheckBox,
  Modal,
  StatusBar,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { VerticalContainer, TextWrapper } from '../styles/styledComponent';
import colors from '../styles/colors';
import styles from '../styles/RegisterInformationFinished';
import ButtonComponent from '../components/ButtonComponent';
import {asyncLogoutAction} from '../actions/authAction';
import i18n from '../translations';


function HomePage(props){
  const { navigation } = props;
  const dispatch = useDispatch()
  const logout = () => {
    dispatch(asyncLogoutAction())
  }

  return (
    <>
      <StatusBar barStyle="dark-content" />
      <VerticalContainer backgroundColor={colors.yellow} style={styles.container}>
        <View style={styles.headerContainer}>
          <TextWrapper marginTop="0" fontSize={20} fontWeight="bold">HOME PAGE</TextWrapper>
        </View>
        <View style={styles.wrapperItemContainer} />
        <View style={styles.wrapperButton}>
          <ButtonComponent
            backgroundColor={colors.green}
            flexDirection="row"
            fontSize="25"
            fontWeight="bold"
            title={i18n.t('home.logout')}
            onPress={() => logout()}
          />
        </View>
      </VerticalContainer>
    </>
  );
}

export default HomePage;
