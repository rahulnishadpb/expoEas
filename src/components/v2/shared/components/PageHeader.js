import React from 'react';
import {View, Text, TouchableOpacity, Image, StyleSheet} from 'react-native';
import createStyles from '../../queries/style';
import Icons from '../../../../utilities/IconsV2';
import getColors from '../../../../utilities/Color';

const PageHeader = ({title, subtitle, onBackPress, styleOverrides = {}}) => {
  const style = createStyles();
  const Colors = getColors();

  return (
    <View style={[style.headerContainer, styleOverrides.container]}>
      <View style={[style.headerContent, styleOverrides.content]}>
        {onBackPress && (
          <TouchableOpacity
            onPress={onBackPress}
            style={style.backButton}
            activeOpacity={0.7}>
            <Image
              source={Icons.IC_CLOSE_BLACK}
              style={[style.backIcon, {tintColor: Colors.WHITE}]}
            />
          </TouchableOpacity>
        )}
        <View style={style.titleContainer}>
          <Text style={[style.headerTitle, styleOverrides.title]}>
            {title}
          </Text>
          {subtitle ? <Text style={[style.headerSubtitle, styleOverrides.subtitle]}>
            {subtitle}
          </Text> : null}
        </View>
      </View>
      {styleOverrides.gridPattern && <View style={styleOverrides.gridPattern} />}
    </View>
  );
};

const localStyles = StyleSheet.create({
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 4,
    padding: 4,
  },
  backIcon: {
    width: 16,
    height: 16,
    tintColor: '#FFFFFF',
  },
  subtitleWithArrow: {
    marginLeft: 34,
  },
});

export default PageHeader;
