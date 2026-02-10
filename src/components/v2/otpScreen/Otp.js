import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  Image,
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
import { SafeAreaView } from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import { jwtDecode } from 'jwt-decode';
import ThreeDotsLoader from '../../../common/v2/loader/ThreeDotsLoader';
import {AnalyticsManagerV2} from '../../../config/analytics/AnalyticsManagerV2';
import {WebEngageManager} from '../../../config/analytics/WebEngageManager';
import {verifyOtp} from './api/apicall';
import {setOtpRequest} from '../login/api/loginApiCall';
import getColors from '../../../utilities/Color';
import StorageUtils from '../../../utilities/StorageUtils';
import StorageKeys from '../../../utilities/keys/StorageKeys';
import RouteKeys from '../../../utilities/keys/RouteKeys';
import OtpBoxVisible from '../../../common/v2/otpBox/OtpBoxVisible';
import AppLogo from '../shared/components/AppLogo';

const Otp = ({route, ...props}) => {
  /**
   * Screen state:
   * - `OtpValue` tracks the 4-digit OTP typed by user (string of length 4).
   * - `timeInSeconds` is a simple resend cooldown timer (30s).
   * - `IsLoading/IsSuccessfull/isError/errorMsg` drive UI states + messaging.
   */
  const [IsLoading, setIsLoading] = useState(false);
  const [IsSuccessfull, setIsSuccessfull] = useState(false);
  const [isError, setIsError] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [timeInSeconds, setTimeInSeconds] = useState(30);
  const [OtpValue, setOtpValue] = useState(null);
  const [otpFromMsgBoxValue, setOtpFromMsgBoxValue] = useState(null);
  const [resentOtpHitCount, setResentOtpHitCount] = useState(0);

  const navigation = useNavigation();
  const state = useSelector(state => state.login);
  const Colors = getColors();
  const styles = useMemo(() => makeStyles(Colors), [Colors]);
  // Delay OTP autoFocus until after the navigation transition to avoid "jumping" on Android (adjustResize).
  const [shouldAutoFocusOtp, setShouldAutoFocusOtp] = useState(false);
  const {body, onProceedPressHandler, globalState, prequoteFlow, otpFailed} =
    route?.params;

  useEffect(() => {
    // Resend timer countdown (30s -> 0).
    const interval = setInterval(() => {
      setTimeInSeconds(previousTime => {
        const newTime = previousTime - 1;
        if (newTime <= 0) {
          clearInterval(interval);
          return 0;
        }
        return newTime;
      });
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, []);

  const getOtpValueHandler = value => {
    // When user edits OTP (not complete), clear error immediately for better UX.
    if (value == null) {
      setIsError(false);
    }
    // Keep existing behavior: auto-verify as soon as 4 digits are available.
    verifyOtpHandler(value);
    setOtpValue(value);
  };
  const restartTimerHandler = seconds => {
    setTimeInSeconds(seconds);
    const interval = setInterval(() => {
      setTimeInSeconds(previousTime => {
        const newTime = previousTime - 1;
        if (newTime <= 0) {
          clearInterval(interval);
          return 0;
        }
        return newTime;
      });
    }, 1000);
  };
  const resendOtphandler = async () => {
    setResentOtpHitCount(resentOtpHitCount + 1);
    if (timeInSeconds <= 0) {
      restartTimerHandler(30);
      try {
        // API payload for requesting a fresh OTP.
        let resendBody = {
          sendOtpToEmail: 0,
          sendOtpToMobile: 1,
          type: 'MOBILE_APP_LOGIN',
          mobileNumber: parseInt(state.phoneNumber),
          buildNumber: 'NA',
        };
        if (Platform.OS == 'android') {
          //TODO: Add hash
        }

        let response = null;
        if (prequoteFlow) {
          setIsLoading(true);
          response = await onProceedPressHandler(globalState, null);
          setIsLoading(false);
        } else {
          response = await setOtpRequest({...resendBody});
        }

        // Analytics: OTP resend attempt.
        AnalyticsManagerV2().then(res => {
          res?.ResendOTP({
            LoginNumber: parseInt(state.phoneNumber),
            otpStatus: 'Pass the OTP Resent status as Success',
            otpMessage: 'Pass the OTP success message',
          });
        });
      } catch (error) {
        AnalyticsManagerV2().then(res => {
          res?.ResendOTP({
            LoginNumber: parseInt(state.phoneNumber),
            otpStatus: 'Pass the OTP Resent status as Fail ',
            otpMessage: 'Pass the OTP failure message',
          });
        });
        console.log(error, 'err at ResendOTP  in Otp.js');
      }
    }
  };
  const verifyOtpHandler = async (value = OtpValue) => {
    if (!value) {
      return;
    }
    setIsLoading(true);
    // API payload for OTP verification.
    let payload = {
      mobileNumber: parseInt(state.phoneNumber),
      otp: parseInt(value),
      type: 'MOBILE_APP_LOGIN',
    };

    if (route?.params?.prequoteFlow) {
      if (prequoteFlow) {
        setIsError(false);
        await onProceedPressHandler(globalState, parseInt(value));
        setIsLoading(false);
      }
      return;
    }

    verifyOtp(payload)
      .then(res => {
        Keyboard.dismiss();
        setIsLoading(false);
        if (res.success) {
          setIsError(false);
          setIsSuccessfull(true);
          // Persist user identifiers for downstream screens.
          // Save userId from response (check multiple possible fields)
          const responseUserId = res.userId || res.id;
          if (responseUserId) {
            StorageUtils.saveDataToStorage(StorageKeys.USER_ID, responseUserId);
          }
          StorageUtils.saveDataToStorage(StorageKeys.ISWHATSAPP_LOG, {
            status: false,
          });
          if (res?.token) {
            let decode = jwtDecode(res?.token);
            StorageUtils.saveDataToStorage(
              StorageKeys.ISLOGEDIN_MOBILE_NUMBER,
              state.phoneNumber,
              decode.exp / 60,
            );
            StorageUtils.saveDataToStorage(StorageKeys.USER_CREDENTIAL, {
              ...res,
              ...decode,
            });
            // Try to get userId from decoded token (check multiple possible fields: userId, id)
            // Note: decode?.sub is excluded because backend returns "myaccount" as a literal string which is invalid
            const tokenUserId = decode?.userId || decode?.id;
            // Validate that sub is a real userId (not "myaccount" or similar invalid values)
            const validSub =
              decode?.sub && decode.sub !== 'myaccount' && decode.sub !== 'user'
                ? decode.sub
                : null;
            const userIdData = tokenUserId || validSub || responseUserId;
            if (userIdData) {
              StorageUtils.saveDataToStorage(StorageKeys.USER_ID, userIdData);
              // Verify it was saved (best-effort; reading back isn't used)
              const savedUserId = StorageUtils.getDataFromStorage(
                StorageKeys.USER_ID,
              );
            } else {
              console.error(
                'OTP: No valid userId found in response or token! Backend needs to return userId.',
              );
            }
            const signupCompleted = res?.signupCompleted;
            if (signupCompleted === false) {
              navigation.reset({
                index: 0,
                routes: [
                  {
                    name: RouteKeys.SIGN_UP,
                    params: {mobileNumber: state.phoneNumber},
                  },
                ],
              });
            } else {
              validateUserIsLogedin(
                parseInt(state.phoneNumber),
                decode.exp / 60,
              );
            }
            const webEngageManager = WebEngageManager();
            webEngageManager?.Login(res?.userId);
          }
        } else {
          setIsError(true);
          setErrorMsg(res?.message);
          setIsSuccessfull(false);
        }
        AnalyticsManagerV2()
          .then(res => {
            res?.VerifyOTP({
              LoginNumber: parseInt(state.phoneNumber),
              // sentOTP: 'Pass the sent OTP',
              enteredOTP: parseInt(value),
              otpStatus: 'Pass the OTP status as Valid',
            });
          })
          .catch(err => {
            console.log(err, 'err at VerifyOTP in Otp.js');
          });
      })

      .catch(err => {
        console.log(err, 'err');
        setIsLoading(false);
        setIsError(true);
        setErrorMsg(err?.message);
        console.warn(err?.message);
      });
  };
  const validateUserIsLogedin = async (number, exp) => {
    try {
      StorageUtils.saveDataToStorage(StorageKeys.IS_LOGEDIN, {number}, exp);
      const {callDeepLinkAfterLogin, deepLinkUrl} = route.params;
      if (deepLinkUrl) {
        callDeepLinkAfterLogin(deepLinkUrl);
      } else {
        // Standard success path: reset to HOME so user can't go back to OTP.
        navigation.reset({
          index: 0,
          routes: [{name: RouteKeys.PB_TABS}],
        });
      }
    } catch (error) {
      navigation.reset({
        index: 0,
        routes: [{name: RouteKeys.LOGIN}],
      });
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle={'dark-content'} backgroundColor={Colors.WHITE} />

      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={styles.screen}>
          <View style={styles.content}>
            <AppLogo />

            <Text style={styles.title}>Sign In</Text>

            <View style={styles.subtitleRow}>
              <Text style={styles.subtitle} numberOfLines={2}>
                Please enter 4-digit OTP sent to {state.phoneNumber}
              </Text>

              {/* Edit mobile number (go back to Login with prefilled number) */}
              <TouchableOpacity
                style={styles.editBtn}
                onPress={() => {
                  navigation.replace(RouteKeys.LOGIN, {
                    number: state?.phoneNumber,
                  });
                }}>
                <Image source={require('../../../assets/v2/quotes-editpen-icon-mobile-app.png')} style={styles.editIcon} />
            </TouchableOpacity>
            </View>

            <OtpBoxVisible
              noOfCell={4}
              isError={isError}
              ErrorMsg={errorMsg}
              isSuccess={IsSuccessfull}
              value={otpFromMsgBoxValue}
              getValue={getOtpValueHandler}
              autoFocus={shouldAutoFocusOtp}
            />

            {!IsSuccessfull && (
              <View style={styles.resendWrap}>
                <Text style={styles.resendHint}>Didn't receive the OTP yet?</Text>
                <Text
                  onPress={() => resendOtphandler()}
                  style={
                    timeInSeconds > 0
                      ? styles.resendLinkDisabled
                      : styles.resendLink
                  }>
                  Resend OTP
                </Text>
              </View>
            )}

            {/* Primary CTA: keep auto-verify, but also provide button like design */}
            <View style={styles.ctaWrap}>
              <TouchableOpacity
                style={[
                  styles.primaryBtn,
                  (!OtpValue ||
                    `${OtpValue}`.length !== 4 ||
                    IsLoading ||
                    IsSuccessfull) &&
                    styles.primaryBtnDisabled,
                ]}
                disabled={
                  !OtpValue ||
                  `${OtpValue}`.length !== 4 ||
                  IsLoading ||
                  IsSuccessfull
                }
                onPress={() => verifyOtpHandler()}>
                {IsLoading ? (
                  <ThreeDotsLoader
                    active={IsLoading}
                    size={8}
                    background={Colors.WHITE}
                    activeBackground={Colors.WHITE}
                    dotMargin={8}
                  />
                ) : (
                  <Text style={styles.primaryBtnText}>Confirm OTP</Text>
                )}
              </TouchableOpacity>
            </View>

            {/* Success indicator */}
            {IsSuccessfull && (
              <View style={styles.successWrap}>
                <Text style={styles.successText}>Verified</Text>
              </View>
            )}
          </View>
        </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
};

export default Otp;

const makeStyles = Colors =>
  StyleSheet.create({
    safeArea: {flex: 1, backgroundColor: Colors.WHITE},
    screen: {flex: 1, backgroundColor: Colors.WHITE},
    content: {flex: 1, paddingHorizontal: 24, paddingTop: 32},
    title: {
        color: Colors.LOGIN_V2_TEXT_PRIMARY,
        fontSize: 28,
        fontWeight: '800',
        letterSpacing: 0.2,
    },
    subtitleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 8,
      marginBottom: 28,
    },
    subtitle: {
      flex: 1,
      color: Colors.LOGIN_V2_TEXT_SUBTITLE || Colors.LIGHT_TEXT_V2,
      fontSize: 13,
      lineHeight: 18,
    },
    editBtn: {
      marginStart: 10,
      width: 32,
      height: 32,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: Colors.BORDER3 || '#E2E8F0',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: Colors.WHITE,
    },
    editBtnIcon: {
      color: Colors.BLUE1,
      fontSize: 16,
      fontWeight: '700',
      marginTop: -1,
    },
    // Button should sit below the resend row, like the provided design.
    ctaWrap: {marginTop: 0},
    primaryBtn: {
      height: 48,
      borderRadius: 12,
      backgroundColor: Colors.BLUE1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    primaryBtnDisabled: {
      backgroundColor: Colors.LOGIN_V2_PRIMARY_DISABLED || '#B3D4FF',
    },
    primaryBtnText: {color: Colors.WHITE, fontSize: 14, fontWeight: '700'},
    resendWrap: {
      marginTop: 16,
      marginBottom: 18,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
    },
    resendHint: {color: Colors.LOGIN_V2_TEXT_MUTED || Colors.LIGHT_TEXT_V2},
    resendLink: {color: Colors.BLUE1, fontWeight: '700'},
    resendLinkDisabled: {color: Colors.LOGIN_V2_TEXT_MUTED || '#9AA6B2'},
    successWrap: {marginTop: 18, alignItems: 'center'},
    successText: {color: Colors.GREEN, fontWeight: '700'},
    editIcon:{
        width:16,
        height: 16,
        tintColor: Colors.BLACK
    }
  });
