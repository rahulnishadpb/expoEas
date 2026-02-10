import React from 'react';
import { View, Text, Image } from 'react-native';
import styles from './PlanLogoSectionStyle';

function PlanLogoSection({ logoName, imgSrc, className, classNameB }) {
  return (
    <View style={styles.container}>
      <View style={[styles.logoPlanSrc, styles[classNameB]]}>
        <Image 
          source={{ uri: imgSrc }}
          style={styles.logoImage}
          resizeMode="contain"
        />
      </View>
      <Text style={[styles.planLogoTitle, styles[className]]}>{logoName}</Text>
    </View>
  );
}

export default PlanLogoSection