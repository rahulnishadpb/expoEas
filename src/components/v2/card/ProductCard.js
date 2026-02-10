import React, {useMemo} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import {useSelector} from 'react-redux';
import CustomImage from '../../../common/v2/fields/customImage/CustomImage';
import createStyles from './ProductCardStyle';

const ProductCard = ({
  onPress = () => {},
  cardInfo = {},
  getValue = value => value,
  cardWidth,
  cardHeight,
}) => {
  const style = useMemo(() => createStyles(cardWidth, cardHeight), [cardWidth, cardHeight]);
  const {imageUrl, darkImageUrl, label} = cardInfo;

  // Get the current image URL based on dark mode
  const currentImageUrl = useMemo(() => {
    return imageUrl;
  }, [imageUrl]);

  const handlePress = () => {
    if (label !== '') {
      onPress(cardInfo);
      getValue({pbProductId: cardInfo.pbProductId});
    }
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.8}
      style={style.cardWrapper}>
      <View style={style.card}>
        {cardInfo.message && (
          <View style={style.discountBanner}>
            <Text style={style.discountText}>{cardInfo.message || ''}</Text>
          </View>
        )}
        <View
          style={
            cardInfo.message && cardInfo.message !== ''
              ? style.iconContainerWithBanner
              : style.iconContainer
          }>
          {currentImageUrl && (
            <CustomImage
              key={currentImageUrl}
              resizeMode="contain"
              style={style.cardIcon}
              source={{
                uri: currentImageUrl,
              }}
            />
          )}
        </View>
      </View>
      <View style={style.textContainer}>
        <Text style={style.productName} numberOfLines={3}>
          {cardInfo.label}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default ProductCard;
