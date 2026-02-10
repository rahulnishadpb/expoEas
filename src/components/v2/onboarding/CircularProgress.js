import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

const CircularProgressBar = ({
  progress = 0, // Progress value (0 to 100)
  radius = 50, // Radius of the circle
  strokeWidth = 10, // Width of the progress bar
  bgColor = '#eee', // Background color of the circle
  progressColor = '#3498db', // Color of the progress bar
  textColor = '#000', // Color of the progress text
  textSize = 20, // Size of the progress text
}) => {
  // Calculate the circumference of the circle
  const circumference = 2 * Math.PI * radius;

  // Calculate the strokeDashoffset based on progress
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <View style={styles.container}>
      <Svg height={radius * 2} width={radius * 2} viewBox={`0 0 ${radius * 2} ${radius * 2}`}>
        {/* Background Circle */}
        <Circle
          cx={radius}
          cy={radius}
          r={radius - strokeWidth / 2}
          stroke={bgColor}
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        {/* Progress Circle */}
        <Circle
          cx={radius}
          cy={radius}
          r={radius - strokeWidth / 2}
          stroke={progressColor}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round" // Rounded edges for the progress bar
          transform={`rotate(-90, ${radius}, ${radius})`} // Start progress from the top
        />
      </Svg>
      {/* Progress Text */}
      <Text style={[styles.text, { color: textColor, fontSize: textSize }]}>
        {progress}%
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  text: {
    position: 'absolute',
    fontWeight: 'bold',
  },
});

export default CircularProgressBar;