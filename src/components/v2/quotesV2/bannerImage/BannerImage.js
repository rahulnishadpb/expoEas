import React, { useState, useEffect } from 'react';
import { View, Image, Platform } from 'react-native';
import { SvgUri } from 'react-native-svg';

const BannerImage = ({ uri }) => {
  const [aspectRatio, setAspectRatio] = useState(1); // default
  const isSvg = uri?.endsWith('.svg');

  useEffect(() => {
    if (uri && !isSvg) {
      Image.getSize(
        uri,
        (width, height) => {
          setAspectRatio(width / height);
        },
        (error) => {
          console.warn('Failed to get image size', error);
        }
      );
    }
  }, [uri]);

  return (
    <View
      style={{
        borderRadius: 10,
        overflow: 'hidden'
      }}
    >
      {isSvg ? (
        <SvgUri
          uri={uri}
          width="100%"
          height="100%"
          style={{ aspectRatio }}
        />
      ) : (
        <Image
          source={{ uri }}
          resizeMode="contain"
          style={{
            width: '100%',
            aspectRatio,
          }}
        />
      )}
    </View>
  );
};

export default BannerImage;
