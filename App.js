import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import store from './src/store';
import MainNavigator from './src/routers/MainNavigator';
import notify from './src/utils/notify';

console.disableYellowBox = true;

const App = () => {
  useEffect(() => {
    notify.setup();
  }, []);

  return (
    <Provider store={store}>
      <MainNavigator />
    </Provider>
  );
}

export default App;
