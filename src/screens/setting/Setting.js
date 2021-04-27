import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import email from 'react-native-email';
import { Avatar } from 'react-native-paper';
import messaging from '@react-native-firebase/messaging';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-community/async-storage';
import StarRating from 'react-native-star-rating';
import colors from '../../styles/colors';
import i18n from '../../translations';
import { asyncLogoutAction, loginLoadingAction, loginSuccessAction } from '../../store/actions/authAction';
import SettingItem from './SettingItem';
import styles from '../../styles/setting/setting';
import { countNoticeAdmin } from '../../repositories/remote/service/notice';
import { TextWrapper } from '../../styles/styledComponent';
import LoadingComponent from '../../components/LoadingComponent';
import DefaultAvatar from '../../../assets/images/default-avatar.png';

const authService = require('../../repositories/remote/service/authService');

export default function Setting({navigation}) {
  const [notice, setNotice] = useState(0);

  const dispatch = useDispatch();
  const isLoading = useSelector((state) => state.authReducer.isLoading);
  const user = useSelector((state) => state.authReducer.user);

  useEffect(() => {
    messaging().onMessage(async remoteMessage => {
      setNotice(notice + 1);
      console.log('Notify handled in the foreground!', remoteMessage);
    });
  }, [notice]);

  useEffect(() => {
    navigation.addListener('focus', () => {
      authService.getProfileOfMe().then((res) => {
        if (res.data) {
          // console.log('res.data', res.data);
          dispatch(loginSuccessAction(res.data));
        }
      });
    })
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
  ];

  const topSettingData = [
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
        <SettingItem
          key="user-profile"
          onPress={() => navigation.navigate('EditProfile')}
          leftComponent={(
            <View style={{flexDirection: 'row'}}>
              <Avatar.Image
                size={70}
                source={user && user.userProfilePhoto ? {uri: user.userProfilePhoto} : DefaultAvatar}
              />
              <View style={styles.userInfo}>
                <Text numberOfLines={1} style={{fontSize: 16}}>
                  {/* eslint-disable-next-line no-nested-ternary */}
                  {user ? (user.info.user_type === 0 ? user.name : user.info.representative_name) : ''}
                </Text>
                <View style={{marginTop: 5, flexDirection: 'row'}}>
                  <StarRating
                    disabled
                    rating={user ? user.star : 0}
                    maxStars={5}
                    fullStarColor={colors.yellowColor}
                    halfStarColor={colors.yellowColor}
                    starSize={20}
                    emptyStarColor={colors.yellowColor}
                  />
                  <Text style={styles.star}>
                    {user ? Number(user.star.toFixed(1)) : 0}
                  </Text>
                </View>
              </View>
            </View>
          )}
        />
        <SettingItem
          title={i18n.t('setting.changePassword')}
          onPress={async () => navigation.navigate('ChangePassword')}
        />
        <View style={{marginBottom: 20}}>
          {topSettingData.map(item => (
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
        </View>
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
          <TextWrapper color={colors.red} fontWeight="bold" fontSize={14} textAlign="left" marginTop="20">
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
