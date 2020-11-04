// // import { Provider } from 'react-redux';
// import React from 'react';
// // import { StyleSheet } from 'react-native';
// // import { PersistGate } from 'redux-persist/integration/react';
// // import { colors } from './src/styles';
// // import { store, persistor } from './src/redux/store';
// // import AppView from './src/modules/AppViewContainer';
//
//
// import SignInScreen from './src/modules/sign-in/SignIn';
// import {AuthProvider} from './src/configs/context';
//
// export default function App() {
//   return (
//     // <Provider store={store}>
//     //   <NavigationContainer>
//     //     <PersistGate
//     //       loading={
//     //         // eslint-disable-next-line react/jsx-wrap-multilines
//     //         <View style={styles.container}>
//     //           <ActivityIndicator color={colors.red} />
//     //         </View>
//     //       }
//     //       persistor={persistor}
//     //     >
//     //       <AppView />
//     //     </PersistGate>
//     //   </NavigationContainer>
//     // </Provider>
//
//     <AuthProvider>
//       <SignInScreen />
//     </AuthProvider>
//   );
// }
//
// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //     backgroundColor: 'white',
// //   },
// // });
//




import React, { Component } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AuthStackScreen from './src/routers/AuthStackScreen';
// Redux
import { createStore, applyMiddleware } from 'redux';
import { Provider } from 'react-redux';

import createSagaMiddleware from 'redux-saga';
import allReducers from './src/reducers';
import CounterContainer from './src/containers/CounterContainer';
// Redux saga
import rootSaga from './src/sagas/rootSaga';
// Middleware
const sagaMiddleware = createSagaMiddleware();
// Từ applyMiddleware vào Reducers thì tạo một store, sagaMiddleware nằm giữa Action và Reducers.
const store = createStore(allReducers, applyMiddleware(sagaMiddleware));
const App = () => (
  <Provider store={store}>
    <NavigationContainer>
      <AuthStackScreen />
    </NavigationContainer>
  </Provider>
);

// eslint-disable-next-line react/prefer-stateless-function
export default class AppSaga extends Component {
  render() {
    return <App />;
  }
}

sagaMiddleware.run(rootSaga); // Chạy xuyên suốt các hàm rootSaga trong app
