import React, {useMemo, useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Pressable,
  Animated,
} from 'react-native';
import {useSelector} from 'react-redux';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import createStyles from './styles';

const WeeksTarget = ({
  weekData = [
    { day: 'Sun', progress: 25, target: 100, completed: 2500, goal: 10000 },
    { day: 'Mon', progress: 80, target: 100, completed: 8000, goal: 10000 },
    { day: 'Tue', progress: 100, target: 100, completed: 10000, goal: 10000 },
    { day: 'Wed', progress: 100, target: 100, completed: 12000, goal: 10000 },
    { day: 'Thu', progress: 100, target: 100, completed: 11500, goal: 10000 },
    { day: 'Fri', progress: 60, target: 100, completed: 6000, goal: 10000 },
    { day: 'Sat', progress: 15, target: 100, completed: 1500, goal: 10000 },
  ],
  dateRange = "Jul 28 - Aug 3",
  onPreviousWeek,
  onNextWeek,
  isLoading = false,
  isPreviousDisabled = false,
  isNextDisabled = false,
}) => {
  const myaccountState = useSelector(state => state.myaccount);
  const styles = useMemo(() => createStyles(), [myaccountState.isDarkMode]);
  
  // State for hover functionality
  const [hoveredDay, setHoveredDay] = useState(null);
  
  // Get actual number of days from weekData
  const numDays = weekData.length;
  
  // Animation values for all bars - dynamic based on actual number of days
  const scaleAnims = useRef([]).current;
  const opacityAnims = useRef([]).current;
  
  // Initialize animation values if not already created
  useEffect(() => {
    while (scaleAnims.length < numDays) {
      scaleAnims.push(new Animated.Value(1));
    }
    while (opacityAnims.length < numDays) {
      opacityAnims.push(new Animated.Value(0));
    }
  }, [numDays]);
  
  // Handle animations when hover state changes
  useEffect(() => {
    // Animate only the actual number of days
    for (let index = 0; index < numDays; index++) {
      const isHovered = hoveredDay === index;
      
      if (scaleAnims[index] && opacityAnims[index]) {
        if (isHovered) {
          Animated.parallel([
            Animated.spring(scaleAnims[index], {
              toValue: 1.05,
              useNativeDriver: true,
              tension: 300,
              friction: 10,
            }),
            Animated.timing(opacityAnims[index], {
              toValue: 1,
              duration: 200,
              useNativeDriver: true,
            }),
          ]).start();
        } else {
          Animated.parallel([
            Animated.spring(scaleAnims[index], {
              toValue: 1,
              useNativeDriver: true,
              tension: 300,
              friction: 10,
            }),
            Animated.timing(opacityAnims[index], {
              toValue: 0,
              duration: 150,
              useNativeDriver: true,
            }),
          ]).start();
        }
      }
    }
  }, [hoveredDay, scaleAnims, opacityAnims, numDays]);
  
  const handlePreviousWeek = () => {
    if (!isPreviousDisabled && onPreviousWeek) {
      onPreviousWeek();
    } else if (!isPreviousDisabled) {
      console.log('Previous week pressed');
    }
  };
  
  const handleNextWeek = () => {
    if (!isNextDisabled && onNextWeek) {
      onNextWeek();
    } else if (!isNextDisabled) {
      console.log('Next week pressed');
    }
  };
  
  const renderDailyBar = (dayData, index) => {
    const barHeight = 120; // Maximum height
    const barWidth = 28; // Bar width from styles
    const progressHeight = (dayData.progress / 100) * barHeight;
    const remainingHeight = barHeight - progressHeight;
    const isHovered = hoveredDay === index;
    
    // Safely get animation values
    const scaleAnim = scaleAnims[index] || new Animated.Value(1);
    const opacityAnim = opacityAnims[index] || new Animated.Value(0);
    
    return (
      <Pressable
        key={index}
        style={[
          styles.dailyBarContainer,
          isHovered && styles.dailyBarContainerHovered
        ]}
        onPressIn={() => setHoveredDay(index)}
        onPressOut={() => setHoveredDay(null)}
      >
        {/* Tooltip */}
        <Animated.View 
          style={[
            styles.tooltip,
            {
              opacity: opacityAnim,
              transform: [
                { scale: opacityAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.8, 1],
                }) }
              ],
              zIndex: 10000,
              elevation: 10000,
            }
          ]}
          pointerEvents={isHovered ? 'auto' : 'none'}
        >
          <View style={styles.tooltipContent}>
            <Text style={styles.tooltipSteps}>{dayData.completed.toLocaleString()}</Text>
            <Text style={styles.tooltipLabel}>steps</Text>
          </View>
          <View style={styles.tooltipArrow} />
        </Animated.View>
        
        {/* Bar Chart */}
        <Animated.View style={[
          styles.barChart, 
          { 
            height: barHeight,
            transform: [{ scale: scaleAnim }]
          },
          isHovered && styles.barChartHovered
        ]}>
          {/* Remaining/Target portion (striped) - at the top */}
          {remainingHeight > 0 && (
            <View style={[styles.remainingBar, { height: remainingHeight }]}>
              {/* Create striped pattern with vertical lines */}
              {Array.from({ length: Math.floor(barWidth / 2) }).map((_, i) => (
                <View
                  key={i}
                  style={[
                    styles.stripeLine,
                    {
                      left: i * 2,
                      opacity: i % 2 === 0 ? 0.4 : 0.1,
                    }
                  ]}
                />
              ))}
            </View>
          )}
          
          {/* Progress portion (filled) - at the bottom */}
          {progressHeight > 0 && (
            <LinearGradient
              colors={['#0065FF51', '#0065FFF0']}
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
              style={[
                styles.progressBar, 
                { height: progressHeight },
                // Add top rounded corners if progress reaches 100%
                dayData.progress >= 100 && {
                  borderTopLeftRadius: 6,
                  borderTopRightRadius: 6,
                }
              ]}
            />
          )}
        </Animated.View>
        
        {/* Day Label */}
        <Text style={[
          styles.dayLabel,
          isHovered && styles.dayLabelHovered
        ]}>
          {dayData.day}
        </Text>
      </Pressable>
    );
  };
  
  
  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.headerSection}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Week's Target</Text>
          <Text style={styles.dateRange}>{dateRange}</Text>
        </View>
        
        <View style={styles.navigationContainer}>
          <TouchableOpacity
            style={[
              styles.navButton,
              isPreviousDisabled && styles.navButtonDisabled
            ]}
            onPress={handlePreviousWeek}
            activeOpacity={isPreviousDisabled ? 1 : 0.7}
            disabled={isPreviousDisabled}>
            <MaterialIcons 
              name="chevron-left" 
              size={24} 
              color={isPreviousDisabled ? "#D1D5DB" : "#6B7280"} 
            />
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.navButton,
              isNextDisabled && styles.navButtonDisabled
            ]}
            onPress={handleNextWeek}
            activeOpacity={isNextDisabled ? 1 : 0.7}
            disabled={isNextDisabled}>
            <MaterialIcons 
              name="chevron-right" 
              size={24} 
              color={isNextDisabled ? "#D1D5DB" : "#6B7280"} 
            />
          </TouchableOpacity>
        </View>
      </View>
      
      <View style={styles.chartSection}>
        {isLoading ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', height: 150 }}>
            <ActivityIndicator size="large" color="#3B82F6" />
            <Text style={{ marginTop: 10, color: '#6B7280' }}>Loading weekly data...</Text>
          </View>
        ) : (
          weekData.map((dayData, index) => renderDailyBar(dayData, index))
        )}
      </View>
    </View>
  );
};

export default WeeksTarget;
