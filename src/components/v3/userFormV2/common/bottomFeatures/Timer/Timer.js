import React, { useEffect, useState } from "react";
import { View, Text } from "react-native";
import { styles } from "./style";

const Timer = ({ initialSeconds = 0, onTimeOut }) => {
   const [seconds, setSeconds] = useState(Math.floor(initialSeconds));

   useEffect(() => {
      // If seconds reach 0, stop the timer
      if (seconds <= 0) {
         onTimeOut();
         return;
      }

      // Set up an interval to decrease the seconds
      const interval = setInterval(() => {
         setSeconds((prev) => prev - 1);
      }, 1000);

      // Cleanup interval on component unmount or when seconds change
      return () => clearInterval(interval);
   }, [seconds]);

   const formatTime = (seconds) => {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return (
         <View style={styles.tmrCount}>
            <Text style={styles.tmrCountSpan}>
               {mins.toString().padStart(2, "0")}
            </Text>
            <Text style={styles.tmrCountColon}>:</Text>
            <Text style={styles.tmrCountSpan}>
               {secs.toString().padStart(2, "0")}
            </Text>
         </View>
      );
   };

   return formatTime(seconds);
};

export default Timer;
