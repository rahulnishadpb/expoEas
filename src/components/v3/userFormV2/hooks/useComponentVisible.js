/**
 * @author Rahul Nishad
 * @file contain useComponentVisible custom_hook
 * @description React Native compatible version - detects touches outside component
 * @example
 * Inside a React function component, attach ref to the nodeElement and render Overlay when visible:
 * const { ref, isComponentVisible, setIsComponentVisible, Overlay } = useComponentVisible();
 * return (
 *   <>
 *     {isComponentVisible && <Overlay />}
 *     <View ref={ref}>Your component content</View>
 *   </>
 * );
 */
import { useState, useRef } from "react";
import { Pressable, StyleSheet } from "react-native";

export default function useComponentVisible(initialIsVisible = false) {
   const [isComponentVisible, setIsComponentVisible] = useState(initialIsVisible);
   const ref = useRef(null);

   const handlePressOutside = () => {
      // Touch outside the component will trigger state update
      setIsComponentVisible(false);
   };

   // Overlay component that captures touches outside the ref component
   // Should be rendered as a sibling to the component with ref, before it in the render tree
   // The component with ref should have a higher zIndex to appear above the overlay
   const Overlay = () => {
      if (!isComponentVisible) return null;
      
      return (
         <Pressable
            style={styles.overlay}
            onPress={handlePressOutside}
         >
            {/* Empty view to capture touches outside */}
         </Pressable>
      );
   };

   return { ref, isComponentVisible, setIsComponentVisible, Overlay };
}

const styles = StyleSheet.create({
   overlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'transparent',
      zIndex: 998,
   },
});
