import {combineReducers, configureStore} from '@reduxjs/toolkit';
import loginReducer from './src/components/v2/login/Reducer';
import myAccountReducer from './src/components/v2/myAccount/Reducer';
import dynamicReducer from './src/components/v2/quetionContainer/Reducer';
import preQuoteReducer from './src/components/v2/quetionContainer/PreQuoteReducer';
import homeReducer from './src/components/v2/home/Reducer';
import DeviceReducer from './src/reducers/DeviceReducer';
import SessionReducer from './src/reducers/SessionReducer';
import GetUrlReducer from './src/reducers/GetUrlReducer';
import NetworkReducer from './src/reducers/NetworkReducer';
import UploadReducer from './src/reducers/UploadReducer';
import GenericReducer from './src/reducers/GenericReducer';
import EnquiryReducer from './src/reducers/EnquiryReducer';
import ThankyouSlice from './src/reducersV2/thankyouSlice';

import AdvisorReducer from './src/reducers/AdvisorReducer';
import {persistReducer} from 'redux-persist';
import checkoutScreenReducer from './src/components/v2/checkout/Reducer';
import QuotesPageReducer from './Reducer';
import APIWrapperReducer from './Reducer';
import quotesReducer from './src/components/quotes/reducers/quotesReducer';
import filterpopupReducer from './src/components/quotes/reducers/filterpopupReducer';

import enquiryReducer from './src/components/v2/proposal/src/store/reducers/enquiry.reducer'
import deviceReducer from './src/components/v2/proposal/src/store/reducers/device.reducer'
import formReducer from './src/components/v2/proposal/src/store/reducers/form.reducer.'
import { reduxStorage } from './src/config/store/Storage.native';

const persistConfig = {
  key: 'root',
  storage: reduxStorage,
  whitelist: ['quetion', 'login', 'myaccount'],
};

// Drop old reducer slices that no longer exist to silence combineReducers warnings.
const stripDeprecatedState = state => {
  if (!state) {
    return state;
  }
  const {PolicyReducer, PaymentReducer, ...rest} = state;
  return rest;
};
const rootReducer = combineReducers({
  QuotesPageReducer: QuotesPageReducer,
  quotesReducer: quotesReducer,
  filterpopupReducer: filterpopupReducer,
  APIWrapperReducer: APIWrapperReducer,
  login: loginReducer,
  myaccount: myAccountReducer,
  quetion: dynamicReducer,
  prequote: preQuoteReducer,
  home: homeReducer,
  checkout: checkoutScreenReducer,
  enquiry: enquiryReducer,
  device: deviceReducer,
  form: formReducer,
  SessionReducer,
  GetUrlReducer,
  NetworkReducer,
  UploadReducer,
  GenericReducer,
  EnquiryReducer,
  DeviceReducer,
  AdvisorReducer,
  thankyou: ThankyouSlice,
});
const persistedReducer = persistReducer(
  {
    ...persistConfig,
    migrate: (state, _currentVersion) =>
      Promise.resolve(stripDeprecatedState(state)),
  },
  rootReducer,
);

export default configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
      // Disable immutable state check to avoid slow dev warnings in RN new architecture
      immutableCheck: false,
    }),
});
