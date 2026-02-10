import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import CustomImage from '../../../../common/v2/fields/customImage/CustomImage';

const ActionButton = React.memo(({icon, text, onPress, style}) => {
  return (
    <View style={style.actionButtonContainer}>
      <TouchableOpacity onPress={onPress}>
        <CustomImage
          style={style.downloadAndQueryImg}
          resizeMode="contain"
          source={icon}
        />
        <View style={style.imageRowText}>
          <Text style={style.downloadAndQueryText}>{text}</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}, (prevProps, nextProps) => {
  return (
    prevProps.text === nextProps.text &&
    prevProps.onPress === nextProps.onPress
  );
});

ActionButton.displayName = 'ActionButton';

export default ActionButton;

