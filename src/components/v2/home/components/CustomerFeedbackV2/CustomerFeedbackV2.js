import React, {useMemo, useCallback, useRef, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  Dimensions,
  Animated,
  TouchableOpacity,
} from 'react-native';
import {SvgUri} from 'react-native-svg';
import StarRating from '../../../reviewContainer/starRating/StarRating';
import createStyles from './CustomerFeedbackV2Style';
import Strings from '../../../../../utilities/Strings';

const {width: SCREEN_WIDTH} = Dimensions.get('window');

const CustomerFeedbackV2 = props => {
  const {rating = 4.6, reviews = []} = props;
  // Limit to top 5 reviews maximum
  const limitedReviews = reviews.slice(0, 5);
  const style = useMemo(() => createStyles(), []);
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);
  const cardWidth = SCREEN_WIDTH - 40; // Compact width with margins
  const cardSpacing = 8; // Reduced spacing between cards
  const scrollX = useRef(new Animated.Value(0)).current;
  const scaleAnims = useRef({}).current;

  // Initialize scale animations for each card
  limitedReviews.forEach((_, index) => {
    if (!scaleAnims[index]) {
      scaleAnims[index] = new Animated.Value(1);
    }
  });

  const renderReviewItem = useCallback(
    ({item, index}) => {
      const scaleAnim = scaleAnims[index] || new Animated.Value(1);
      if (!scaleAnims[index]) {
        scaleAnims[index] = scaleAnim;
      }

      const cardTotalWidth = cardWidth + cardSpacing;
      const inputRange = [
        (index - 1) * cardTotalWidth,
        index * cardTotalWidth,
        (index + 1) * cardTotalWidth,
      ];

      const scale = scrollX.interpolate({
        inputRange,
        outputRange: [0.9, 1.05, 0.9],
        extrapolate: 'clamp',
      });

      const handlePressIn = () => {
        Animated.spring(scaleAnim, {
          toValue: 1.1,
          useNativeDriver: true,
          tension: 300,
          friction: 10,
        }).start();
      };

      const handlePressOut = () => {
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
          tension: 300,
          friction: 10,
        }).start();
      };

      return (
        <TouchableOpacity
          activeOpacity={1}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          style={[style.reviewCardWrapper, {width: cardWidth}]}>
          <Animated.View
            style={[
              {
                transform: [{scale: Animated.multiply(scale, scaleAnim)}],
              },
            ]}>
            {/* Profile Picture */}
            {item?.imageUrl && (
              <View style={style.profileContainer}>
                <View style={style.profileImageBorder}>
                  {item.imageUrl.includes('svg') ? (
                    <SvgUri {...style.profileImage} uri={item.imageUrl} />
                  ) : (
                    <Image
                      resizeMode="cover"
                      style={style.profileImage}
                      source={{uri: item.imageUrl}}
                    />
                  )}
                </View>
              </View>
            )}

            {/* Review Card */}
            <View style={style.reviewCard}>
              {/* Large Quotation Mark */}
              <View style={style.quotationMark}>
                <View style={style.quotationImageWrapper}>
                  <SvgUri
                    width={28}
                    height={23}
                    uri="https://cdn.policybazaar.ae/pbuae/images/icon-ques-mobile-app.svg"
                  />
                </View>
              </View>

              {/* Content Container */}
              <View style={style.contentContainer}>
                {/* Review Text */}
                <Text style={style.reviewText} numberOfLines={6}>
                  {item?.desc ||
                    item?.review ||
                    item?.text ||
                    item?.description ||
                    ''}
                </Text>

                {/* Reviewer Name */}
                {(item?.name || item?.reviewerName) && (
                  <Text style={style.reviewerName} numberOfLines={1}>
                    {item.name || item.reviewerName}
                  </Text>
                )}
              </View>
            </View>
          </Animated.View>
        </TouchableOpacity>
      );
    },
    [style, cardWidth, scrollX, scaleAnims],
  );

  const onViewableItemsChanged = useCallback(({viewableItems}) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index || 0);
    }
  }, []);

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  const keyExtractor = useCallback((item, index) => {
    return `review-${item.key || item.id || index}`;
  }, []);

  const getItemLayout = useCallback(
    (data, index) => {
      return {
        length: cardWidth + cardSpacing,
        offset: (cardWidth + cardSpacing) * index,
        index,
      };
    },
    [cardWidth, cardSpacing],
  );

  if (!limitedReviews || limitedReviews.length === 0) {
    return null;
  }

  const displayRating = rating || 4.6;

  return (
    <View style={style.container}>
      {/* Header Section */}
      <View style={style.headerSection}>
        <Text style={style.title}>{Strings.TRUSTED_BY_1_5_MILLION_USERS}</Text>

        {/* Rating Section */}
        <View style={style.ratingContainer}>
          <SvgUri
            {...style.googleIcon}
            uri={
              'https://cdn.policybazaar.ae/pbuae/images/google-icon-small.svg'
            }
          />
          <View style={style.ratingSection}>
            <Text style={style.ratingCurrent}>{displayRating}</Text>
            <Text style={style.ratingTotal}>/5.0</Text>
          </View>
          <StarRating rating={displayRating} />
        </View>
      </View>

      {/* Reviews Carousel */}
      <FlatList
        ref={flatListRef}
        data={limitedReviews}
        renderItem={renderReviewItem}
        keyExtractor={keyExtractor}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={style.listContainer}
        removeClippedSubviews={false}
        maxToRenderPerBatch={3}
        windowSize={5}
        initialNumToRender={3}
        getItemLayout={getItemLayout}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        onScroll={Animated.event(
          [{nativeEvent: {contentOffset: {x: scrollX}}}],
          {useNativeDriver: false},
        )}
        scrollEventThrottle={16}
        decelerationRate="fast"
        snapToInterval={cardWidth + cardSpacing}
        snapToAlignment="center"
      />

      {/* Pagination Dots */}
      {limitedReviews.length > 1 && (
        <View style={style.paginationContainer}>
          {limitedReviews.map((_, index) => (
            <View
              key={index}
              style={[
                style.paginationDot,
                index === currentIndex && style.paginationDotActive,
              ]}
            />
          ))}
        </View>
      )}
    </View>
  );
};

export default React.memo(CustomerFeedbackV2);
