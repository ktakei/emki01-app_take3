import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import email from 'react-native-email';
import messaging from '@react-native-firebase/messaging';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-community/async-storage';
import colors from '../../styles/colors';
import i18n from '../../translations';
import { asyncLogoutAction, loginLoadingAction } from '../../store/actions/authAction';
import SettingItem from './SettingItem';
import styles from '../../styles/setting/setting';
import { countNoticeAdmin } from '../../repositories/remote/service/notice';
import { TextWrapper } from '../../styles/styledComponent';
import LoadingComponent from '../../components/LoadingComponent';

export default function Setting({navigation}) {
  const [notice, setNotice] = useState(0);

  const dispatch = useDispatch();
  const isLoading = useSelector((state) => state.authReducer.isLoading);

  useEffect(() => {
    messaging().onMessage(async remoteMessage => {
      setNotice(notice + 1);
      console.log('Notify handled in the foreground!', remoteMessage);
    });
  }, [notice]);

  useEffect(() => {
    countNoticeAdmin().then(res => {
      if (res.status === 200) {
        setNotice(res.data.count);
      }
    });
    navigation.addListener('focus', () => {
      countNoticeAdmin().then(res => {
        if (res.status === 200) {
          setNotice(res.data.count);
        }
      });
    })
  }, []);

  useFocusEffect(
    useCallback(() => {
      checkReCount();

      async function checkReCount() {
        const shouldRecount = JSON.parse(await AsyncStorage.getItem('shouldReCountNotify'));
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
    dispatch(loginLoadingAction(true));
    dispatch(asyncLogoutAction());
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
      <LoadingComponent loading={isLoading} />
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
        <TouchableOpacity
          onPress={() => logout()}
          style={styles.wrapperButton}
        >
          <TextWrapper color={colors.red} fontWeight="bold" fontSize={18} textAlign="left">
            {i18n.t('home.logout')}
          </TextWrapper>
        </TouchableOpacity>
      </ScrollView>
      <View style={styles.copyRightContainer}>
        <Text style={styles.copyRightText}>{i18n.t('copyRight')}</Text>
      </View>
    </View>
  );
}
