import React, {useState, useEffect, useMemo} from 'react';
import {View, Text, Button} from 'react-native';
import getColors from '../../utilities/Color';
import {useSelector} from 'react-redux';
import createStyles from './style';

const Timer = ({
  timeInSeconds = 300,
  onTimerStart = () => {},
  onTimerEnds = () => {},
  ...props
}) => {
  const Colors = getColors();
  const style = useMemo(() => createStyles(), []);
  const [seconds, setSeconds] = useState(timeInSeconds); // 5 minutes in seconds
  const [isActive, setIsActive] = useState(false);
  useEffect(() => {
    setSeconds(timeInSeconds);
  }, [timeInSeconds]);
  useEffect(() => {
    'isActive' in props && setIsActive(props.isActive);
  }, [props.isActive]);
  useEffect(() => {
    'resetTimer' in props && props.resetTimer && resetTimer();
  }, [props.resetTimer]);
  useEffect(() => {
    'startTimer' in props && props.startTimer && startTimer(props.startTimer);
  }, [props.startTimer]);

  useEffect(() => {
    let interval = null;
    if (isActive && seconds > 0) {
      interval = setInterval(() => {
        setSeconds(seconds => seconds - 1);
      }, 1000);
    } else if (!isActive && seconds !== 0) {
      clearInterval(interval);
    } else if (seconds <= 0 || !isActive) {
      onTimerEnds();
    }

    return () => clearInterval(interval);
  }, [isActive, seconds]);

  const startTimer = isActive => {
    setIsActive(isActive);
    onTimerStart();
  };

  const resetTimer = () => {
    setSeconds(timeInSeconds); // Reset to 5 minutes
    setIsActive(false);
  };

  const formatTime = timeInSeconds => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = timeInSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds
      .toString()
      .padStart(2, '0')}`;
  };

  return (
    <View style={style.container}>
      <Text style={style.timerText1}>{Strings.RETRY_PAYMENT_AFTER} </Text>
      <Text style={style.timerText}>{formatTime(seconds)}</Text>
    </View>
  );
};

export default Timer;
