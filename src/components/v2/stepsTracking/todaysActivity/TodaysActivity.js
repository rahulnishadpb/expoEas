import React, { useMemo } from 'react';
import {
  View,
  Text,
  Image,
  ImageBackground,
  ActivityIndicator,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { useSelector } from 'react-redux';
import Svg, { Circle, Defs, LinearGradient, RadialGradient, Stop } from 'react-native-svg';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import createStyles from './styles';

const TodaysActivity = ({
  isLoading = false,
  topUser = null,
  currentUser = null,
}) => {
  const myaccountState = useSelector(state => state.myaccount);
  const styles = useMemo(() => createStyles(), [myaccountState.isDarkMode]);

  const progressPercentage = Math.min((currentUser?.totalSteps / topUser?.totalSteps) * 100, 100);
  const outerRingRadius = 140;
  const innerRingRadius = 100;
  const averageRingRadius = (outerRingRadius + innerRingRadius) / 2;

  const continuousProgressCircumference = 2 * Math.PI * averageRingRadius;
  const continuousProgressStrokeDashoffset = continuousProgressCircumference - (progressPercentage / 100) * continuousProgressCircumference;

  const formatStepCount = (steps) => {
    return steps?.toLocaleString();
  };

  return (
    <View style={styles.container}>

      <View style={styles.headerSection}>
        <Text style={styles.title}>Today's Activity:</Text>
        {/* <View style={styles.achievementRow}>
          <MaterialIcons name="trending-up" size={20} color="#7E9E6E" />
          <Text style={styles.achievementText}>Ahead of {Math.round(aheadPercentage)}%</Text>
        </View> */}
      </View>


      {/* Circular Progress Section */}
      <View style={styles.progressSection}>
        <View style={styles.circularBackground}>
          <View style={styles.svgContainer}>
            <Svg height="280" width="280" style={styles.svgProgress}>
              <Defs>
                <RadialGradient id="outerShadow" cx="0.3" cy="0.3" r="0.8">
                  <Stop offset="0%" stopColor="rgba(0,0,0,0.1)" />
                  <Stop offset="100%" stopColor="rgba(0,0,0,0.05)" />
                </RadialGradient>

                <LinearGradient id="ringGradient" x1="0" y1="0" x2="1" y2="1">
                  <Stop offset="0%" stopColor="#FFFFFF" />
                  <Stop offset="30%" stopColor="#F8FAFC" />
                  <Stop offset="70%" stopColor="#E2E8F0" />
                  <Stop offset="100%" stopColor="#CBD5E1" />
                </LinearGradient>
              </Defs>

              <Circle
                cx="140"
                cy="140"
                r={outerRingRadius}
                stroke="none"
                strokeWidth="0"
                fill="url(#outerShadow)"
              />

              <Circle
                cx="140"
                cy="140"
                r={outerRingRadius}
                stroke="none"
                strokeWidth="0"
                fill="url(#ringGradient)"
              />

              <Circle
                cx="140"
                cy="140"
                r={innerRingRadius}
                stroke="none"
                fill="#F8FAFC"
              />

              <Circle
                cx="140"
                cy="140"
                r={averageRingRadius}
                stroke="rgba(252, 252, 252, 0.3)"
                strokeWidth="40"
                fill="none"
                opacity="0.3"
              />

              <Circle
                cx="140"
                cy="140"
                r={averageRingRadius}
                stroke="#BFDBFE"
                strokeWidth="6"
                strokeDasharray="4,8"
                fill="none"
                strokeLinecap="round"
                opacity="0.7"
              />

              <Circle
                cx="140"
                cy="140"
                r={averageRingRadius}
                stroke="#2563EB"
                strokeWidth="6"
                strokeDasharray={continuousProgressCircumference}
                strokeDashoffset={continuousProgressStrokeDashoffset}
                fill="none"
                strokeLinecap="round"
                transform="rotate(-90 140 140)"
                opacity="1"
              />

              <Circle
                cx="140"
                cy="140"
                r={averageRingRadius}
                stroke="#60A5FA"
                strokeWidth="8"
                strokeDasharray={continuousProgressCircumference}
                strokeDashoffset={continuousProgressStrokeDashoffset}
                fill="none"
                strokeLinecap="round"
                transform="rotate(-90 140 140)"
                opacity="0.4"
              />
            </Svg>

            <ImageBackground
              source={{
                uri: 'https://cdn.policybazaar.ae/pbuae/images/step-count-bg.png',
              }}
              style={styles.centerContent}
              imageStyle={styles.centerImageStyle}
              resizeMode="cover">
              <MaterialIcons name="directions-walk" size={40} color="#3B82F6" style={styles.walkIcon} />

              {isLoading ? (
                <ActivityIndicator size="large" color="#3B82F6" style={{ marginVertical: 10 }} />
              ) : (
                <>
                  <Text style={styles.stepCount}>{formatStepCount(currentUser?.totalSteps)}</Text>
                  <Text style={styles.stepsLabel}>STEPS</Text>
                </>
              )}
            </ImageBackground>
          </View>
        </View>
      </View>

      <View style={styles.infoSection}>
        {topUser?.userId !== currentUser?.userId ? <Text style={styles.infoText}>
          <Text style={styles.highlightText}>{formatStepCount(Math.abs(+topUser?.totalSteps - +currentUser?.totalSteps))} steps</Text> away from Rank 1
        </Text>
        : <Text style={styles.highlightText}>Rank 1</Text>
            }
      </View>

      {/* <View style={styles.termsSection}>
        <View style={styles.termsText}>
          <Text>Campaign{' '}</Text>
          <TouchableOpacity onPress={handleOpenTerms} activeOpacity={0.7}>
            <Text style={styles.termsLink}>Terms & Conditions</Text>
          </TouchableOpacity>
        </View>
      </View> */}
    </View>
  );
};

export default TodaysActivity;
