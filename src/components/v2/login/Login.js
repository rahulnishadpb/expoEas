import {
  Dimensions,
  Keyboard,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  FirebaseCollections,
  FirebaseConfigKeys,
  FirebaseDocuments,
} from '../../../utilities/Constants';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useIsFocused, useNavigation } from '@react-navigation/native';

import { AnalyticsManagerV2 } from '../../../config/analytics/AnalyticsManagerV2';
import AppDeviceInfo from '../../../utilities/deviceInfo/AppDeviceInfo';
import Configs from '../../../api/Configs';
import ReactApp from '../../../utilities/deviceInfo/ReactApp';
import Strings from '../../../utilities/Strings';
import ThreeDotsLoader from '../../../common/v2/loader/ThreeDotsLoader';
import { addPhoneNumber } from './Reducer';
import { getFirestore, doc, getDoc } from '@react-native-firebase/firestore';
import { sendWhatsApp } from '../getinTouchSection/api/getInTouchApicall';
import { setOtpRequest } from './api/loginApiCall';
import ValidationUtils from '../../../utilities/ValidationUtils';
import ErrorBannerHtml from '../../../common/errorBannerHtml/ErrorBannerHtml';
import StorageKeys from '../../../utilities/keys/StorageKeys';
import RouteKeys from '../../../utilities/keys/RouteKeys';
import StorageUtils from '../../../utilities/StorageUtils';
import getColors from '../../../utilities/Color';
import AppLogo from '../shared/components/AppLogo';
const regex = new RegExp('(5){1}(0|2|4|5|6|8){1}[0-9]{7}$');
const Colors = getColors();

export default function Login({ route, ...props }) {
  const inputRef = useRef();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isLoading, setIsloading] = useState(false);
  const [isNumberInvalid, setisNumberInvalid] = useState(false);
  const [isNumberInvalidMsg, setisNumberInvalidMsg] = useState(null);
  const isFocused = useIsFocused();
  const [isSkipLogin, setIsSkipLogin] = useState(false);
  const [isWhatsappLoginEnable, setWhatsappLoginEnable] = useState(true);
  const dispatch = useDispatch();
  const navigator = useNavigation();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (isFocused) {
      route?.params?.number && setPhoneNumber(route?.params?.number);
    }
  }, [isFocused, route?.params?.number]);

  useEffect(() => {
    fetchLoginConfig();
  }, []);

  const fetchLoginConfig = async () => {
    try {
      const db = getFirestore();
      const documentRef = doc(db, FirebaseCollections.APPCONFIGS, FirebaseDocuments.DOCUMENT);
      const documentSnapshot = await getDoc(documentRef);
      if (documentSnapshot.exists()) {
        const dataObject = documentSnapshot?.data();
        if (dataObject?.hasOwnProperty(FirebaseConfigKeys.LOGIN)) {
          const skipLoginObj = dataObject[FirebaseConfigKeys.LOGIN];
          const currentAppVersion = AppDeviceInfo.getVersion();
          if (
            skipLoginObj?.skipLoginAppVersion == currentAppVersion &&
            skipLoginObj?.skipLoginVisible
          ) {
            setIsSkipLogin(skipLoginObj?.skipLoginVisible);
            StorageUtils.saveDataToStorage(StorageKeys.SKIP_LOGIN, skipLoginObj?.skipLoginVisible);
          }
          if (!skipLoginObj?.whatsappLogin) {
            setWhatsappLoginEnable(skipLoginObj?.whatsappLogin);
          }
        }
      } else {
        console.log('Document does not exist');
        return null;
      }
    } catch (error) {
      console.error('Error fetching login config:', error);
      throw error;
    }
  };

  const validateNumber = () => {
    if (phoneNumber && phoneNumber != '' && phoneNumber.length == 9) {
      if (!regex.test(phoneNumber)) {
        setisNumberInvalid(true);
        setisNumberInvalidMsg('Please enter a valid UAE mobile number');
        return false;
      } else {
        setisNumberInvalid(false);
        setisNumberInvalidMsg('');
        return true;
      }
    } else {
      setisNumberInvalid(true);
      setisNumberInvalidMsg('Please enter a valid UAE mobile number');
      return false;
    }
  };

  const onsubmitHandler = async () => {
    if (phoneNumber.length < 9) {
      return;
    }
    if (!validateNumber()) {
    } else {
      setIsloading(true);
      setisNumberInvalid(false);
      setisNumberInvalidMsg('');
      dispatch(addPhoneNumber(phoneNumber));
      try {
        let body = {
          sendOtpToEmail: 0,
          sendOtpToMobile: 1,
          type: 'MOBILE_APP_LOGIN',
          mobileNumber: parseInt(phoneNumber),
          buildNumber: 'NA',
        };
        if (Platform.OS == 'android') {
          //TODO: Add hash
        }
        StorageUtils.saveDataToStorage(StorageKeys.PHONE_NUMBER, phoneNumber);
        await setOtpRequest({ ...body });
        // Prevent keyboard "jump/flicker" during screen transition:
        // blur/dismiss the login input first, then navigate after interactions.
        inputRef?.current?.blur?.();
        Keyboard.dismiss();
        navigator.navigate(RouteKeys.OTP, {
          ...route.params,
        });
        setIsloading(false);
        AnalyticsManagerV2()
          .then(res => {
            res?.login({
              LoginNumber: phoneNumber,
              otpStatus: 'Pass the OTP sent status as Success',
              otpMessage: 'Pass the OTP success message',
            });
          })
          .catch(err => {
            AnalyticsManagerV2().then(res => {
              res?.login({
                LoginNumber: phoneNumber,
                otpStatus: 'Pass the OTP sent status as Fail ',
                otpMessage: 'Pass the OTP failure message',
              });
            });
            console.log(err, 'err at login in Login.js');
          });
      } catch (error) {
        setIsloading(false);
        console.log(error, 'error during fetching hash');
        setisNumberInvalid(true);
        setisNumberInvalidMsg(error?.message || error);
        return error;
      }
    }
  };

  const privacyAndTermPressHandler = () => {
    ReactApp.openUrl('https://www.policybazaar.ae/legal-and-admin-policies/');
  };

  const loginSkipHandler = () => {
    navigator.reset({
      index: 0,
      routes: [{ name: RouteKeys.PB_TABS }],
    });
  };

  const onchangeHandlerNumber = text => {
    const formattedText = text.replace(/[^0-9]/g, '');
    if (formattedText.length > 9) {
      return;
    }
    setPhoneNumber(formattedText);
    setisNumberInvalid(false);
  };

  // Use screen height (not window) so container doesn't shrink when keyboard opens
  const screenHeight = Dimensions.get('screen').height;

  return (
    <View style={[styles.container, { height: screenHeight }]}>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle={'dark-content'} backgroundColor="#FFFFFF" />

        {isSkipLogin && (
          <TouchableOpacity
            style={[styles.skipLoginBtn, {top: insets.top + 8}]}
            onPress={() => {
              loginSkipHandler();
            }}>
            <Text style={styles.skipLoginText}>Skip Login</Text>
          </TouchableOpacity>
        )}

        <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()} accessible={false}>
          <View style={styles.screen}>
            <View style={styles.body}>
              <View style={styles.content}>
              <AppLogo />

              <Text style={styles.title}>Login</Text>
              <Text style={styles.subtitle}>
                Enter your mobile number to continue
              </Text>

              <View style={styles.form}>
                <Text style={styles.label}>Mobile Number</Text>
                <View
                  style={[
                    styles.inputRow,
                    isNumberInvalid && styles.inputRowInvalid,
                  ]}>
                  <View style={styles.countryCodeWrap}>
                    <Text style={styles.countryCodeText}>+971</Text>
                  </View>
                  <View style={styles.inputDivider} />
                  <TextInput
                    ref={inputRef}
                    style={styles.input}
                    placeholder="Enter your 9 digit mobile number"
                    placeholderTextColor="#9AA6B2"
                    keyboardType="number-pad"
                    value={phoneNumber}
                    onChangeText={onchangeHandlerNumber}
                    onBlur={() => Keyboard.dismiss()}
                    maxLength={9}
                  />
                </View>

                {isNumberInvalid &&
                  (ValidationUtils.hasHTMLContent(isNumberInvalidMsg) ? (
                    <View style={styles.errorWrap}>
                      <ErrorBannerHtml errorHtml={isNumberInvalidMsg} />
                    </View>
                  ) : (
                    <Text style={styles.errorText}>{isNumberInvalidMsg}</Text>
                  ))}
              </View>

              <View style={styles.ctaWrap}>
                {isLoading ? (
                  <View style={styles.loaderWrap}>
                    <ThreeDotsLoader
                      active={isLoading}
                      size={10}
                      background={Colors.BLUE1}
                      activeBackground={Colors.BLUE1}
                      dotMargin={10}
                    />
                  </View>
                ) : (
                  <TouchableOpacity
                    style={[
                      styles.primaryBtn,
                      phoneNumber.length < 9 && styles.primaryBtnDisabled,
                    ]}
                    disabled={phoneNumber.length < 9}
                    onPress={() => {
                      onsubmitHandler();
                    }}>
                    <Text style={styles.primaryBtnText}>Sign in with OTP</Text>
                  </TouchableOpacity>
                )}
              </View>

              {isWhatsappLoginEnable && (
                <TouchableOpacity
                  style={styles.secondaryBtn}
                  onPress={() => {
                    const msg = 'Hey Policybazaar,help me login!';
                    const number = Configs.whatsappNumber;
                    sendWhatsApp(msg, number);
                  }}>
                  <Text style={styles.secondaryBtnText}>
                    {Strings.LOGIN_WITH_WHATSAPP}
                  </Text>
                </TouchableOpacity>
              )}
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </SafeAreaView>

      {/* Footer outside SafeAreaView, absolute to fixed-height container */}
      <View style={styles.footer}>
        <Text style={styles.termText}>
          {Strings.BY_CONTINUING}{' '}
          <Text
            onPress={() => privacyAndTermPressHandler()}
            style={styles.termLink}>
            {Strings.PRIVACY_POLICY}
          </Text>{' '}
          {'and'}
          {'\n'}
          <Text
            onPress={() => privacyAndTermPressHandler()}
            style={styles.termLink}>
            {Strings.TERMS_OF_USE}
          </Text>
          {Configs.ENV == 'qa' && (
            <Text style={styles.envText}> {Strings.QA} </Text>
          )}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.WHITE,
  },
  safeArea: {
    flex: 1,
    backgroundColor: Colors.WHITE,
  },
  screen: {
    flex: 1,
    backgroundColor: Colors.WHITE,
  },
  body: {
    flex: 1,
  },
  skipLoginBtn: {
    position: 'absolute',
    right: 16,
    zIndex: 10,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  skipLoginText: {
    color: Colors.BLUE1,
    fontSize: 12,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  title: {
    color: Colors.LOGIN_V2_TEXT_PRIMARY,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  subtitle: {
    marginTop: 8,
    color: Colors.LOGIN_V2_TEXT_SUBTITLE,
    fontSize: 14,
    marginBottom: 28,
    fontWeight: '400',
  },
  form: {
    marginBottom: 18,
  },
  label: {
    color: Colors.LOGIN_V2_LABEL,
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.LOGIN_V2_INPUT_BORDER,
    borderRadius: 10,
    height: 48,
    backgroundColor: Colors.WHITE,
    paddingHorizontal: 10,
  },
  inputRowInvalid: {
    borderColor: Colors.LOGIN_V2_ERROR,
    backgroundColor: Colors.LOGIN_V2_ERROR_BG,
  },
  countryCodeWrap: {
    paddingRight: 10,
    minWidth: 52,
    alignItems: 'center',
  },
  countryCodeText: {
    color: Colors.LOGIN_V2_COUNTRY_CODE,
    fontSize: 14,
    fontWeight: '700',
  },
  inputDivider: {
    width: 1,
    height: 22,
    backgroundColor: Colors.LOGIN_V2_INPUT_BORDER,
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: Colors.LOGIN_V2_TEXT_PRIMARY,
    fontSize: 14,
    paddingVertical: 0,
  },
  errorWrap: {
    marginTop: 10,
  },
  errorText: {
    marginTop: 10,
    color: Colors.LOGIN_V2_ERROR,
    fontSize: 12,
    lineHeight: 16,
  },
  ctaWrap: {
    marginTop: 10,
  },
  loaderWrap: {
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.WHITE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtn: {
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.BLUE1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnDisabled: {
    backgroundColor: Colors.LOGIN_V2_PRIMARY_DISABLED,
  },
  primaryBtnText: {
    color: Colors.WHITE,
    fontSize: 14,
    fontWeight: '700',
  },
  secondaryBtn: {
    marginTop: 14,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.BORDER3,
    backgroundColor: Colors.WHITE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: {
    color: Colors.LOGIN_V2_TEXT_PRIMARY,
    fontSize: 13,
    fontWeight: '600',
  },
  footer: {
    position: 'absolute',
    bottom: 20,
    paddingHorizontal: 20,
    paddingBottom: 24,
    backgroundColor: Colors.WHITE,
    width: '100%',
  },
  termText: {
    color: Colors.LOGIN_V2_TEXT_MUTED,
    fontSize: 11,
    lineHeight: 16,
    textAlign: 'center',
  },
  termLink: {
    color: Colors.BLUE1,
    fontWeight: '700',
  },
  envText: {
    color: Colors.LOGIN_V2_TEXT_MUTED,
    fontSize: 11,
    fontWeight: '700',
  },
});