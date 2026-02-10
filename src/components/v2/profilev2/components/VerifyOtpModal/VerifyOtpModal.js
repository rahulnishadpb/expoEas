import React, {useState, useMemo, useEffect, useRef, useCallback} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  TextInput,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import Strings from '../../../../../utilities/Strings';
import createStyles from './styles';
import {verifyProfileOtp} from '../../api/profileApi';
import ThreeDotsLoader from '../../../../../common/v2/loader/ThreeDotsLoader';
import {encryptMessage} from '../../../../../api/EncValue';

const ERROR_MESSAGES = {
  INVALID_OTP: 'Invalid OTP. Please check and try again.',
  EXPIRED_OTP: 'OTP has expired. Please request a new one.',
  MAX_ATTEMPTS: 'Too many attempts. Please request a new OTP.',
  NETWORK_ERROR: 'Network error. Please check your connection and try again.',
  SERVER_ERROR: 'Something went wrong. Please try again later.',
  FORBIDDEN: 'Access denied. Please try again or contact support.',
  DEFAULT: 'Verification failed. Please try again.',
};

const MAX_RETRY_ATTEMPTS = 3;
const OTP_LENGTH = 4;
const TIMER_DURATION = 30;
const CURSOR_BLINK_INTERVAL = 500;

const getErrorMessage = (error, statusCode) => {
  if (statusCode === 403) {
    return ERROR_MESSAGES.FORBIDDEN;
  }
  if (statusCode === 401) {
    return ERROR_MESSAGES.EXPIRED_OTP;
  }
  if (statusCode === 429) {
    return ERROR_MESSAGES.MAX_ATTEMPTS;
  }
  if (statusCode >= 500) {
    return ERROR_MESSAGES.SERVER_ERROR;
  }

  if (error?.code === 'NETWORK_ERROR' || error?.message?.includes('Network')) {
    return ERROR_MESSAGES.NETWORK_ERROR;
  }

  const message = error?.message?.toLowerCase() || '';
  if (message.includes('invalid') || message.includes('incorrect')) {
    return ERROR_MESSAGES.INVALID_OTP;
  }
  if (message.includes('expired') || message.includes('timeout')) {
    return ERROR_MESSAGES.EXPIRED_OTP;
  }
  if (message.includes('attempts') || message.includes('limit')) {
    return ERROR_MESSAGES.MAX_ATTEMPTS;
  }

  return error?.message || ERROR_MESSAGES.DEFAULT;
};

// Memoized OTP Box Component
const OtpBox = React.memo(({digit, isFilled, isFocused, isError, isSuccess, showCursor, onPress, styles}) => (
  <TouchableOpacity
    onPress={onPress}
    style={[
      styles.otpBox,
      isFilled && styles.otpBoxFilled,
      isFocused && styles.otpBoxFocused,
      isError && styles.otpBoxError,
      isSuccess && styles.otpBoxSuccess,
    ]}>
    <Text
      style={[
        styles.otpText,
        isError && styles.otpTextError,
        isSuccess && styles.otpTextSuccess,
      ]}>
      {digit}
      {showCursor ? '|' : ''}
    </Text>
  </TouchableOpacity>
));
OtpBox.displayName = 'OtpBox';

const VerifyOtpModal = ({
  visible,
  onClose,
  onVerifySuccess,
  value,
  type,
  onResendOtp,
  onEditNumber,
}) => {
  const styles = useMemo(() => createStyles(), []);
  const inputRef = useRef(null);

  // Consolidated state
  const [otp, setOtp] = useState(['', '', '', '']);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [status, setStatus] = useState({loading: false, success: false, error: false});
  const [errorMsg, setErrorMsg] = useState('');
  const [timeInSeconds, setTimeInSeconds] = useState(TIMER_DURATION);
  const [showCursor, setShowCursor] = useState(true);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  // Reset state when modal opens
  useEffect(() => {
    if (visible) {
      setOtp(['', '', '', '']);
      setFocusedIndex(0);
      setStatus({loading: false, success: false, error: false});
      setErrorMsg('');
      setTimeInSeconds(TIMER_DURATION);
      setIsInputFocused(true);
      setRetryCount(0);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [visible]);

  // Timer countdown
  useEffect(() => {
    if (!visible) {
      return;
    }

    const interval = setInterval(() => {
      setTimeInSeconds(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [visible]);

  // Cursor blinking
  useEffect(() => {
    if (!isInputFocused || !visible) {
      return;
    }

    const interval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, CURSOR_BLINK_INTERVAL);

    return () => clearInterval(interval);
  }, [isInputFocused, visible]);

  const clearOtpFields = useCallback(() => {
    setOtp(['', '', '', '']);
    setFocusedIndex(0);
    setTimeout(() => inputRef.current?.focus(), 100);
  }, []);

  const verifyOtpHandler = useCallback(async (otpValue) => {
    if (!otpValue || otpValue.length !== OTP_LENGTH) {
      return;
    }

    if (retryCount >= MAX_RETRY_ATTEMPTS) {
      setStatus({loading: false, success: false, error: true});
      setErrorMsg(ERROR_MESSAGES.MAX_ATTEMPTS);
      return;
    }

    setStatus({loading: true, success: false, error: false});
    setErrorMsg('');

    try {
      const payload = type === 'mobile'
        ? {mobileNumber: encryptMessage(value?.toString()), otp: parseInt(otpValue, 10)}
        : {email: value?.toString(), otp: parseInt(otpValue, 10)};

      const res = await verifyProfileOtp(payload);
      Keyboard.dismiss();

      if (res?.success) {
        setStatus({loading: false, success: true, error: false});
        setRetryCount(0);
        setTimeout(() => onVerifySuccess(value, value), 500);
      } else {
        const statusCode = res?.statusCode || res?.status;
        setRetryCount(prev => prev + 1);
        setStatus({loading: false, success: false, error: true});
        setErrorMsg(getErrorMessage(res, statusCode));
        clearOtpFields();
      }
    } catch (err) {
      Keyboard.dismiss();
      const statusCode = err?.statusCode || err?.status || err?.response?.status;
      setRetryCount(prev => prev + 1);
      setStatus({loading: false, success: false, error: true});
      setErrorMsg(getErrorMessage(err, statusCode));
      clearOtpFields();
    }
  }, [type, value, retryCount, onVerifySuccess, clearOtpFields]);

  const handleOtpChange = useCallback((text) => {
    const cleanedText = text.replace(/[^0-9]/g, '').slice(0, OTP_LENGTH);
    const otpArray = cleanedText.split('');
    while (otpArray.length < OTP_LENGTH) {
      otpArray.push('');
    }

    setOtp(otpArray);
    setFocusedIndex(cleanedText.length);
    setStatus(prev => ({...prev, error: false}));

    if (cleanedText.length === OTP_LENGTH) {
      verifyOtpHandler(cleanedText);
    }
  }, [verifyOtpHandler]);

  const resendOtpHandler = useCallback(() => {
    if (timeInSeconds > 0) {
      return;
    }

    setTimeInSeconds(TIMER_DURATION);
    setRetryCount(0);
    setStatus({loading: false, success: false, error: false});
    setErrorMsg('');
    clearOtpFields();
    onResendOtp(value);
  }, [timeInSeconds, value, onResendOtp, clearOtpFields]);

  const handleClose = useCallback(() => {
    Keyboard.dismiss();
    onClose();
  }, [onClose]);

  const focusInput = useCallback(() => inputRef.current?.focus(), []);

  // Memoized values
  const otpString = useMemo(() => otp.join(''), [otp]);
  const isConfirmDisabled = status.loading || otpString.length !== OTP_LENGTH;
  const modalTitle = type === 'mobile' ? Strings.ADD_MOBILE_NUMBER : Strings.ADD_EMAIL;
  const modalDescription = type === 'mobile' ? Strings.ADD_MOBILE_DESCRIPTION : Strings.ADD_EMAIL_DESCRIPTION;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={handleClose}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.modalOverlay}>
          <TouchableWithoutFeedback>
            <View style={styles.modalContainer}>
              {/* Close Button */}
              <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
                <Text style={styles.closeButtonText}>×</Text>
              </TouchableOpacity>

              {/* Title */}
              <Text style={styles.modalTitle}>{modalTitle}</Text>

              {/* Description */}
              <Text style={styles.modalDescription}>{modalDescription}</Text>

              {/* OTP Info */}
              <View style={styles.otpInfoContainer}>
                <Text style={styles.otpInfoText}>
                  {Strings.PLEASE_ENTER_4_DIGIT_OTP_SENT_TO}{' '}
                  <Text style={styles.mobileNumberText}>{value}</Text>
                </Text>
                <TouchableOpacity style={styles.editButton} onPress={onEditNumber}>
                  <Text style={styles.editIcon}>✏️</Text>
                </TouchableOpacity>
              </View>

              {/* OTP Input Boxes */}
              <View style={styles.otpBoxWrapper}>
                <View style={styles.otpContainer}>
                  {otp.map((digit, index) => (
                    <React.Fragment key={index}>
                      <OtpBox
                        digit={digit}
                        isFilled={index < focusedIndex}
                        isFocused={index === focusedIndex}
                        isError={status.error}
                        isSuccess={status.success}
                        showCursor={index === focusedIndex && isInputFocused && showCursor}
                        onPress={focusInput}
                        styles={styles}
                      />
                      {index < 3 && <Text style={styles.otpDash}>—</Text>}
                    </React.Fragment>
                  ))}
                </View>

                {/* Hidden TextInput */}
                <TextInput
                  ref={inputRef}
                  style={styles.hiddenInput}
                  keyboardType="number-pad"
                  value={otpString}
                  maxLength={OTP_LENGTH}
                  onChangeText={handleOtpChange}
                  onFocus={() => setIsInputFocused(true)}
                  onBlur={() => setIsInputFocused(false)}
                  textContentType="oneTimeCode"
                  autoComplete="sms-otp"
                />

                {/* Error Message */}
                {status.error && <Text style={styles.errorText}>{errorMsg}</Text>}
              </View>

              {/* Loading State */}
              {status.loading && (
                <View style={styles.loadingContainer}>
                  <ThreeDotsLoader
                    active
                    size={10}
                    background="#0065ff"
                    activeBackground="#0065ff"
                    dotMargin={10}
                  />
                </View>
              )}

              {/* Resend OTP Section */}
              {!status.loading && !status.success && (
                <View style={styles.resendContainer}>
                  <Text style={styles.didntReceiveText}>{Strings.DIDNT_RECEIVE_OTP}</Text>
                  <Text
                    onPress={resendOtpHandler}
                    style={timeInSeconds > 0 ? styles.resendButtonTextDisabled : styles.resendButtonText}>
                    {Strings.RESEND_OTP}
                  </Text>
                  {timeInSeconds > 0 && (
                    <Text style={styles.timerText}> in {timeInSeconds} sec</Text>
                  )}
                </View>
              )}

              {/* Confirm OTP Button */}
              {!status.success && (
                <TouchableOpacity
                  style={[styles.confirmButton, isConfirmDisabled && styles.confirmButtonDisabled]}
                  onPress={() => verifyOtpHandler(otpString)}
                  disabled={isConfirmDisabled}>
                  <Text style={styles.confirmButtonText}>{Strings.CONFIRM_OTP}</Text>
                </TouchableOpacity>
              )}
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default React.memo(VerifyOtpModal);
