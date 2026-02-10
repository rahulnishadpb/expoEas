import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Image} from 'react-native';
import Icons from '../../../../utilities/IconsV2';
import getColors from '../../../../utilities/Color';

const SeeMoreSeeLess = ({isExpanded, onToggle, show}) => {
  const Colors = getColors();

  if (!show) {
    return null;
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={onToggle}
        style={styles.button}
        activeOpacity={0.7}>
        <Text style={[styles.text, {color: Colors.IC_BLUE}]}>
          {isExpanded ? 'See less' : 'See more'}
        </Text>
        <Image
          style={[styles.icon, {tintColor: Colors.IC_BLUE}]}
          source={{
            uri: isExpanded
              ? Icons.IC_UP_BLUE_CHEVRON
              : Icons.IC_DOWN_BLUE_CHEVRON,
          }}
          resizeMode="contain"
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 14,
    fontWeight: '400',
    textDecorationLine: 'underline',
    marginRight: 6,
  },
  icon: {
    width: 12,
    height: 12,
  },
});

export default SeeMoreSeeLess;
