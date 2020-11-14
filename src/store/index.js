import { createStore, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import { composeWithDevTools } from 'redux-devtools-extension';
import allReducers from '../reducers';
import configs from '../constants/configs';

const store = configs.development
  ? createStore(allReducers, {}, composeWithDevTools(applyMiddleware(thunk)))
  : createStore(allReducers, {}, applyMiddleware(thunk));

export default store;
