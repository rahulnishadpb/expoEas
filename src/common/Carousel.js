import React, {useRef, useEffect, useState, useCallback} from 'react';
import {FlatList, View, Dimensions} from 'react-native';

const Carousel = ({
  data = [],
  renderItem,
  width,
  height,
  loop = false,
  autoPlay = false,
  autoPlayInterval = 3000,
  scrollAnimationDuration = 1000,
  onSnapToItem,
  onScrollBegin,
  style,
  mode,
  modeConfig,
  defaultIndex = 0,
}) => {
  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(defaultIndex);
  const [isAutoPlaying, setIsAutoPlaying] = useState(autoPlay);
  const intervalRef = useRef(null);
  const screenWidth = Dimensions.get('window').width;
  const itemWidth = width || screenWidth;
  const dataLength = data.length;

  // Map display index to actual data index (for loop mode)
  const getActualIndex = useCallback(
    displayIndex => {
      if (!loop || dataLength === 0) {
        return displayIndex;
      }
      return displayIndex % dataLength;
    },
    [loop, dataLength],
  );

  // Handle auto play
  useEffect(() => {
    if (autoPlay && dataLength > 1 && isAutoPlaying) {
      intervalRef.current = setInterval(() => {
        if (flatListRef.current && dataLength > 0) {
          const actualIndex = getActualIndex(currentIndex);
          const nextActualIndex = loop
            ? (actualIndex + 1) % dataLength
            : actualIndex < dataLength - 1
            ? actualIndex + 1
            : 0;

          if (loop && dataLength > 1) {
            // For loop mode, calculate the display index
            const currentDisplayIndex = currentIndex;
            let nextDisplayIndex;

            if (currentDisplayIndex < dataLength) {
              // In first section, move forward
              nextDisplayIndex = currentDisplayIndex + 1;
            } else if (currentDisplayIndex >= dataLength * 2) {
              // In third section, jump to middle section
              nextDisplayIndex = dataLength + nextActualIndex;
            } else {
              // In middle section, move forward
              nextDisplayIndex = currentDisplayIndex + 1;
              if (nextDisplayIndex >= dataLength * 2) {
                // Reset to middle section start
                nextDisplayIndex = dataLength;
              }
            }

            flatListRef.current.scrollToIndex({
              index: nextDisplayIndex,
              animated: true,
            });
          } else {
            flatListRef.current.scrollToIndex({
              index: nextActualIndex,
              animated: true,
            });
          }
        }
      }, autoPlayInterval);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [
    autoPlay,
    autoPlayInterval,
    currentIndex,
    dataLength,
    loop,
    isAutoPlaying,
    getActualIndex,
  ]);

  // Handle scroll events
  const onViewableItemsChanged = useRef(({viewableItems}) => {
    if (viewableItems.length > 0) {
      const displayIndex = viewableItems[0].index;
      if (displayIndex !== null && displayIndex !== currentIndex) {
        const actualIndex = getActualIndex(displayIndex);
        setCurrentIndex(displayIndex);
        if (onSnapToItem) {
          onSnapToItem(actualIndex);
        }
      }
    }
  }).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  const handleScrollBegin = () => {
    setIsAutoPlaying(false);
    if (onScrollBegin) {
      onScrollBegin();
    }
  };

  const handleScrollEnd = () => {
    if (autoPlay) {
      setIsAutoPlaying(true);
    }
  };

  const getItemLayout = useCallback(
    (_, index) => ({
      length: itemWidth,
      offset: itemWidth * index,
      index,
    }),
    [itemWidth],
  );

  // Handle parallax mode and render items
  const renderItemWithParallax = useCallback(
    ({item, index}) => {
      const actualIndex = getActualIndex(index);
      const actualItem = loop ? data[actualIndex] : item;

      if (mode === 'parallax' && modeConfig) {
        // For parallax mode, calculate distance from current visible item
        const currentActualIndex = getActualIndex(currentIndex);
        const distance = Math.abs(actualIndex - currentActualIndex);
        // Handle wrap-around for loop mode
        const minDistance = Math.min(
          distance,
          dataLength - distance,
        );
        const scale =
          minDistance === 0
            ? 1
            : modeConfig.parallaxAdjacentItemScale || 0.9;
        const opacity = minDistance === 0 ? 1 : 0.7;

        return (
          <View
            style={{
              width: itemWidth,
              height: height,
              transform: [{scale: scale}],
              opacity: opacity,
            }}>
            {renderItem({item: actualItem, index: actualIndex})}
          </View>
        );
      }
      return (
        <View style={{width: itemWidth, height: height}}>
          {renderItem({item: actualItem, index: actualIndex})}
        </View>
      );
    },
    [mode, modeConfig, getActualIndex, currentIndex, dataLength, itemWidth, height, renderItem, loop, data],
  );

  if (!data || dataLength === 0) {
    return null;
  }

  // For loop mode, duplicate items to create infinite scroll effect
  const displayData =
    loop && dataLength > 1 ? [...data, ...data, ...data] : data;
  const initialScrollIndex =
    loop && dataLength > 1 ? dataLength + defaultIndex : defaultIndex;

  return (
    <View style={[{width: itemWidth, height: height}, style]}>
      <FlatList
        ref={flatListRef}
        data={displayData}
        renderItem={renderItemWithParallax}
        keyExtractor={(item, index) => `carousel-item-${index}`}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        snapToInterval={itemWidth}
        decelerationRate="fast"
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        getItemLayout={getItemLayout}
        onScrollBeginDrag={handleScrollBegin}
        onMomentumScrollEnd={handleScrollEnd}
        initialScrollIndex={initialScrollIndex}
        scrollEventThrottle={16}
        removeClippedSubviews={false}
        contentContainerStyle={{paddingRight: 0, marginRight: 0}}
        bounces={false}
        onScrollToIndexFailed={info => {
          // Handle scroll to index failure gracefully
          const wait = new Promise(resolve => setTimeout(resolve, 500));
          wait.then(() => {
            if (flatListRef.current) {
              flatListRef.current.scrollToIndex({
                index: info.index,
                animated: false,
              });
            }
          });
        }}
      />
    </View>
  );
};

export default Carousel;

