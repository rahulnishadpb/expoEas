import React from 'react';
import {View, StyleSheet} from 'react-native';
import CustomImage from '../../../../common/v2/fields/customImage/CustomImage';
import Icons from '../../../../utilities/IconsV2';

const AppLogo = ({style, containerStyle}) => {
  return (
    <View style={[styles.logoContainer, containerStyle]}>
      <CustomImage
        source={{
          uri: Icons.IC_PB_NEW_LOGO,
        }}
        style={[styles.logo, style]}
        resizeMode="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  logoContainer: {
    alignItems: 'flex-start',
    marginBottom: 36,
  },
  logo: {
    width: 200,
    height: 80,
  },
});

export default AppLogo;
