import React, { useEffect, useRef } from "react";
import { View, Animated, StyleSheet, Easing } from "react-native";
import { styles } from "./style";

const Loading = ({ className = "", type, style }) => {
   if (type === "menu") {
      return <MenuLoader className={className} style={style} />;
   }
   return <DotsLoader className={className} style={style} />;
};

export default Loading;

// Dots Loader Component
function DotsLoader({ className = "", style }) {
   const dot1 = useRef(new Animated.Value(0)).current;
   const dot2 = useRef(new Animated.Value(0)).current;
   const dot3 = useRef(new Animated.Value(0)).current;

   useEffect(() => {
      // Animation sequence matching CSS: 20%, 40%, 60%, 80% keyframes (slower)
      const createDotAnimation = (dot, startDelay) => {
         return Animated.loop(
            Animated.sequence([
               Animated.delay(startDelay),
               // 0-20%: Move up
               Animated.timing(dot, {
                  toValue: 1,
                  duration: 250,
                  easing: Easing.ease,
                  useNativeDriver: true,
               }),
               // 20-40%: Stay up, then move down
               Animated.timing(dot, {
                  toValue: 0,
                  duration: 250,
                  easing: Easing.ease,
                  useNativeDriver: true,
               }),
               // 40-60%: Stay down
               Animated.delay(250),
               // 60-80%: Move up
               Animated.timing(dot, {
                  toValue: 1,
                  duration: 250,
                  easing: Easing.ease,
                  useNativeDriver: true,
               }),
               // 80-100%: Move down
               Animated.timing(dot, {
                  toValue: 0,
                  duration: 250,
                  easing: Easing.ease,
                  useNativeDriver: true,
               }),
            ])
         );
      };

      const animations = [
         createDotAnimation(dot1, 0),
         createDotAnimation(dot2, 250),
         createDotAnimation(dot3, 500),
      ];

      Animated.parallel(animations).start();
   }, [dot1, dot2, dot3]);

   const getContainerStyle = () => {
      const containerStyles = [];
      
      // Map className to styles
      if (className.includes("loader--form")) {
         containerStyles.push(styles.loaderForm);
      } else if (className.includes("loader--dots-container")) {
         containerStyles.push(styles.loaderDotsContainer);
      } else if (className.includes("select--loader")) {
         containerStyles.push(styles.selectLoader);
      } else if (className.includes("header--loader")) {
         containerStyles.push(styles.headerLoader);
      }
      
      // Handle specific class combinations
      if (className.includes("cls--opt-isModified")) {
         containerStyles.push(styles.optIsModified);
      }
      if (className.includes("cls--opt-registrationYear")) {
         containerStyles.push(styles.optRegistrationYear);
      }
      if (className.includes("cls--opt-makeId")) {
         containerStyles.push(styles.optMakeId);
      }

      if (style) {
         containerStyles.push(style);
      }

      return containerStyles.length > 0 ? containerStyles : [styles.loaderDotsContainer];
   };

   const getDotsStyle = () => {
      const dotsStyles = [styles.loaderDots];
      
      if (className.includes("small--dot")) {
         dotsStyles.push(styles.smallDotDots);
      }
      if (className.includes("select--loader")) {
         dotsStyles.push(styles.selectLoaderDots);
      }

      return dotsStyles;
   };

   const getDotSize = () => {
      if (className.includes("small--dot")) {
         return 8;
      }
      if (className.includes("select--loader")) {
         return 7.4;
      }
      return 13.4;
   };

   const dotSize = getDotSize();
   const translateDistance = dotSize;

   const dot1TranslateY = dot1.interpolate({
      inputRange: [0, 1],
      outputRange: [0, -translateDistance],
   });

   const dot2TranslateY = dot2.interpolate({
      inputRange: [0, 1],
      outputRange: [0, -translateDistance],
   });

   const dot3TranslateY = dot3.interpolate({
      inputRange: [0, 1],
      outputRange: [0, -translateDistance],
   });

   return (
      <View style={getContainerStyle()}>
         <View style={getDotsStyle()}>
            <Animated.View
               style={[
                  styles.dot,
                  { width: dotSize, height: dotSize, borderRadius: dotSize / 2 },
                  {
                     transform: [{ translateY: dot1TranslateY }],
                  },
               ]}
            />
            <Animated.View
               style={[
                  styles.dot,
                  { width: dotSize, height: dotSize, borderRadius: dotSize / 2 },
                  {
                     transform: [{ translateY: dot2TranslateY }],
                  },
               ]}
            />
            <Animated.View
               style={[
                  styles.dot,
                  { width: dotSize, height: dotSize, borderRadius: dotSize / 2 },
                  {
                     transform: [{ translateY: dot3TranslateY }],
                  },
               ]}
            />
         </View>
      </View>
   );
}

// Menu Loader Component
function MenuLoader({ className = "", style }) {
   const bg1Y = useRef(new Animated.Value(0)).current;
   const bg2Y = useRef(new Animated.Value(0)).current;
   const dotY = useRef(new Animated.Value(0)).current;
   const dotX = useRef(new Animated.Value(-16)).current;
   const circleX = useRef(new Animated.Value(0)).current;

   useEffect(() => {
      // Background dots animation (l6-0 keyframes)
      const bg1Animation = Animated.loop(
         Animated.sequence([
            Animated.timing(bg1Y, {
               toValue: 0,
               duration: 450,
               easing: Easing.linear,
               useNativeDriver: false,
            }),
            Animated.timing(bg1Y, {
               toValue: 100,
               duration: 30,
               easing: Easing.linear,
               useNativeDriver: false,
            }),
            Animated.timing(bg1Y, {
               toValue: 0,
               duration: 330,
               easing: Easing.linear,
               useNativeDriver: false,
            }),
            Animated.timing(bg1Y, {
               toValue: 0,
               duration: 540,
               easing: Easing.linear,
               useNativeDriver: false,
            }),
         ])
      );

      const bg2Animation = Animated.loop(
         Animated.sequence([
            Animated.timing(bg2Y, {
               toValue: 0,
               duration: 990,
               easing: Easing.linear,
               useNativeDriver: false,
            }),
            Animated.timing(bg2Y, {
               toValue: 100,
               duration: 30,
               easing: Easing.linear,
               useNativeDriver: false,
            }),
            Animated.timing(bg2Y, {
               toValue: 0,
               duration: 330,
               easing: Easing.linear,
               useNativeDriver: false,
            }),
         ])
      );

      // Dot animation (l6-1 keyframes)
      const dotAnimation = Animated.loop(
         Animated.sequence([
            Animated.parallel([
               Animated.timing(dotY, {
                  toValue: 0,
                  duration: 1215,
                  easing: Easing.linear,
                  useNativeDriver: false,
               }),
               Animated.timing(dotX, {
                  toValue: -16,
                  duration: 1215,
                  easing: Easing.linear,
                  useNativeDriver: false,
               }),
            ]),
            Animated.parallel([
               Animated.timing(dotY, {
                  toValue: 15,
                  duration: 75,
                  easing: Easing.linear,
                  useNativeDriver: false,
               }),
               Animated.timing(dotX, {
                  toValue: 24,
                  duration: 75,
                  easing: Easing.linear,
                  useNativeDriver: false,
               }),
            ]),
            Animated.timing(dotX, {
               toValue: -16,
               duration: 60,
               easing: Easing.linear,
               useNativeDriver: false,
            }),
         ])
      );

      // Circle animation (l6-3 keyframes)
      const circleAnimation = Animated.loop(
         Animated.sequence([
            Animated.timing(circleX, {
               toValue: 0,
               duration: 1200,
               easing: Easing.linear,
               useNativeDriver: true,
            }),
            Animated.timing(circleX, {
               toValue: 26,
               duration: 150,
               easing: Easing.linear,
               useNativeDriver: true,
            }),
            Animated.timing(circleX, {
               toValue: 0,
               duration: 150,
               easing: Easing.linear,
               useNativeDriver: true,
            }),
         ])
      );

      bg1Animation.start();
      bg2Animation.start();
      dotAnimation.start();
      circleAnimation.start();
   }, [bg1Y, bg2Y, dotY, dotX, circleX]);

   const bg1Position = bg1Y.interpolate({
      inputRange: [0, 100],
      outputRange: [0, 12],
   });

   const bg2Position = bg2Y.interpolate({
      inputRange: [0, 100],
      outputRange: [6, 12],
   });

   const containerStyles = [styles.loaderMenuContainer];
   if (style) {
      containerStyles.push(style);
   }

   return (
      <View style={containerStyles}>
         <View style={styles.loaderMenu}>
            {/* Background dots */}
            <Animated.View
               style={[
                  styles.loaderMenuBg,
                  {
                     left: 0,
                     top: bg1Position,
                  },
               ]}
            />
            <Animated.View
               style={[
                  styles.loaderMenuBg,
                  {
                     left: 16,
                     top: bg2Position,
                  },
               ]}
            />
            {/* Moving dot */}
            <Animated.View
               style={[
                  styles.loaderMenuDot,
                  {
                     left: dotX,
                     top: dotY,
                  },
               ]}
            />
            {/* Circle */}
            <Animated.View
               style={[
                  styles.loaderMenuCircle,
                  {
                     transform: [{ translateX: circleX }],
                  },
               ]}
            />
         </View>
      </View>
   );
}
