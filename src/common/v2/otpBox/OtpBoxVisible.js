import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Text, TextInput, TouchableOpacity, View} from 'react-native';
import {useIsFocused} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import createStyles from './styleVisibleOtp';

/**
 * OTP input that uses one TextInput per box (no hidden field).
 * Works on RN 0.83 (keyboard reliably opens; paste/backspace supported).
 *
 * getValue(code) receives the full code when complete, or null when incomplete.
 */
const OtpBoxVisible = ({
  noOfCell = 4,
  ErrorMsg = '',
  isError = false,
  isSuccess = false,
  getValue = () => {},
  value = '',
  autoFocus = true,
}) => {
  const myaccountState = useSelector(state => state.myaccount);
  const styles = useMemo(() => createStyles(), [myaccountState.isDarkMode]);
  const isFocused = useIsFocused();

  const inputRefs = useRef([]);
  const [otp, setOtp] = useState(Array(noOfCell).fill(''));
  const [focusedIndex, setFocusedIndex] = useState(0);

  const focusInput = index => {
    const nextIndex = Math.min(Math.max(index, 0), noOfCell - 1);
    inputRefs.current?.[nextIndex]?.focus?.();
    setFocusedIndex(nextIndex);
  };

  // Auto-focus the first empty cell when screen is focused.
  useEffect(() => {
    if (!autoFocus || !isFocused) {
      return;
    }
    const id = setTimeout(() => {
      const emptyIndex = otp.findIndex(v => !v);
      focusInput(emptyIndex >= 0 ? emptyIndex : 0);
    }, 80);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoFocus, isFocused]);

  // Populate from external value (e.g., SMS auto-read).
  useEffect(() => {
    const safeValue = value || '';
    const cleaned = `${safeValue}`.replace(/[^0-9]/g, '').slice(0, noOfCell);
    const nextOtp = [
      ...cleaned.split(''),
      ...Array(Math.max(0, noOfCell - cleaned.length)).fill(''),
    ].slice(0, noOfCell);
    setOtp(nextOtp);
    setFocusedIndex(Math.min(cleaned.length, noOfCell - 1));
  }, [value, noOfCell]);

  // Notify parent on validity.
  useEffect(() => {
    const joined = otp.join('');
    if (joined.length === noOfCell) getValue(joined);
    else getValue(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [otp, noOfCell]);

  // Keep focus on error so user can retype quickly.
  useEffect(() => {
    if (isError && !isSuccess) {
      focusInput(Math.max(0, otp.join('').length - 1));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isError, isSuccess]);

  const handleChangeText = (text, index) => {
    const cleanedText = `${text}`.replace(/[^0-9]/g, '');

    // Paste / multi-digit autofill.
    if (cleanedText.length > 1) {
      const digits = cleanedText.slice(0, noOfCell).split('');
      const nextOtp = [
        ...digits,
        ...Array(Math.max(0, noOfCell - digits.length)).fill(''),
      ].slice(0, noOfCell);
      setOtp(nextOtp);
      focusInput(Math.min(nextOtp.filter(Boolean).length, noOfCell - 1));
      return;
    }

    setOtp(prev => {
      const next = [...prev];
      next[index] = cleanedText;
      return next;
    });

    if (cleanedText && index < noOfCell - 1) {
      focusInput(index + 1);
    } else {
      focusInput(index);
    }
  };

  const handleKeyPress = (e, index) => {
    if (e?.nativeEvent?.key !== 'Backspace') {
      return;
    }
    setOtp(prev => {
      const next = [...prev];
      if (next[index]) {
        next[index] = '';
        return next;
      }
      if (index > 0) {
        next[index - 1] = '';
        focusInput(index - 1);
      }
      return next;
    });
  };

  return (
    <View>
      <View style={styles.row}>
        {Array.from({length: noOfCell}).map((_, i) => {
          const digit = otp[i] || '';
          const isActive = i === focusedIndex;
          return (
            <React.Fragment key={i}>
              <TouchableOpacity
                onPress={() => focusInput(i)}
                activeOpacity={0.9}
                style={[
                  styles.box,
                  isActive && styles.boxActive,
                  isError && styles.boxError,
                  isSuccess && styles.boxSuccess,
                ]}>
                <TextInput
                  ref={ref => {
                    inputRefs.current[i] = ref;
                  }}
                  value={digit}
                  keyboardType="number-pad"
                  maxLength={1}
                  textContentType="oneTimeCode"
                  autoComplete="sms-otp"
                  onChangeText={text => handleChangeText(text, i)}
                  onFocus={() => setFocusedIndex(i)}
                  onKeyPress={e => handleKeyPress(e, i)}
                  style={[
                    styles.input,
                    isError && styles.digitError,
                    isSuccess && styles.digitSuccess,
                  ]}
                  selectionColor={styles.cursorColor}
                  blurOnSubmit={false}
                />
              </TouchableOpacity>

              {i < noOfCell - 1 && <Text style={styles.dash}>-</Text>}
            </React.Fragment>
          );
        })}
      </View>

      {isError && !!ErrorMsg && <Text style={styles.error}>{ErrorMsg}</Text>}
    </View>
  );
};

export default OtpBoxVisible;
