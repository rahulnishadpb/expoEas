import React from 'react';
import { View, Text } from 'react-native';
import styles from './BadgeStyle';

const Badge = ({ title, Badgeclass }) => {
  return (
    <View style={styles.blockBadge}>
      <View style={[styles.badge, styles[Badgeclass]]}>
        <Text
          style={styles.badgeText}
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          {title}
        </Text>
      </View>
    </View>
  );
};

export default Badge;
