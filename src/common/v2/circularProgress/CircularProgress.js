import React, {useMemo} from 'react';
import Svg, {Circle} from 'react-native-svg';
import {Text, View} from 'react-native';

import CustomImage from '../fields/customImage/CustomImage';
import Icons from '../../../utilities/IconsV2';
import createStyles from './style';

const CircularProgress = ({
  percent = 0,
  fillColor = 'red',
  unFilledColor = 'grey',
  circleRadius = 150,
  gender,
  isCenterIconVisible = false,
  iconUrl = null,
  isPercentageDisplay = false,
}) => {
  const styles = useMemo(() => createStyles(), []);

  // Gender icon mapping
  const genderIcons = {
    1: Icons.IC_MAN,
    2: Icons.IC_WOMAN,
    null: Icons.IC_NO_GENDER,
    undefined: Icons.IC_NO_GENDER,
  };

  // Calculate SVG circle parameters
  const diameter = circleRadius * 2;
  const strokeWidth = Math.max(8, circleRadius / 8);
  const radius = circleRadius - strokeWidth / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percent / 100) * circumference;
  const displaySize = circleRadius * 1.44;
  const displayFontSize = circleRadius * 0.26;

  const getGenderIcon = () => genderIcons[gender] || Icons.IC_NO_GENDER;

  return (
    <View style={[styles.container, {width: diameter, height: diameter}]}>
      {/* SVG Progress Circle */}
      <Svg height={diameter} width={diameter} style={styles.svg}>
        {/* Background Circle */}
        <Circle
          cx={circleRadius}
          cy={circleRadius}
          r={radius}
          stroke={unFilledColor}
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        {/* Progress Circle */}
        <Circle
          cx={circleRadius}
          cy={circleRadius}
          r={radius}
          stroke={fillColor}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90, ${circleRadius}, ${circleRadius})`}
        />
      </Svg>

      {/* Center Image (Gender Icon) */}
      {isCenterIconVisible && !iconUrl && (
        <View
          style={[
            styles.imageContainer,
            {width: diameter * 0.9, height: diameter * 0.9},
          ]}>
          <CustomImage
            resizeMode="contain"
            style={styles.centerImage}
            source={{uri: getGenderIcon()}}
          />
        </View>
      )}
      {isCenterIconVisible && iconUrl && (
        <View
          style={[
            styles.imageContainer,
            {width: diameter * 0.9, height: diameter * 0.9},
          ]}>
          <CustomImage
            resizeMode="contain"
            style={styles.centerImage}
            source={{uri: iconUrl}}
          />
        </View>
      )}

      {/* Percentage Display */}
      {isPercentageDisplay && (
        <View
          style={[
            styles.displayContainer,
            {
              backgroundColor: fillColor,
              width: displaySize,
              padding: parseInt(circleRadius * 0.15),
              borderRadius: displaySize / 2,
            },
          ]}>
          <Text style={[styles.displayText, {fontSize: displayFontSize}]}>
            {percent}%
          </Text>
        </View>
      )}
    </View>
  );
};

export default CircularProgress;
