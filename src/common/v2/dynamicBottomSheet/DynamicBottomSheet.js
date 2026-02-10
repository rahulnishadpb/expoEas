import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetScrollView,
} from '@gorhom/bottom-sheet';
import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
} from 'react';
import {Easing} from 'react-native-reanimated';

import createStyles from './style';
import { View } from 'react-native';

const DynamicBottomSheet = forwardRef(
  ({children, snapPoints = ['25%', '50%', '85%'], onClose, onChange}, ref) => {
    const bottomSheetRef = useRef(null);
    const styles = useMemo(() => createStyles(), []);
    const snapPointsMemo = useMemo(() => snapPoints, [snapPoints]);

    // Animation configuration for smooth open/close
    const animationConfigs = useMemo(
      () => ({
        duration: 300,
        easing: Easing.out(Easing.cubic),
      }),
      [],
    );

    const handleSheetChanges = useCallback(index => {
      if (index === -1) {
        onClose?.();
      }
      onChange?.(index);
    }, [onClose, onChange]);

    useImperativeHandle(ref, () => ({
      show: () => bottomSheetRef.current?.snapToIndex(1),
      collapse: () => bottomSheetRef.current?.collapse(),
      hide: () => bottomSheetRef.current?.close(),
      snapToIndex: index => bottomSheetRef.current?.snapToIndex(index),
    }));

    return (
      <BottomSheet
        ref={bottomSheetRef}
        index={-1}
        snapPoints={snapPointsMemo}
        enablePanDownToClose={true}
        onChange={handleSheetChanges}
        backgroundStyle={styles.background}
        handleIndicatorStyle={styles.handle}
        containerStyle={{zIndex: 9999, elevation: 20}}
        animateOnMount={true}
        animationConfigs={animationConfigs}
        backdropComponent={props => (
          <BottomSheetBackdrop
            {...props}
            appearsOnIndex={0}
            disappearsOnIndex={-1}
            pressBehavior="close"
            opacity={0.5}
          />
        )}>
        <View edges={['bottom']} style={{flex: 1}}>
          <BottomSheetScrollView
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled">
            {children}
          </BottomSheetScrollView>
        </View>
      </BottomSheet>
    );
  },
);

export default DynamicBottomSheet;
