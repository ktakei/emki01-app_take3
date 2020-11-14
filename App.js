// import React, { Component } from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// // Redux
// import { createStore, applyMiddleware } from 'redux';
// import { Provider } from 'react-redux';
//
// import createSagaMiddleware from 'redux-saga';
// import AuthStackScreen from './src/routers/AuthStackScreen';
// import allReducers from './src/reducers';
// // Redux saga
// import rootSaga from './src/sagas/rootSaga';
// // Middleware
// const sagaMiddleware = createSagaMiddleware();
// // Từ applyMiddleware vào Reducers thì tạo một store, sagaMiddleware nằm giữa Action và Reducers.
// const store = createStore(allReducers, applyMiddleware(sagaMiddleware));
// console.disableYellowBox = true;
// const App = () => (
//   <Provider store={store}>
//     <NavigationContainer>
//       <AuthStackScreen />
//     </NavigationContainer>
//   </Provider>
// );
//
// // eslint-disable-next-line react/prefer-stateless-function
// export default class AppSaga extends Component {
//   render() {
//     return <App />;
//   }
// }
//
// sagaMiddleware.run(rootSaga); // Chạy xuyên suốt các hàm rootSaga trong app

import React from 'react';
import { Provider } from 'react-redux';
import store from './src/store';
import MainNavigator from './src/routers/MainNavigator';

console.disableYellowBox = true;

const App: () => React$Node = () => (
  <Provider store={store}>
    <MainNavigator />
  </Provider>
);

export default App;
