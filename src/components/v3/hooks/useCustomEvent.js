import React, { useCallback, useEffect } from "react";
import { DeviceEventEmitter } from "react-native";

export const useCustomEventDispatcher = (eventName) => {
   const dispatchEvent = useCallback(
      (options) => {
         DeviceEventEmitter.emit(eventName, options);
      },
      [eventName]
   );
   return dispatchEvent;
};

export const useCustomEventListener = (eventName, callback) => {
   useEffect(() => {
      // console.log("Adding Event Listener", "eventName", eventName);
      const subscription = DeviceEventEmitter.addListener(eventName, callback);
      return () => {
         // console.log("Removing Event Listener", "eventName", eventName);
         subscription.remove();
      };
   }, [eventName, callback]);
   return null;
};
