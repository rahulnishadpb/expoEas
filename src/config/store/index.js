// /**
//  * Import statements.
//  */
// import {createStore, applyMiddleware, compose} from 'redux';
// import thunk from 'redux-thunk';
// import reducers from './ApplicationReducers';
// import storage from './Storage';

// /**
//  * Persist config
//  */
// const persistConfig = {
//   key: 'root',
//   storage: storage,
//   whitelist: ['DeviceReducer', 'NotificationReducer', 'SessionReducer'],
// };

// /**
//  * Persisted reducers
//  */
// const middlewares = [];

// if (process.env.NODE_ENV === 'development') {
//   // const {logger} = require('redux-logger');

//   // middlewares.push(logger);
// }
// const enhancer = compose(applyMiddleware(thunk, ...middlewares));
// /**
//  * Export the store holding state of whole application.
//  */
// const store = createStore(null, {}, enhancer);


// export default {
//   store,
// };
