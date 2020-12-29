import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useDispatch } from 'react-redux';
import email from 'react-native-email';
import messaging from '@react-native-firebase/messaging';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-community/async-storage';
import colors from '../../styles/colors';
import i18n from '../../translations';
import ButtonComponent from '../../components/ButtonComponent';
import { asyncLogoutAction } from '../../store/actions/authAction';
import SettingItem from './SettingItem';
import styles from '../../styles/setting/setting';
import { countNoticeAdmin } from '../../repositories/remote/service/notice';

const settingDatas = [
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

  const [notice, setNotice] = useState(0);

  useEffect(() => {
    messaging().onMessage(async remoteMessage => {
      setNotice(notice + 1);
      console.log('Notify handled in the foreground!', remoteMessage);
    });
  }, []);

  useEffect(() => {
    countNoticeAdmin().then(res => {
      if (res.status === 200) {
        setNotice(res.data.count);
      }
    });
  }, []);

  useFocusEffect(
    useCallback(() => {
      checkReCount();

      async function checkReCount() {
        const shouldRecount = JSON.parse(await AsyncStorage.getItem('shouldReCountNotify'));
        console.log(6789, 'shouldRecount', shouldRecount)
        if (shouldRecount) {
          countNoticeAdmin().then(res => {
            if (res.status === 200) {
              setNotice(res.data.count);
            }
          });
          await AsyncStorage.setItem('shouldReCountNotify', JSON.stringify(false));
        }
      }
    }, [])
  );

  const logout = () => {
    dispatch(asyncLogoutAction())
  };

  const settingData = [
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
      notices: notice,
      component: 'Notice',
    },
  ];

  return (
    <View style={styles.container}>
      <ScrollView>
        {settingData.map(item => (
          <SettingItem
            key={item.title}
            title={item.title}
            notice={item.notices || 0}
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
