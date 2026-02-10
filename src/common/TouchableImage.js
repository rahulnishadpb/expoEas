import React from 'react';
import {Image, Text} from 'react-native';
import PropTypes from 'prop-types';
import {PBTouchableOpacity} from './buttons/PBTouchableButton';
import {BaseStyle} from '../utilities/Style';

/**
 * Touchable Image
 * @param {*} props
 */
const TouchableImage = props => {
  return (
    <PBTouchableOpacity
      testID={props.testID}
      disabled={props.disabled}
      style={props.style}
      onPress={props.onPress}
      {...props}>
      {props.image ? (
        <Image source={props.image} style={props.imageStyle} />
      ) : null}
    </PBTouchableOpacity>
  );
};
/**
 * Default Props
 */
TouchableImage.defaultProps = {
  image: null,
  disabled: false,
};
/**
 * Prop types
 */
TouchableImage.propTypes = {
  style: PropTypes.array,
  disabled: PropTypes.bool,
};

/**
 * TouchableImageOrText
 * @param {*} props
 */
const TouchableImageOrText = props => {
  return (
    <PBTouchableOpacity
      testID={props.testID}
      disabled={props.disabled}
      style={props.style}
      onPress={props.onPress}
      {...props}>
      {props.image ? (
        <Image source={props.image} style={props.imageStyle} />
      ) : (
        <Text style={[BaseStyle.textDisplayGray14, props.textStyle]}>
          {props.text}
        </Text>
      )}
    </PBTouchableOpacity>
  );
};
/**
 * Default Props
 */
TouchableImageOrText.defaultProps = {
  image: null,
  disabled: false,
};
/**
 * Prop types
 */
TouchableImageOrText.propTypes = {
  style: PropTypes.array,
  disabled: PropTypes.bool,
};
export default TouchableImage;
export {TouchableImageOrText};
