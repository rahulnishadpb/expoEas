import React from 'react';
import {View, Text, Image, TouchableOpacity, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Icons from '../../../utilities/IconsV2';
import getColors from '../../../utilities/Color';

const HeaderBackAndTitle = ({
  title,
  onBackPress,
  tintColor,
  titleStyle,
  containerStyle,
}) => {
  const navigation = useNavigation();
  const Colors = getColors();

  const handleBack = () => {
    if (onBackPress) {
      onBackPress();
    } else {
      navigation.goBack();
    }
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <TouchableOpacity
        onPress={handleBack}
        hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
        activeOpacity={0.7}>
        <Image
          source={Icons.IC_CLOSE_BLACK}
          style={[styles.backIcon, {tintColor: Colors.IC_BLUE}]}
        />
      </TouchableOpacity>
      <Text style={[styles.title, {color: Colors.IC_BLUE}, titleStyle]}>
        {title}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backIcon: {
    width: 26,
    height: 26,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 8,
  },
});

export default HeaderBackAndTitle;

