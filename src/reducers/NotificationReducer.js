import * as ActionTypes from '../actions/ActionTypes';

/**
 *  Notification reducers to maintain state
 */
const INITIAL_STATE = {
  notificationData: null,
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case ActionTypes.SAVE_NOTIFICATION:
      const notifData = parseNotification(
        action.payload,
        state.notificationData,
      );
      return {
        ...state,
        notificationData: notifData,
      };
    case ActionTypes.CLEAR_NOTIF_DATA:
      return INITIAL_STATE;
    default:
      return state;
  }
};

function parseNotification(payload, prevNotifications) {
  if (!payload || (payload && !payload.notification)) {
    return prevNotifications;
  }
  const notifObj = {
    [payload.notification.notificationId]: payload.notification.data,
  };
  return prevNotifications ? {...notifObj, ...prevNotifications} : notifObj;
}
