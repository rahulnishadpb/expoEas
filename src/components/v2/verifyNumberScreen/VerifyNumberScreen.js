import React, {memo, useEffect, useMemo, useRef, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Keyboard,
  Platform,
  Image,
} from 'react-native';

import ThreeDotsLoader from '../../../common/v2/loader/ThreeDotsLoader';
import ButtonsCheckout from '../../../common/v2/button/ButtonsCheckout';
import {setOtpRequest} from '../login/api/loginApiCall';
import {useNavigation} from '@react-navigation/native';

import OtpBoxType3 from '../../../common/v2/otpBox/OtpBoxType3';
import {verifyOtp} from '../otpScreen/api/apicall';
import {useSelector} from 'react-redux';
import createStyles from './style';

const RenderOTPVerify = ({
  phoneNumber,
  screenTypeHandler,
  getValue,
  onClose,
}) => {
  const style = useMemo(() => createStyles(), []);
  const [IsLoading, setIsLoading] = useState(false);
  const [IsSuccessfull, setIsSuccessfull] = useState(false);
  const [isError, setIsError] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [timeInSeconds, setTimeInSeconds] = useState(30);
  const [OtpValue, setOtpValue] = useState(null);
  const [otpFromMsgBoxValue, setOtpFromMsgBoxValue] = useState(null);
  const [resentOtpHitCount, setResentOtpHitCount] = useState(0);
  const [state, setState] = useState({phoneNumber});
  const navigation = useNavigation();

  useEffect(() => {
    startOtpVerification();
  }, []);
  useEffect(() => {
    setState({...state, phoneNumber});
  }, [phoneNumber]);

  useEffect(() => {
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
    if (value == null) {
      setIsError(false);
    }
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
        let body = {
          sendOtpToEmail: 0,
          sendOtpToMobile: 1,
          type: 'MOBILE_APP_LOGIN',
          mobileNumber: parseInt(state.phoneNumber),
          buildNumber: 'NA',
        };
        if (Platform.OS == 'android') {
          // const hash = await OtpVerify.getHash();
          // console.log(hash, 'hash');
          // body.buildNumber = `${hash}`;
        }

        const response = await setOtpRequest({...body});
        // AnalyticsManagerV2().then(res => {
        //   res?.ResendOTP({
        //     LoginNumber: parseInt(state.phoneNumber),
        //     otpStatus: 'Pass the OTP Resent status as Success',
        //     otpMessage: 'Pass the OTP success message',
        //   });
        // });
      } catch (error) {
        // AnalyticsManagerV2().then(res => {
        //   res?.ResendOTP({
        //     LoginNumber: parseInt(state.phoneNumber),
        //     otpStatus: 'Pass the OTP Resent status as Fail ',
        //     otpMessage: 'Pass the OTP failure message',
        //   });
        // });
        console.log(error, 'err at ResendOTP  in Otp.js');
      }
    }
  };
  const verifyOtpHandler = () => {
    if (!OtpValue) {
      return;
    }
    setIsLoading(true);
    let payload = {
      mobileNumber: parseInt(state.phoneNumber),
      otp: parseInt(OtpValue),
      type: 'MOBILE_APP_LOGIN',
    };

    verifyOtp(payload)
      .then(async res => {
        console.log(res, 'RES');
        setIsLoading(false);
        if (res.success) {
          setIsError(false);
          setIsSuccessfull(true);
          getValue({OTPSucess: true, phoneNumber});
        } else {
          setIsError(true);
          setErrorMsg(res?.message);
          setIsSuccessfull(false);
          getValue({OTPSucess: false, phoneNumber});
        }
        onClose();
      })

      .catch(err => {
        console.log(err, 'err');
        setIsLoading(false);
        setIsError(true);
        getValue({OTPSucess: false, phoneNumber});
        setErrorMsg(err?.response?.data?.message);
        console.warn(err?.response?.data?.message);
      });
  };

  // Function to start OTP verification
  const startOtpVerification = async () => {
    try {
      if (Platform.OS == 'android') {
        // const hash = await OtpVerify.getHash();
        // console.log(hash, 'hash');
        // Use 'hash' to send an SMS with the OTP to the user

        // Listen for incoming SMS and auto-read OTP
        // OtpVerify.getOtp()
        //   .then(response => {
        //     const otp = response;
        //     console.log(otp, 'OTP');
        //     OtpVerify.addListener(otpHandler);
        //   })
        //   .catch(error => console.error('Error getting OTP:', error));
      }
    } catch (error) {
      console.error('Error starting OTP verification:', error);
    }
  };

  const otpHandler = msg => {
    if (msg) {
      const retriveOtp = /(\d{4})/g.exec(msg);
      let lOtp = null;
      if (retriveOtp && retriveOtp[1]) {
        lOtp = retriveOtp[1];
      }

      lOtp && setOtpFromMsgBoxValue(lOtp);
      // OtpVerify.removeListener();
      Keyboard.dismiss();
    }
  };
  return (
    <View style={style.OtpMainContainer}>
      {/* <InitalHeader /> */}
      <View>
        <Text style={style.confirmOtpText}>Confirm OTP</Text>
      </View>
      <View style={style.enterOtpTextContainer}>
        <Text style={style.enterOtpText}>Enter the OTP sent on </Text>
        <Text style={style.enterOtpTextBlue}>{state.phoneNumber}</Text>
        <TouchableOpacity
          onPress={() => {
            screenTypeHandler(false, state.phoneNumber);
          }}>
          <Image
            style={style.penIcon}
            source={require('../../../assets/v2/Group.png')}
          />
        </TouchableOpacity>
      </View>
      <View>
        <OtpBoxType3
          isError={isError}
          ErrorMsg={errorMsg}
          isSuccess={IsSuccessfull}
          noOfCell={4}
          value={otpFromMsgBoxValue}
          getValue={value => {
            getOtpValueHandler(value);
            console.log(value, 'Value');
          }}
        />
      </View>
      {IsSuccessfull && (
        <View style={style.verifiedLoader}>
          <Image
            style={style.verifiedLoaderImg}
            source={require('../../../assets/v2/checkmark-circle.png')}
          />
        </View>
      )}
      {IsLoading && (
        <View style={style.isLoadingContainter}>
          <ThreeDotsLoader
            active={IsLoading}
            size={10}
            background={'#0065ff'}
            activeBackground={'#0065ff'}
            dotMargin={10}
          />
        </View>
      )}
      {!IsLoading && !IsSuccessfull && (
        <View>
          <View style={style.verifiedOtpButtonContainer}>
            <TouchableOpacity
              onPress={() => {
                verifyOtpHandler();
              }}
              style={
                OtpValue
                  ? style.verifiedOtpButton
                  : style.verifiedOtpButtonDisabled
              }>
              <Text style={style.verifiedOtpButtonText}>Verify OTP</Text>
            </TouchableOpacity>
          </View>

          <View style={style.resendOtpButtonContainer}>
            <Text
              onPress={() => {
                resendOtphandler();
              }}
              style={
                timeInSeconds > 0
                  ? style.resendOtpButtonTextDisabled
                  : style.resendOtpButtonText
              }>
              Resend OTP
            </Text>
            {console.log(timeInSeconds)}
            {timeInSeconds > 0 && (
              <View style={style.resendOtpButtonContainer}>
                <Text style={style.countdownText}>in {timeInSeconds} sec</Text>
              </View>
            )}
            {timeInSeconds > 28 && (
              <View
                style={{
                  flexDirection: 'row',
                  marginTop: 5,
                }}>
                <View style={{marginRight: '2%'}}>
                  <Image
                    style={style.otpResentSuccessfullyImg}
                    source={require('../../../assets/v2/checkmark-circle.png')}
                  />
                </View>
                <Text style={style.otpResentSuccessfullyText}>
                  OTP {resentOtpHitCount > 0 ? 'resent' : 'sent'} successfully
                </Text>
              </View>
            )}
          </View>
        </View>
      )}
    </View>
  );
};
// const RenderOTPVerify = ()=><></>

const RenderNumberVerify = memo(({screenTypeHandler = () => {}, ...props}) => {
  const style = useMemo(() => createStyles(), []);
  const inputRef = useRef();
  const [phoneNumber, setPhoneNumber] = useState(props?.phoneNumber || '');
  const [isLoading, setIsloading] = useState(false);
  const [isNumberInvalid, setisNumberInvalid] = useState(false);
  const [isNumberInvalidMsg, setisNumberInvalidMsg] = useState(null);
  const navigator = useNavigation();

  React.useEffect(() => {
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  }, []);
  const validateNumber = () => {
    const regex = new RegExp('(5){1}(0|2|4|5|6|8){1}[0-9]{7}$');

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
      // dispatch(addPhoneNumber(phoneNumber));
      try {
        let body = {
          sendOtpToEmail: 0,
          sendOtpToMobile: 1,
          type: 'MOBILE_APP_LOGIN',
          mobileNumber: parseInt(phoneNumber),
          buildNumber: 'NA',
        };
        if (Platform.OS == 'android') {
          // const hash = await OtpVerify.getHash();
          // console.log(hash, 'hash');
          // body.buildNumber = `${hash}`;
        }

        const response = await setOtpRequest({...body});
        console.log(response, 'response');
        screenTypeHandler(true, phoneNumber);

        setIsloading(false);
        // AnalyticsManagerV2()
        //   .then(res => {
        //     res?.login({
        //       LoginNumber: phoneNumber,
        //       otpStatus: 'Pass the OTP sent status as Success',
        //       otpMessage: 'Pass the OTP success message',
        //     });
        //   })
        //   .catch(err => {
        //     AnalyticsManagerV2().then(res => {
        //       res?.login({
        //         LoginNumber: phoneNumber,
        //         otpStatus: 'Pass the OTP sent status as Fail ',
        //         otpMessage: 'Pass the OTP failure message',
        //       });
        //     });
        //     console.log(err, 'err at login in Login.js');
        //   });
      } catch (error) {
        setIsloading(false);
        console.log(error, 'error during fetching hash');
        setisNumberInvalid(true);
        setisNumberInvalidMsg(error?.message || error);

        return error;
      }
    }
  };
  const onchangeHandlerNumber = text => {
    setisNumberInvalid(false);
    setisNumberInvalidMsg('');
    setIsloading(false);
    setPhoneNumber(text);
  };

  return (
    <View style={style.mainContainer}>
      <TouchableOpacity
        onPress={() => {
          props?.onClose();
        }}>
        <Text style={style.crossSection}>✖</Text>
      </TouchableOpacity>
      <View style={style.headerContainer}>
        <Text style={style.headerText}>{'Verify Number'}</Text>
      </View>
      <View style={{width: '98%'}}>
        <View>
          <Text style={style.formTitle}>Enter Your UAE Mobile Number</Text>
        </View>
        <View style={style.spaceBottom}>
          <View
            style={isNumberInvalid ? style.formInputInvalid : style.formInput}>
            <View>
              <Image
                style={style.countryFlagLogo}
                source={require('../../../assets/v2/flag-united-arab.png')}></Image>
            </View>
            <View>
              <Text style={style.formInputNumber}>+971</Text>
            </View>

            <View style={{width: '100%'}}>
              <TextInput
                ref={inputRef}
                style={style.formInputTextNumber}
                keyboardType={'number-pad'}
                value={phoneNumber}
                onChangeText={text => {
                  onchangeHandlerNumber(text);
                }}
                maxLength={9}
              />
            </View>
          </View>
          {isNumberInvalid && (
            <View>
              <Text style={style.isNumberInvalid}>{isNumberInvalidMsg}</Text>
            </View>
          )}
        </View>

        <View style={style.requestOtp}>
          {isLoading ? (
            <View style={{marginTop: 10}}>
              <ThreeDotsLoader
                active={isLoading}
                size={10}
                background={'#0065ff'}
                activeBackground={'#0065ff'}
                dotMargin={10}
              />
            </View>
          ) : (
            <ButtonsCheckout
              title={'Request OTP'}
              disabled={phoneNumber.length < 9}
              onPress={() => {
                onsubmitHandler();
              }}>
              <Text style={style.otpBottomText}>Request OTP</Text>
            </ButtonsCheckout>
          )}
        </View>
      </View>
    </View>
  );
});

const VerifyMobileNumber = ({getValue = () => {}, onClose}) => {
  const [isOTPVerificationScreen, setIsOTPVerificationScreen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState(false);
  const screenTypeHandler = (isOTP, phoneNumber) => {
    setIsOTPVerificationScreen(isOTP);
    setPhoneNumber(phoneNumber);
  };

  return (
    <>
      {isOTPVerificationScreen ? (
        <RenderOTPVerify
          phoneNumber={phoneNumber}
          screenTypeHandler={screenTypeHandler}
          getValue={getValue}
          onClose={onClose}
        />
      ) : (
        <RenderNumberVerify
          onClose={onClose}
          phoneNumber={phoneNumber}
          screenTypeHandler={screenTypeHandler}
        />
      )}
    </>
  );
};

export default VerifyMobileNumber;