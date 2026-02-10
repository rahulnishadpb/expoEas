import React from 'react';
import Svg, { Circle } from 'react-native-svg';

const CircularProgress = ( { progress, size = 22, strokeWidth = 5 } ) => {
  const radius = ( size - strokeWidth ) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - ( progress / 100 ) * circumference;

  return (
    <Svg width={size} height={size}>
      <Circle
        stroke="#d6d6d6"
        fill="transparent"
        strokeWidth={strokeWidth}
        r={radius}
        cx={size / 2}
        cy={size / 2}
      />
      <Circle
        stroke="#1f96fb"
        fill="transparent"
        strokeWidth={strokeWidth}
        r={radius}
        cx={size / 2}
        cy={size / 2}
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        style={{ transition: 'stroke-dashoffset 0.5s ease' }}
      />
    </Svg>
  );
};

export default CircularProgress;
