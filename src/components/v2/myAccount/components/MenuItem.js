import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import CustomImage from '../../../../common/v2/fields/customImage/CustomImage';
import Icons from '../../../../utilities/IconsV2';
import getColors from '../../../../utilities/Color';
import styles from '../MyAccountStyle';

const Colors = getColors();

const MenuItem = ({item, onPress}) => (
  <TouchableOpacity style={styles.menuItem} onPress={() => onPress(item.path)}>
    <View style={styles.menuItemLeft}>
      <CustomImage style={styles.menuIcon} source={{uri: item.icon}} />
      <View style={styles.menuTextContainer}>
        <Text style={styles.menuLabel}>{item.label}</Text>
        <Text style={styles.menuDescription}>{item.description}</Text>
      </View>
    </View>
    <CustomImage
      style={styles.menuArrow}
      source={{uri: Icons.IC_ARROW_FORWORD_OUTLINE}}
      fill={Colors.IC_BLUE}
    />
  </TouchableOpacity>
);

export default React.memo(MenuItem);

