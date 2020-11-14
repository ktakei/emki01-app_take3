import React, { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { SafeAreaView, View, StatusBar, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import mainNavigatorStyle from '../styles/mainNavigator';
import AuthStackScreen from './AuthStackScreen';
import HomeStackScreen from './HomeStackScreen';
import colors from '../styles/colors';
import { getToken } from '../repositories/local/sessionLocal';
import {isLoggedSuccess} from '../actions/authAction';
import {navigationRef} from '../actions/navigationActions';

const AppStatusBar = ({ backgroundColor, ...props }) => (
  <View style={backgroundColor}>
    <StatusBar backgroundColor={backgroundColor} {...props} />
  </View>
  );

function MainNavigator(props) {
  const isLogged = useSelector((state) => state.authReducer.isLogged);
  const dispatch = useDispatch();

  const asyncLoadAppStateAction = useCallback(() => {
    Promise.all([getToken()])
      .then(([accessToken]) => {
        if (accessToken) {
          dispatch(isLoggedSuccess(true));
        } else {
          dispatch(isLoggedSuccess(false));
        }
      })
      .catch(console.log);
  }, []);

  useEffect(() => {
    asyncLoadAppStateAction();
  }, []);

  const renderNavigator = () => (
    <>{!isLogged ? <AuthStackScreen /> : <HomeStackScreen />}</>
    );

    return (
      <NavigationContainer ref={navigationRef}>
        <SafeAreaView style={mainNavigatorStyle.topSafeArea} />
        <SafeAreaView
          style={[
            mainNavigatorStyle.container,
            mainNavigatorStyle.bottomSafeArea,
          ]}
        >
          <AppStatusBar
            backgroundColor={colors.aquamarineBlue}
            barStyle="light-content"
          />
          {renderNavigator()}
        </SafeAreaView>
      </NavigationContainer>
    );
}

export default MainNavigator;
