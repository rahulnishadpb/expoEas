import React from 'react';
import { TouchableOpacity, Text, Image, View, StyleSheet } from 'react-native';
import { styles } from './AllFilterStyle.js';

function AllFilter({ iconSection, filterTitle, handleClick, sortFilterLength, className }) {
  return (
    <TouchableOpacity 
      style={[styles.filterComponent, className]} 
      onPress={() => handleClick(true)}
      activeOpacity={0.7}
    >
      <Image
        source={iconSection}
        style={styles.icon}
        resizeMode="contain"
      />
      <Text style={styles.filterText}>{filterTitle}</Text>
      {sortFilterLength ? (
        <View style={styles.badgeNum}>
          <Text style={styles.badgeText}>{sortFilterLength}</Text>
        </View>
      ) : null}
    </TouchableOpacity>
  )
}

export default AllFilter;