import React from 'react';
import {TouchableOpacity} from 'react-native';

const PBTouchableOpacity = props => {
  return (
    <TouchableOpacity
      testID={props.testID}
      accessibilityLabel={props.testID}
      onPress={props.onPress}
      style={props.style}
      pointerEvents={props.pointerEvents}
      activeOpacity={props.activeOpacity}
      onLayout={props.onLayout}
      disabled={props.disabled}>
      {props.children}
    </TouchableOpacity>
  );
};
export {PBTouchableOpacity};
PBTouchableOpacity.defaultProps = {
  activeOpacity: 0.7,
};
