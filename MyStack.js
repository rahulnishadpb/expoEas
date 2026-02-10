import * as Sentry from '@sentry/react-native';

import { My_Account_Profile_Url, Queries_Url, Register_FCM_Tocken_URL } from './src/utilities/Url';
import { PermissionsAndroid, Platform, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { deleteApp, getApps, initializeApp } from 'firebase/app';
import {
    getAnalytics,
    setAnalyticsCollectionEnabled,
} from '@react-native-firebase/analytics';
import { getMessaging, getToken, onMessage, requestPermission, AuthorizationStatus } from '@react-native-firebase/messaging';

import { Camera } from 'react-native-vision-camera';
import Configs from './src/api/Configs';
import Screens from './Screens';
import WebEngage from 'react-native-webengage';
import { firebaseConfig } from './firebaseConfig';
import { getApp } from '@react-native-firebase/app';
import { isConnectedStatus } from './src/components/v2/login/Reducer';
import { useDispatch } from 'react-redux';
import { useIsFocused } from '@react-navigation/native';
import { useNetInfo } from '@react-native-community/netinfo';
import AppUtils from './src/utilities/AppUtils';
import StorageUtils from './src/utilities/StorageUtils';
import StorageKeys from './src/utilities/keys/StorageKeys';
import { getRequestHeaders } from './src/api/MobileDeviceService';
import Service from './src/api/Services';
import notifee from '@notifee/react-native';

Sentry.init({
    dsn: Configs.SENTRT_DSN,
    tracesSampleRate: '1.0'
});

let firebaseApp;
const webengage = new WebEngage();

const MyStack = () => {
    const [isFirebaseInitialized, setIsFirebaseInitialized] = useState(false);
    const netInfo = useNetInfo();
    const isFocused = useIsFocused();
    const dispatch = useDispatch();

    useEffect(() => {
        const initFirebase = async () => {
            const { firebaseApp } = await initializeFirebase();
            if (firebaseApp) {
                setIsFirebaseInitialized(true);
                // Call any additional setup logic here
                checkPermission();
            }
        };

        initFirebase(); // Call the async initialization function
    }, []);

    useEffect(() => {
        const removeKeyList = [
            My_Account_Profile_Url,
            Queries_Url,
        ];
        StorageUtils.removeOnlyListItemsFromStorage(removeKeyList);
    }, []);

    useEffect(() => {
        if (isFocused && netInfo) {
            handleConnectivityChange(netInfo);
        }
    }, [isFocused, JSON.stringify(netInfo)]);

    const handleConnectivityChange = state => {
        if (state.isConnected && state.isInternetReachable === false) {
        } else if (
            state.isConnected === false &&
            state.isInternetReachable === false
        ) {
            AppUtils.showAlert({
                title: 'Warning',
                message: 'You are offline',
                okMessage: 'OK',
                negativeMessage: ' ',
                cancelable: false,
            });
        }
        dispatch(
            isConnectedStatus({
                isConnected: state.isConnected,
            }),
        );
    };
    const checkPermission = async () => {
        const cameraPermission = await Camera.getCameraPermissionStatus();
        const microphonePermission = await Camera.getMicrophonePermissionStatus();
        console.log(cameraPermission, microphonePermission);
    };
    const initializeFirebase = async () => {
        const apps = getApps(); // Get all initialized apps


        // If no apps are initialized, initialize your app
        if (apps.length === 0) {
            firebaseApp = initializeApp(firebaseConfig);
            console.log('Firebase initialized', firebaseApp);
        } else {
            // Check if the default app is already initialized
            try {
                firebaseApp = getApp(); // Attempt to get the existing app
                console.log('Firebase already initialized', firebaseApp);
            } catch (error) {
                console.error('Error getting existing app:', error);
                // If there's an error, delete the previous instance and reinitialize
                await deleteApp(apps[0]); // Delete the previous instance
                console.log('Deleted previous Firebase app instance.');
                firebaseApp = initializeApp(firebaseConfig); // Reinitialize
                console.log('Firebase reinitialized');
            }
        }

        // Initialize analytics only if firebaseApp was successfully created. TODO firebase anlytics
        if (firebaseApp) {
            const analyticsInstance = getAnalytics(firebaseApp); // Initialize analytics if needed
            console.log('Analytics initialized');
            await setAnalyticsCollectionEnabled(analyticsInstance, true);
            console.log('Analytics collection enabled');
            return { firebaseApp, analyticsInstance };
        }

        return { firebaseApp: null, analyticsInstance: null }; // Return null if initialization failed
    };

    const getFcmToken = async () => {
        try {
            const vapidKey = Configs.VAPID_KEY;
            const messaging1 = getMessaging(firebaseApp);
            const token = await getToken(messaging1, { vapidKey });
            webengage.push.sendFcmToken(token);
            const attPermission = StorageUtils.getDataFromStorage(StorageKeys.ATT_PERMISSION);
            if (attPermission === true) {
                webengage.track('fcmCaptured', { fcm: token });
            }
            if (token) {
                console.log("New FCM:", token);
                const params = {
                    token : token,
                    deviceId : StorageUtils.getDataFromStorage(StorageKeys.DEVICE_UUID),
                    platform : Platform.OS
                }
                await registerApiToken(params);
            }
        }
        catch (err) {
            console.log(err);
        }
    }

    const requestAndroidPermission = async () => {
        const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
            webengage.user.setDevicePushOptIn(true);
            await getFcmToken();
        }
        else {
            webengage.user.setDevicePushOptIn(false);
        }
    }

    const registerApiToken = (params) => {
        const url = Register_FCM_Tocken_URL;
        let headers = {...(getRequestHeaders())};
        return Service.getInstance.post(url, params, {
            isHandlerEnabled: true,
            headers,
        });
    }

    async function requestIosPermission() {
        const messaging = getMessaging();
        const authStatus = await requestPermission(messaging);
        const enabled =
            authStatus === AuthorizationStatus.AUTHORIZED ||
            authStatus === AuthorizationStatus.PROVISIONAL;
        if (enabled) {
            await getFcmToken();
        }
    }

    useEffect(() => {
        Platform.OS == 'ios' ? requestIosPermission() : requestAndroidPermission();
    }, []);

    useEffect(() => {
        const messaging = getMessaging();
        const unsubscribeForeground = onMessage(messaging,
            async (remoteMessage) => {
                const channelId = await notifee.createChannel({
                    id: 'policybazaar.ae',
                    name: 'PolicybazaarAE Notification Channel',
                });
                console.log('Firebase: Foreground Message Received:', remoteMessage);
                webengage.push.onMessageReceived(remoteMessage);
                await notifee.displayNotification({
                    title: remoteMessage.notification.title,
                    body: remoteMessage.notification.body,
                    android: { channelId }
                });
            },
        );

        return () => {
            unsubscribeForeground();
            console.log('Cleanup for user permission request');
            console.log('Cleanup for Android permissions request');
        };
    }, []);

    return (
        <View style={{backgroundColor: 'white', flex: 1}}>
            <Screens />
        </View>
    );
}

export default MyStack;