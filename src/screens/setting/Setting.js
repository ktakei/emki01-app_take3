import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useDispatch } from 'react-redux';
import email from 'react-native-email';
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
            key={item.title}
            title={item.title}
            notice={item.notice || 0}
            onPress={async () => {
              if (item.component === 'Inquiries') {
                await email(['syuttenba@gmail.com']);
                return;
              }
              navigation.navigate(item.component);
            }}
          />
        ))}
        <View style={{ paddingVertical: 20 }}>
          <ButtonComponent
            labelColor={colors.red}
            backgroundColor={colors.white}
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
