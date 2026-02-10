import React, { useEffect, useState, useMemo } from 'react';
import { View, Text, Dimensions } from 'react-native';
import { useSelector } from 'react-redux';
import createStyles from './style';

const TPLTimer = () => {
  const [remainingTime, setRemainingTime] = useState(null);
  const { enquiryData } = useSelector(state => state.enquiry);
  const styles = useMemo(() => createStyles(), []);
  const enquiry = enquiryData?.[0];

  const calculateRemainingTime = (createdAt) => {
    if (!createdAt) return 0;
    const createdTime = new Date(createdAt.replace(' ', 'T')).getTime();
    const thirtyMinutesInMs = 30 * 60 * 1000;
    const targetTime = createdTime + thirtyMinutesInMs;
    const currentTime = new Date().getTime();
    const timeLeft = targetTime - currentTime;
    return timeLeft > 0 ? timeLeft : 0;
  };

  useEffect(() => {
    const updateTimer = () => {
      const remaining = calculateRemainingTime(enquiry?.tplLeadCreatedAtDD);
      setRemainingTime(remaining);
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  if (remainingTime === null || remainingTime <= 0) return null;

  const minutes = Math.floor(remainingTime / (1000 * 60));
  const seconds = Math.floor((remainingTime % (1000 * 60)) / 1000);

  return (
    <View style={styles.container}>
      <View style={styles.timerContent}>
        <Text style={styles.label}>
          <Text style={styles.badge}>HURRY UP!</Text>
          <Text style={styles.title}> VOUCHER EXPIRES IN</Text>
        </Text>
        <View style={styles.timerEnd}>
          <View style={styles.timerCount}>
            <Text style={styles.timeBox}>{minutes.toString().padStart(2, '0')}</Text>
            <Text>:</Text>
            <Text style={styles.timeBox}>{seconds.toString().padStart(2, '0')}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default TPLTimer;
