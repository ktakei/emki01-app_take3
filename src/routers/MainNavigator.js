import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { StatusBar, SafeAreaView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { NotifierWrapper } from 'react-native-notifier';
import AuthStackScreen from './stacks/AuthStackScreen';
import { getToken, getUser } from '../repositories/local/sessionLocal';
import { isLoggedSuccess, loginSuccessAction } from '../store/actions/authAction';
import { navigationRef } from '../store/actions/navigationActions';
import MainTabNavigator from './MainTabNavigator';
import { colors } from '../styles';

function MainNavigator() {
  const isLogged = useSelector((state) => state.authReducer.isLogged);
  const dispatch = useDispatch();

  useEffect(() => {
    getToken().then(async token => {
      dispatch(isLoggedSuccess(!!token));
      if (token) {
        dispatch(loginSuccessAction(await getUser()));
      }
    });
  }, []);

  return (
    <NavigationContainer ref={navigationRef}>
      <StatusBar barStyle="dark-content" />
      {!isLogged ? (
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.lightYellow }}>
          <AuthStackScreen />
        </SafeAreaView>
      ) : (
        <>
          <NotifierWrapper>
            <MainTabNavigator />
          </NotifierWrapper>
          <SafeAreaView style={{ flex: 0 }} />
        </>
        )
      }
    </NavigationContainer>
  );
}

export default MainNavigator;
