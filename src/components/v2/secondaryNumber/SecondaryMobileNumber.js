import React, {useState, useEffect, useMemo} from 'react';
import {useRef} from 'react';
import {
  View,
  Text,
  Modal,
  Image,
  TouchableOpacity,
  KeyboardAvoidingView,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import ButtonWithStaticIcon from '../../../common/v2/button/Buttons';
import OtpBox from '../../../common/v2/otpBox/OtpBox';
import InputMobileNumber from '../quetionContainer/queTypes/input/InputMobileNumber';
import {verifyOtp} from '../otpScreen/api/apicall';
import {setOtpRequest} from '../login/api/loginApiCall';
import createStyles from './style';
import Strings from '../../../utilities/Strings';
import ValidationUtils from '../../../utilities/ValidationUtils';

const SecondaryMobileNumber = ({
  isEdit = false,
  title = 'Mobile Number',
  placeholder = 'Mobile Number',
  keyboardType = 'default',
  value = null,
  maxLen = 9,
  getValue = value => value,
  deleteHandler = value => value,
  field = null,
  isPrimary = false,
  showDeleteButton = false,
  from = null,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const [modalVisible, setModalVisible] = useState(!!isEdit);
  const [state, setState] = useState(null);
  const [isWhatappNumber, setisWhatappNumber] = useState(true);
  const [IsSuccessfull, setIsSuccessfull] = useState(false);
  const [isError, setIsError] = useState(false);
  const [IsLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [OtpValue, setOtpValue] = useState(null);
  const [resentOtpHitCount, setResentOtpHitCount] = useState(0);
  const [RemianingSec, setRemianingSec] = useState(30);
  const [isOtpScreen, setIsOtpScreen] = useState(false);
  const timerRef = useRef(RemianingSec || 30);
  const dispatch = useDispatch();
  let states =
    from == 'My_Account'
      ? (states = useSelector(state => state.myaccount))
      : (states = useSelector(state => state.quetion));

  useEffect(() => {
    const timer =
      RemianingSec > 0 &&
      setInterval(() => setRemianingSec(RemianingSec - 1), 1000);
    return () => clearInterval(timer);
  }, [RemianingSec]);
  useEffect(() => {
    setModalVisible(!!isEdit);
  }, [isEdit]);
  useEffect(() => {
    if (modalVisible) {
      setIsOtpScreen(false);
    }
  }, [modalVisible]);
  useEffect(() => {
    const timerId = setInterval(() => {
      timerRef.current -= 1;
      if (timerRef.current >= 0) {
        setRemianingSec(timerRef.current);
      }
    }, 1000);
    return () => {
      clearInterval(timerId);
    };
  }, []);
  const onupdateHanlder = () => {
    if (!isOtpScreen && states?.isError === false) {
      resendOtphandler();

      return setIsOtpScreen(true);
    }
    if (states?.isError === false) {
      verifyOtpHandler();
    }
  };

  const onCancel = () => {
    setModalVisible(false);
    setErrorMsg('');
  };
  const resendOtphandler = () => {
    setResentOtpHitCount(resentOtpHitCount + 1);
    !isOtpScreen
      ? (() => {
          setOtpRequest({mobileNumber: parseInt(state?.mobileNumber)})
            .then(res => {
              console.log(res);
            })
            .catch(err => {
              console.log(err, 'ERROR');
              return err;
            });
        })()
      : RemianingSec <= 0 &&
        (() => {
          setRemianingSec(30);

          setOtpRequest({mobileNumber: parseInt(state?.mobileNumber)})
            .then(res => {
              console.log(res);
            })
            .catch(err => {
              console.log(err, 'ERROR');
              return err;
            });
        })();
  };
  const verifyOtpHandler = () => {
    if (!OtpValue) {
      return;
    }
    setIsLoading(true);
    let payload = {
      mobileNumber: parseInt(state.mobileNumber),
      otp: parseInt(OtpValue),
      deviceId: '16624',
    };
    verifyOtp(payload)
      .then(res => {
        console.log(res, 'RES');
        setIsLoading(false);
        if (res.success) {
          setIsError(false);
          setIsSuccessfull(true);
          getValue({
            isError: false,
            IsSuccessfull: true,
          });
          setModalVisible(false);
        } else {
          setIsError(true);
          setErrorMsg(res.message);
          setIsSuccessfull(false);
          getValue({
            isError: true,
            IsSuccessfull: false,
          });
        }
      })
      .catch(err => {
        setIsLoading(false);
        setIsError(true);
        getValue({
          isError: true,
          IsSuccessfull: false,
        });
        setErrorMsg(err?.response?.data?.message);
        console.warn(err?.response?.data?.message);
      });
  };
  const getOtpValueHandler = value => {
    if (value == null) {
      setIsError(false);
    }
    setOtpValue(value);
  };
  const renderForm = () => {
    if (!isOtpScreen) {
      return (
        <View style={style.modalView}>
          <View style={style.titleContainer}>
            <Text style={style.enterTitle}>
              {Strings.ENTER} {title}
            </Text>
          </View>
          <View style={{marginBottom: '13%', width: '100%', marginLeft: '10%'}}>
            <View style={style.inputContainer}>
              <InputMobileNumber
                {...{
                  ...props,
                  isEdit,
                  title,
                  placeholder,
                  keyboardType,
                  value: ValidationUtils.checkValueExists(states[field.fieldId]?.id)
                    ? states[field.fieldId]?.value
                    : states[field.fieldId],
                  maxLen: 9,
                  getValue: value => {
                    if (`${value[field.fieldId]}`.length == 9) {
                      console.log(value[field.fieldId], 'state');
                      setState({mobileNumber: value[field.fieldId]});
                    }
                  },
                  field: field,
                  from: from,
                }}
              />
              {!isError && (
                <View>
                  <Text style={style.errorMsg}>{errorMsg}</Text>
                </View>
              )}
            </View>
          </View>
          <View style={style.buttonContainer}>
            <ButtonWithStaticIcon
              onPress={onupdateHanlder}
              title={'Send OTP'}
              disabled={!isWhatappNumber}
            />
            <TouchableOpacity onPress={onCancel}>
              <Text style={style.cancelButtonText}>{Strings.CANCEL}</Text>
            </TouchableOpacity>
          </View>
        </View>
      );
    } else {
      return (
        <View style={style.modalView}>
          <View
            style={{
              width: '90%',
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: '2.5%',
            }}>
            <TouchableOpacity
              onPress={() => {
                setIsOtpScreen(false);
              }}>
              <Image
                resizeMode="contain"
                style={{height: 25, width: 25, marginRight: '2.5%'}}
                source={require('../../../assets/v2/arrow-back.png')}
              />
            </TouchableOpacity>

            <Text style={style.enterTitle}>{Strings.ENTER_OTP}</Text>
          </View>

          <View style={{marginBottom: '5%', width: '90%'}}>
            <OtpBox
              isError={isError}
              ErrorMsg={errorMsg}
              // isSuccess={IsSuccessfull}
              noOfCell={4}
              getValue={value => {
                getOtpValueHandler(value);
                console.log(value, 'Value');
              }}
            />
          </View>
          <View style={style.buttonContainer}>
            <ButtonWithStaticIcon
              onPress={onupdateHanlder}
              title={'Verify OTP'}
              disabled={!isWhatappNumber}
            />
            <TouchableOpacity onPress={onCancel}>
              <Text style={style.cancelButtonText}>{Strings.CANCEL}</Text>
            </TouchableOpacity>
          </View>

          <View style={style.resendOtpButtonContainer}>
            <Text
              onPress={resendOtphandler}
              style={
                RemianingSec > 0
                  ? style.resendOtpButtonTextDisabled
                  : style.resendOtpButtonText
              }>
              {Strings.RESEND_OTP}
            </Text>
          </View>
          {RemianingSec > 0 && (
            <View>
              <Text style={style.countdownText}>
                in {RemianingSec} {Strings.SEC}
              </Text>
            </View>
          )}
          {RemianingSec > 28 && (
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                marginTop: 5,
              }}>
              <View style={{marginRight: '2%'}}>
                <Image
                  style={style.otpResentSuccessfullyImg}
                  source={require('../../../assets/v2/checkmark-circle.png')}
                />
              </View>
              <Text style={style.otpResentSuccessfullyText}>
                {Strings.OTP} {resentOtpHitCount > 0 ? 'resent' : 'sent'}{' '}
                {Strings.SUCCESSFULLY}
              </Text>
            </View>
          )}
        </View>
      );
    }
  };
  return (
    modalVisible && (
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}>
        <TouchableOpacity
          activeOpacity={1}
          style={style.backdrop}
          onPress={() => setModalVisible(!modalVisible)}
        />
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'position' : null}
          keyboardVerticalOffset={Platform.OS === 'ios' ? -520 : 0}>
          {renderForm()}
        </KeyboardAvoidingView>
      </Modal>
    )
  );
};

export default SecondaryMobileNumber;
