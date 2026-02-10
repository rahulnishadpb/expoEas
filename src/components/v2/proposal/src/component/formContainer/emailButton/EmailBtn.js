import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useSelector } from 'react-redux';
import createStyles from './style';

const EmailBtn = ({
  BtnLabel = 'Send Email',
  handleProceed = async () => null,
}) => {
  const styles = useMemo(() => createStyles(), []);
  
  const [btnDisabled, setBtnDisabled] = useState(false);
  const [enableAt, setEnableAt] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (!enableAt) return;

    const intervalId = setInterval(() => {
      const remainingTime = enableAt - Date.now();
      if (remainingTime <= 0) {
        clearInterval(intervalId);
        setEnableAt(null);
        setBtnDisabled(false);
        setStatusMessage('');
      } else {
        setStatusMessage(`Reset In: ${Math.floor(remainingTime / 1000)}s`);
      }
    }, 1000);

    return () => clearInterval(intervalId);
  }, [enableAt]);

  const btnClicked = async () => {
    if (btnDisabled) return;
    try {
      setBtnDisabled(true);
      const resp = await handleProceed();
      console.log(resp);
      if (!resp) throw new Error('Email Sent Failed');

      setStatusMessage('Email Sent');
      setEnableAt(Date.now() + 300 * 1000); // 5 minutes
    } catch (error) {
      console.error('ERRRRR: ', error.message);
      setBtnDisabled(false);
      setStatusMessage('Something went wrong. Try again.');
    }
  };

  return (
    <View>
      {btnDisabled && (
        <Text style={[styles.infoText, styles.successText]}>
          {statusMessage}
        </Text>
      )}

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          onPress={btnClicked}
          disabled={btnDisabled}
          style={[styles.button, btnDisabled && styles.disabledButton]}
        >
          <Text style={styles.buttonText}>{BtnLabel}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default EmailBtn;
