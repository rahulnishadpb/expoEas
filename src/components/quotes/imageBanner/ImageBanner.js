import React from 'react';
import { View, Image, TouchableOpacity, Linking, Alert } from 'react-native';
import styles from './ImageBannerStyle';
import { CAR_BANNER_IMAGE } from '../../../utilities/QuoteUtils';

const ImageBanner = ({ 
  imgUrl = CAR_BANNER_IMAGE.img, 
  alt = "Car Insurance Banner", 
  link = CAR_BANNER_IMAGE.link, 
  style = {},
  mwebUrl = CAR_BANNER_IMAGE.mwebImg
}) => {

  const imageUrl = mwebUrl;
  
  const handlePress = async () => {
    if (link) {
      try {
        const supported = await Linking.canOpenURL(link);
        if (supported) {
          await Linking.openURL(link);
        } else {
          Alert.alert('Error', 'Cannot open this link');
        }
      } catch (error) {
        Alert.alert('Error', 'Failed to open link');
      }
    }
  };

  return (
    <View style={[styles.container, style]}>
      <View style={styles.wrapper}>
        {link ? (
          <TouchableOpacity 
            onPress={handlePress}
            style={styles.linkContainer}
            activeOpacity={0.8}
          >
            <Image 
              source={{ uri: imageUrl }} 
              style={styles.image}
              resizeMode="cover"
            />
          </TouchableOpacity>
        ) : (
          <Image 
            source={{ uri: imageUrl }} 
            style={styles.image}
            resizeMode="cover"
          />
        )}
      </View>
    </View>
  );
};

export default ImageBanner;
