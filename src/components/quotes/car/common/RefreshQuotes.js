import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import createStyles from './RefreshQuotesStyle.js';

const RefreshQuotes = (props) => {
  const [showRefreshQuotes, setShowRefreshQuotes] = useState(
    props.isNewQuotesAvailable
  );
  const [counter, setCounter] = useState(5);
  const styles = createStyles();

  useEffect(() => {
    if (!showRefreshQuotes || counter <= 0) {
      return;
    }

    const timer = setInterval(() => {
      setCounter(prevCounter => {
        const newCounter = prevCounter - 1;
        if (newCounter <= 0) {
          setShowRefreshQuotes(false);
          if (props.refreshQuotes) {
            props.refreshQuotes();
          }
          return 0;
        }
        return newCounter;
      });
    }, 1000);

    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showRefreshQuotes]);

  useEffect(() => {
    setShowRefreshQuotes(props.isNewQuotesAvailable);
    if (props.isNewQuotesAvailable) {
      setCounter(5);
    }
  }, [props.isNewQuotesAvailable]);

  if (!showRefreshQuotes || counter < 0) {
    return null;
  }

  return (
    <View style={styles.floatingQuotes}>
      <TouchableOpacity 
        style={styles.floatingNotification}
        activeOpacity={0.9}
        disabled
      >
        <View style={styles.countdownSection}>
          <Text style={styles.countdown}>{counter}</Text>
        </View>
        <Text style={styles.notificationText}>
          GREAT! WE FOUND {props.noOfNewcards} NEW QUOTES
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default RefreshQuotes;
