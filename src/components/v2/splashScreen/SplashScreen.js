import React, {useEffect, useState} from 'react';
import {
  getDeviceId,
  getIsIndianIp,
  visitIdCall,
} from './api/splashScreenApiCall';

import LottieSplashScreen from "@attarchi/react-native-lottie-splash-screen";
import {useNavigation} from '@react-navigation/native';
import StorageUtils from '../../../utilities/StorageUtils';
import StorageKeys from '../../../utilities/keys/StorageKeys';
import RouteKeys from '../../../utilities/keys/RouteKeys';
import { getFirestore, doc, getDoc } from '@react-native-firebase/firestore';
import {
  FirebaseCollections,
  FirebaseConfigKeys,
  FirebaseDocuments,
} from '../../../utilities/Constants';
import AppDeviceInfo from '../../../utilities/deviceInfo/AppDeviceInfo';
import AppUtils from '../../../utilities/AppUtils';
import {AnalyticsManagerV2} from '../../../config/analytics/AnalyticsManagerV2';
import { useDispatch } from 'react-redux';
import { successIndianIp } from '../proposal/src/store/reducers/enquiry.reducer';

const AppSplashScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();


  useEffect(() => {
    setTimeout(() => {
      if (LottieSplashScreen) {
          LottieSplashScreen.hide();
          redirectionAfterSplash();
        }
      }, 2000);
    setTimeout(() => {
      validateDeviceIdCall();
      fetchFirebaseForceUpdateConfig();
    }, 0)
  }, []);

  const redirectionAfterSplash = async () => {
    const data = StorageUtils.getDataFromStorage(StorageKeys.IS_LOGEDIN);
    const userCredential = StorageUtils.getDataFromStorage(StorageKeys.USER_CREDENTIAL);
    if (data?.number && userCredential) {
      console.log('Loading Home page');
    } else {
      navigation.reset({
        index: 0,
        routes: [{name: RouteKeys.LOGIN}],
      });
    }
  }

  const validateUserIsLogedin = async () => {
    try {
      const data = StorageUtils.getDataFromStorage(StorageKeys.IS_LOGEDIN);
      const userCredential = StorageUtils.getDataFromStorage(StorageKeys.USER_CREDENTIAL);
      const isWhatsAppLog = StorageUtils.getDataFromStorage(StorageKeys.ISWHATSAPP_LOG);
      // if (!isWhatsAppLog?.status) {
        if (data?.number && userCredential) {
          userCredential?.userId
            ? navigation.reset({
                index: 0,
                routes: [{name: RouteKeys.PB_TABS}],
              })
            : navigation.reset({
                index: 0,
                routes: [{name: RouteKeys.LOGIN}],
              });
        } else {
          console.log('Loading Onboarding screen');
        }
      // }
    } catch (error) {
      console.log(error);
      navigation.reset({
        index: 0,
        routes: [{name: RouteKeys.LOGIN}],
      });
    }
  };
  const validateDeviceIdCall = async () => {
    const res = await getDeviceId();
    if(res)
      validateUserIsLogedin();
      visitIdCall();
      const resData = await getIsIndianIp();
      dispatch(successIndianIp(resData));
  };

  const fetchFirebaseForceUpdateConfig = async () => {
    try {
      const db = getFirestore();
      const documentRef = doc(db, FirebaseCollections.APPCONFIGS, FirebaseDocuments.DOCUMENT);
      const documentSnapshot = await getDoc(documentRef);
      if (documentSnapshot.exists()) {
        const dataObject = documentSnapshot?.data();
        if (dataObject.hasOwnProperty(FirebaseConfigKeys.FORCE_UPDATE_POPUP)) {
          const forceUpdatePopupInfo =
            dataObject[FirebaseConfigKeys.FORCE_UPDATE_POPUP];
          const minAppVersionRequired = forceUpdatePopupInfo?.minAppVersion;
          const isForceUpdateRequired = forceUpdatePopupInfo?.forceUpdate;
          const currentAppVersion = AppDeviceInfo.getVersion();
          if (
            AppUtils.compareVersions(
              currentAppVersion,
              minAppVersionRequired,
            ) <= -1
          ) {
            const appUpdateObj = {
              newAppVersion: minAppVersionRequired,
              isForceUpdate: isForceUpdateRequired,
            };
            callForceUpdate(appUpdateObj);
            AnalyticsManagerV2()
              .then(res => {
                res.AppUpdate({...userCredential});
              })
              .catch(err => {
                console.log(err, 'err at AppUpdate in SplashScreen.js');
              });
          }
        }
      } else {
        console.log('Document does not exist');
        return null;
      }
    } catch (error) {
      console.error('Error fetching force update config:', error);
    }
  };

  const callForceUpdate = appForceUpdate => {
    if (appForceUpdate) {
      AppUtils.showforceupdateDialog({
        isUpdateAvailable: true,
        newAppVersion: appForceUpdate.newAppVersion,
        isForceUpdate: appForceUpdate.isForceUpdate,
        title: 'Update Policybazaar?',
        message:
          'Policybazaar recommends that you update to the latest version.',
      });
    }
  };
 
  return null;
};

export default AppSplashScreen;
