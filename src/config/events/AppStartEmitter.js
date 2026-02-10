import EventEmitter from 'events';

export const APP_RESTART = 'appRestart';
let subscriptionsubscribeToAppRestart = null;

/**
 * AppStartEmitter
 */
export default class AppStartEmitter {
  static subscribeToAppRestart() {
    let subscription = subscriptionsubscribeToAppRestart;
    if (!subscription) {
      subscription = new EventEmitter();
      subscription.setMaxListeners(0);
      subscriptionsubscribeToAppRestart = subscription;
    }
    return subscription;
  }

  static addListener(type, callback) {
    if (subscriptionsubscribeToAppRestart) {
      subscriptionsubscribeToAppRestart.on(type, callback);
    }
  }

  static emitAppRestart(type, status) {
    if (subscriptionsubscribeToAppRestart) {
      subscriptionsubscribeToAppRestart.emit(type, status);
    }
  }

  close() {
    this.dispose();
  }

  dispose() {
    this.subscriptionsubscribeToAppRestart = null;
  }
}
