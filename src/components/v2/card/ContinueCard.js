import React, {useMemo, useEffect, useRef, useCallback} from 'react';
import {
  TouchableOpacity,
  View,
  Text,
  ImageBackground,
  StyleSheet,
  Animated,
} from 'react-native';
import CustomImage from '../../../common/v2/fields/customImage/CustomImage';
import createStyles from './ContinueCardStyle';

const ContinueCard = ({onPress = () => {}, cardInfo = {}, isActive = true}) => {
  const style = useMemo(() => createStyles(), []);
  const expandAnim = useRef(new Animated.Value(isActive ? 1 : 0)).current;

  const {
    title,
    subtitle,
    renewalDate,
    progressPercentage,
    buttonText,
    buttonStatus,
    iconUrl,
    iconBackgroundColor,
    backgroundColor,
    backgroundImage,
  } = cardInfo;

  const isBooked = buttonStatus === 'booked';
  const hasProgress = progressPercentage !== undefined && progressPercentage !== null;

  useEffect(() => {
    Animated.timing(expandAnim, {
      toValue: isActive ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [isActive, expandAnim]);

  // Memoized animated styles
  const animatedContainerStyle = useMemo(
    () => ({
      marginTop: expandAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [120, 71],
      }),
      paddingVertical: expandAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [8, 12],
      }),
    }),
    [expandAnim],
  );

  const contentOpacityStyle = useMemo(
    () => ({
      opacity: expandAnim,
      maxHeight: expandAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 100],
      }),
    }),
    [expandAnim],
  );

  // Memoized inline styles
  const cardStyle = useMemo(
    () => [style.card, backgroundColor && {backgroundColor}],
    [style.card, backgroundColor],
  );

  const tintOverlayStyle = useMemo(
    () => [style.tintOverlay, {backgroundColor}],
    [style.tintOverlay, backgroundColor],
  );

  const iconContainerStyle = useMemo(
    () => [style.iconContainer, iconBackgroundColor && {backgroundColor: iconBackgroundColor}],
    [style.iconContainer, iconBackgroundColor],
  );

  const progressFillStyle = useMemo(
    () => [style.progressBarFill, {width: `${progressPercentage}%`}],
    [style.progressBarFill, progressPercentage],
  );

  const buttonStyle = useMemo(
    () => [style.button, isBooked && style.buttonBooked],
    [style.button, style.buttonBooked, isBooked],
  );

  const buttonTextStyle = useMemo(
    () => [style.buttonText, isBooked && style.buttonTextBooked],
    [style.buttonText, style.buttonTextBooked, isBooked],
  );

  const handlePress = useCallback(() => {
    onPress?.();
  }, [onPress]);

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.8}
      style={style.cardWrapper}>
      <View style={cardStyle}>
        {backgroundImage && (
          <ImageBackground
            source={{uri: backgroundImage}}
            style={StyleSheet.absoluteFillObject}
            resizeMode="cover"
            imageStyle={style.backgroundImageStyle}>
            {backgroundColor && <View style={tintOverlayStyle} />}
          </ImageBackground>
        )}

        <Animated.View style={[style.topSubContainer, animatedContainerStyle]}>
          {iconUrl && (
            <View style={iconContainerStyle}>
              <CustomImage
                resizeMode="contain"
                style={style.icon}
                source={{uri: iconUrl}}
              />
            </View>
          )}

          <View style={style.contentContainer}>
            {title && (
              <Text style={style.title} numberOfLines={1}>
                {title}
              </Text>
            )}

            <Animated.View style={[style.expandableContent, contentOpacityStyle]}>
              {subtitle && (
                <Text style={style.subtitle} numberOfLines={1}>
                  {subtitle}
                </Text>
              )}

              {renewalDate && (
                <Text style={style.renewalDate} numberOfLines={2}>
                  {renewalDate}
                </Text>
              )}

              {hasProgress && (
                <View style={style.progressContainer}>
                  <View style={style.progressBarBackground}>
                    <View style={progressFillStyle} />
                  </View>
                  <Text style={style.progressText}>{progressPercentage}%</Text>
                </View>
              )}
            </Animated.View>
          </View>
        </Animated.View>

        {buttonText && (
          <View style={style.bottomSubContainer}>
            <TouchableOpacity
              style={buttonStyle}
              onPress={handlePress}
              activeOpacity={0.8}>
              <Text style={buttonTextStyle}>
                {isBooked ? 'Booked' : buttonText}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default ContinueCard;
