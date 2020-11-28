import React from 'react';
import { Provider } from 'react-redux';
import store from './src/store';
import MainNavigator from './src/routers/MainNavigator';

console.disableYellowBox = true;

const App = () => (
  <Provider store={store}>
    <MainNavigator />
  </Provider>
);

export default App;
