import React, { useMemo, useEffect, useRef } from "react";
import { View, Text, Animated, Easing } from "react-native";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import { getActiveScreen, isConstraintFulfill_v2 } from "../../utils/formHelpers";
import useUserFormContext from "../../hooks/useUserFormContext";
import useUserFormStaticContext from "../../hooks/useUserFormStaticContext";
import { styles } from "./style";

// Custom Dotted Line Component
const DottedLine = ({ style, color = "#B9C6E5", dotSize = 2, gap = 2 }) => {
   // Calculate number of dots based on typical connector line width (approximately 80% of container)
   // Using a reasonable number of dots for the connector line
   const numberOfDots = 20;
   
   return (
      <View style={[styles.dottedLineContainer, style]}>
         {Array.from({ length: numberOfDots }).map((_, index) => (
            <View
               key={index}
               style={[
                  styles.dottedLineDot,
                  {
                     width: dotSize,
                     height: dotSize,
                     backgroundColor: color,
                     marginRight: index < numberOfDots - 1 ? gap : 0, // No margin on last dot
                  },
               ]}
            />
         ))}
      </View>
   );
};

const ProgressBar = () => {
   const { state = {} } = useUserFormContext();
   const { steps, activeScreenIdx, activeFormIdx } = state;
   const { isMobile, isCar } = useUserFormStaticContext();
   const activeScreen = getActiveScreen(state) || {};

   const _steps = useMemo(() => {
      return steps.length > 0 && activeScreen.stepNo
         ? steps.filter(
              ({ constraints }) => !constraints || isConstraintFulfill_v2({ constraints }, state)
           )
         : [];
   }, [activeFormIdx, activeScreenIdx]);

   function getStepTitleStyle(stepNo) {
      if (stepNo === activeScreen.stepNo) {
         return [styles.progressBarTitle, styles.activeTitleText];
      } else if (stepNo < activeScreen.stepNo) {
         return [styles.progressBarTitle, styles.activeSuccessTitleText];
      } else {
         return [styles.progressBarTitle, styles.deActiveTitleText];
      }
   }

   // Animated Step Circle Component
   const AnimatedStepCircle = ({ stepNo, isActive, isCompleted, stepNumber }) => {
      const rippleAnim = useRef(new Animated.Value(0)).current;
      const rippleOpacity = useRef(new Animated.Value(0.6)).current;

      useEffect(() => {
         if (isActive) {
            // Ripple effect animation (matching CSS)
            const ripple = Animated.loop(
               Animated.sequence([
                  Animated.parallel([
                     Animated.timing(rippleAnim, {
                        toValue: 1,
                        duration: 1500,
                        easing: Easing.linear,
                        useNativeDriver: true,
                     }),
                     Animated.timing(rippleOpacity, {
                        toValue: 0,
                        duration: 1500,
                        easing: Easing.linear,
                        useNativeDriver: true,
                     }),
                  ]),
                  Animated.parallel([
                     Animated.timing(rippleAnim, {
                        toValue: 0,
                        duration: 0,
                        useNativeDriver: true,
                     }),
                     Animated.timing(rippleOpacity, {
                        toValue: 0.6,
                        duration: 0,
                        useNativeDriver: true,
                     }),
                  ]),
               ])
            );
            ripple.start();
            return () => ripple.stop();
         } else {
            rippleAnim.setValue(0);
            rippleOpacity.setValue(0.8);
         }
      }, [isActive]);

      const rippleScale = rippleAnim.interpolate({
         inputRange: [0, 1],
         outputRange: [1, 1.8],
      });

      const circleStyle = [
         styles.stepCircle,
         isActive && styles.stepCircleActive,
         isCompleted && styles.stepCircleCompleted,
         !isActive && !isCompleted && styles.stepCircleInactive,
      ];

      const textStyle = [
         styles.stepCircleText,
         isActive && styles.stepCircleTextActive,
         isCompleted && styles.stepCircleTextCompleted,
         !isActive && !isCompleted && styles.stepCircleTextInactive,
      ];

      return (
         <View style={styles.circleContainer}>
            {isActive && (
               <Animated.View
                  style={[
                     styles.rippleEffect,
                     {
                        transform: [{ scale: rippleScale }],
                        opacity: rippleOpacity,
                     },
                  ]}
               />
            )}
            <View style={circleStyle}>
               {isCompleted ? (
                  <MaterialIcons name="check" size={20} color="#00BA44" />
               ) : (
                  <Text style={textStyle} numberOfLines={1} adjustsFontSizeToFit>
                     {stepNumber}
                  </Text>
               )}
            </View>
         </View>
      );
   };

   // check if steps are empty
   if (steps.length == 0 || !activeScreen.stepNo || (!isMobile && isCar) || (activeScreenIdx === 0 && activeFormIdx === 0)) return null;

   return (
      <View style={styles.progressBar}>
         {_steps.map(({ stepLabel, stepNo }, idx) => {
            const isActive = stepNo === activeScreen.stepNo;
            const isCompleted = stepNo < activeScreen.stepNo;
            const isLast = idx === _steps.length - 1;
            
            // Check next step status for connector line
            const nextStep = !isLast ? _steps[idx + 1] : null;
            const nextStepIsActive = nextStep ? nextStep.stepNo === activeScreen.stepNo : false;
            const nextStepIsCompleted = nextStep ? nextStep.stepNo < activeScreen.stepNo : false;
            
            // Show solid line if current step is completed/active OR next step is completed/active
            // Show dotted line if both current and next steps are inactive
            const shouldShowSolidLine = (isCompleted || isActive) || (nextStepIsCompleted || nextStepIsActive);
            
            // Connector line should be green only if current step is completed
            const isConnectorCompleted = isCompleted;
            
            return (
               <React.Fragment key={stepNo}>
                  <View style={styles.stepContainer}>
                     <View style={styles.stepCircleWrapper}>
                        <AnimatedStepCircle 
                           stepNo={stepNo}
                           isActive={isActive}
                           isCompleted={isCompleted}
                           stepNumber={idx + 1}
                        />
                     </View>
                     {!isLast && (
                        <View style={styles.connectorContainer}>
                           {shouldShowSolidLine ? (
                              <View style={[
                                 styles.connectorLine, 
                                 styles.connectorLineSolid,
                                 isConnectorCompleted && styles.connectorLineCompleted
                              ]} />
                           ) : (
                              <DottedLine style={styles.connectorLine} />
                           )}
                        </View>
                     )}
                     <Text style={getStepTitleStyle(stepNo)}>{stepLabel}</Text>
                  </View>
               </React.Fragment>
            );
         })}
      </View>
   );
};

export default ProgressBar;
