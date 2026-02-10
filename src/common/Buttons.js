import React from 'react';
import {Image, Text} from 'react-native';
import PropTypes from 'prop-types';
import CommonStyles from './Common.styles';
import {PBTouchableOpacity} from './buttons/PBTouchableButton';

/**
 * Button with icon
 * @param {*} props
 */
const ButtonWithStaticIcon = props => {
  return (
    <PBTouchableOpacity
      disabled={props.disabled}
      activeOpacity={props.activeOpacity}
      testID={props.testID}
      style={[
        CommonStyles.button,
        props.style,
        {opacity: props.disabled ? 0.6 : 1},
      ]}
      onPress={props.onPress}>
      {props.icon ? (
        <Image
          source={props.icon}
          style={[CommonStyles.marginRight8, props.iconStyle]}
        />
      ) : null}
      <Text style={props.textStyle}>{props.text}</Text>
    </PBTouchableOpacity>
  );
};
ButtonWithStaticIcon.defaultProps = {
  text: '',
  icon: null,
  disabled: false,
};

/**
 * Prop types
 */
ButtonWithStaticIcon.propTypes = {
  icon: PropTypes.number,
  text: PropTypes.string,
  style: PropTypes.array,
  textStyle: PropTypes.array,
  onPress: PropTypes.func,
};

/**
 * Button with icon
 * @param {*} props
 */
const ButtonWithTextOrIcon = props => {
  return (
    <PBTouchableOpacity
      testID={props.testID}
      disabled={props.disabled}
      style={[
        CommonStyles.rowButton,
        props.style,
        // eslint-disable-next-line react-native/no-inline-styles
        {opacity: props.disabled ? 0.5 : 1},
      ]}
      onPress={props.onPress}>
      {props.icon ? (
        <Image
          source={{uri: props.icon}}
          style={[CommonStyles.imageItem, props.imageStyle]}
        />
      ) : (
        <Text style={props.textStyle}>{props.text}</Text>
      )}
    </PBTouchableOpacity>
  );
};
ButtonWithTextOrIcon.defaultProps = {
  text: '',
  icon: null,
  disabled: false,
};

/**
 * Prop types
 */
ButtonWithTextOrIcon.propTypes = {
  icon: PropTypes.string,
  text: PropTypes.string,
  style: PropTypes.array,
  textStyle: PropTypes.array,
  onPress: PropTypes.func,
};
export {ButtonWithStaticIcon, ButtonWithTextOrIcon};
