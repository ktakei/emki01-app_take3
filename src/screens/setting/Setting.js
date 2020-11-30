import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useDispatch } from 'react-redux';
import colors from '../../styles/colors';
import i18n from '../../translations';
import ButtonComponent from '../../components/ButtonComponent';
import { asyncLogoutAction } from '../../store/actions/authAction';
import SettingItem from './SettingItem';
import styles from '../../styles/setting/setting';

const settingData = [
  {
    title: i18n.t('setting.eventFavourite'),
    component: 'FavouriteEvents',
  },
  {
    title: i18n.t('setting.termsOfService'),
    component: 'TermsOfService',
  },
  {
    title: i18n.t('setting.privacyPolicy'),
    component: 'PrivacyPolicy',
  },
  {
    title: i18n.t('setting.inquiries'),
    component: 'Inquiries',
  },
  {
    title: i18n.t('setting.notice'),
    notice: 3,
    component: 'Notice',
  },
];

export default function Setting({navigation}) {
  const dispatch = useDispatch();
  const logout = () => {
    dispatch(asyncLogoutAction())
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        {settingData.map(item => (
          <SettingItem
            title={item.title}
            notice={item.notice || 0}
            onPress={() => {
              // navigation.navigate(item.component);
            }}
          />
        ))}
        <View style={{ paddingVertical: 20, paddingHorizontal: 120 }}>
          <ButtonComponent
            labelColor={colors.red}
            backgroundColor={colors.colorDisabled}
            flexDirection="row"
            fontSize="20"
            fontWeight="bold"
            title={i18n.t('home.logout')}
            onPress={() => logout()}
          />
        </View>
      </ScrollView>
      <View style={styles.copyRightContainer}>
        <Text style={styles.copyRightText}>{i18n.t('copyRight')}</Text>
      </View>
    </View>
  );
}
