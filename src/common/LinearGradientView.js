import React from 'react';
import LinearGradient from 'react-native-linear-gradient';

/**
 * Linear gradient view
 * @param {*} props
 */
const LinearGradientView = props => {
  return (
    <LinearGradient colors={props.colors} style={[props.style]}>
      {props.children}
    </LinearGradient>
  );
};
export default LinearGradientView;
