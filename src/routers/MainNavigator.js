import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import AuthStackScreen from './AuthStackScreen';
import { getToken } from '../repositories/local/sessionLocal';
import { isLoggedSuccess } from '../actions/authAction';
import { navigationRef } from '../actions/navigationActions';
import MainTabNavigator from '../modules/navigation/MainTabNavigator';

function MainNavigator() {
  const isLogged = useSelector((state) => state.authReducer.isLogged);
  const dispatch = useDispatch();

  useEffect(() => {
    getToken().then(token => dispatch(isLoggedSuccess(!!token)));
  }, []);

  return (
    <NavigationContainer ref={navigationRef}>
      {!isLogged ?
        <AuthStackScreen /> :
        <MainTabNavigator />
      }
    </NavigationContainer>
  );
}

export default MainNavigator;
