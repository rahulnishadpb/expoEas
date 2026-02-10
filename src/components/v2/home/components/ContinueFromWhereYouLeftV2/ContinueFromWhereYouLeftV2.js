import React, {useMemo, useCallback, useState, useEffect} from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import LinearGradientView from '../../../../../common/LinearGradientView';
import {AnalyticsManagerV2} from '../../../../../config/analytics/AnalyticsManagerV2';
import AppNav from '../../../../../config/AppNav';
import ContinueCard from '../../../card/ContinueCard';
import URLUtils from '../../../../../utilities/URLUtils';
import StorageKeys from '../../../../../utilities/keys/StorageKeys';
import StorageUtils from '../../../../../utilities/StorageUtils';
import {
  getCardGradientColors,
  getCardBackgroundColor,
} from '../../../../../utilities/GradientColors';
import createStyles from './ContinueFromWhereYouLeftV2Style';

// Calculate progress percentage based on URL stage
const getProgressPercentageFromUrl = url => {
  if (!url) {
    return 20;
  }
  const lowerUrl = url.toLowerCase();

  if (lowerUrl.includes('checkout')) {
    return 90;
  } else if (lowerUrl.includes('proposal')) {
    return 60;
  } else if (lowerUrl.includes('quotes') || lowerUrl.includes('quote')) {
    return 30;
  } else if (lowerUrl.includes('prequote') || lowerUrl.includes('pre-quote')) {
    return 20;
  }
  return 20; // Default to prequote stage
};

const ContinueFromWhereYouLeftV2 = props => {
  const {
    label,
    recentData,
    filteredHandleRecentSearch,
    bottomSheetRef,
    isLoading = false,
  } = props;
  const navigator = useNavigation();
  const style = useMemo(() => createStyles(), []);
  const [currentPage, setCurrentPage] = useState(1);
  const screenWidth = Dimensions.get('window').width;

  // Calculate card width with margins (card width 199 + 2% margin on right)
  const cardWidth = 230; // Total width including margins
  const cardSpacing = screenWidth * 0.02; // 2% margin
  const totalCardWidth = cardWidth + cardSpacing;

  // Helper function to calculate progress percentage based on URL
  const getProgressPercentageFromUrl = url => {
    if (!url) return 20;
    const lowerUrl = url.toLowerCase();
    if (lowerUrl.includes('checkout')) return 90;
    if (lowerUrl.includes('proposal')) return 60;
    if (lowerUrl.includes('quote')) return 30;
    return 20; // Default for prequote or unknown
  };

  // Map recentData to ContinueCard format
  const mappedData = useMemo(() => {
    if (!recentData || recentData.length === 0) {
      return [];
    }
    return recentData.map((item, index) => {
      const {count, items} = item;
      const firstItem = items[0] || {};
      const countryProductId = firstItem.countryProductId;
      // Get product-specific gradient colors from CARD_GRADIENTS
      const gradientColors = getCardGradientColors(countryProductId);
      // Get background color based on product type or index
      const backgroundColor = getCardBackgroundColor(countryProductId, index);
      // Calculate progress percentage based on URL
      const progressPercentage = getProgressPercentageFromUrl(firstItem.url);

      return {
        id: countryProductId || index,
        title: firstItem.productName || '',
        subtitle: firstItem.text || '',
        renewalDate: firstItem.subText || '',
        progressPercentage: getProgressPercentageFromUrl(firstItem.url),
        buttonText: count > 1 ? 'View All' : 'Buy Now',
        buttonStatus: 'active',
        iconUrl: firstItem.icon || '',
        iconBackgroundColor: '#ffffff',
        backgroundColor, // Add background color for card
        backgroundImage:
          'https://cdn.policybazaar.ae/pbuae/images/continuecard2-mobile-app.png',
        gradientColors, // Add product-specific gradient colors (border and background)
        // Store original data for navigation
        _originalData: {
          countryProductId,
          url: firstItem.url,
          count,
        },
      };
    });
  }, [recentData]);

  const onRecentCardPressHandler = useCallback(
    url => {
      URLUtils.validateDeepLinkingRedirection(
        navigator,
        AppNav,
        url,
        false,
        true,
      );
      AnalyticsManagerV2()
        .then(res => {
          res.RecentSearchView({
            utm_source: 'NA',
            utm_medium: 'NA',
            utm_campaign: 'NA',
          });
        })
        .catch(err => {
          console.log(
            err,
            'err at RecentSearchView in ContinueFromWhereYouLeftV2.js',
          );
        });
    },
    [navigator],
  );

  const renderItem = useCallback(
    ({item, index}) => {
      const {_originalData} = item;
      const {countryProductId, url, count} = _originalData || {};
      const isLastItem = index === mappedData.length - 1;
      const isActive = index === currentPage - 1;

      return (
        <View style={[style.cardWrapper, isLastItem && style.cardWrapperLast]}>
          <ContinueCard
            cardInfo={item}
            isActive={isActive}
            onPress={() => {
              if (countryProductId) {
                StorageUtils.saveDataToStorage(
                  StorageKeys.COUNTRYPRODUCT_ID,
                  countryProductId,
                );
                if (count > 1) {
                  bottomSheetRef?.current?.show();
                  filteredHandleRecentSearch(countryProductId);
                } else {
                  onRecentCardPressHandler(url);
                }
              }
            }}
          />
        </View>
      );
    },
    [
      style,
      filteredHandleRecentSearch,
      onRecentCardPressHandler,
      bottomSheetRef,
      mappedData.length,
      currentPage,
    ],
  );

  const keyExtractor = useCallback((item, index) => {
    return `continue-${item.id || item.productId || index}`;
  }, []);

  const getItemLayout = useCallback(
    (data, index) => {
      return {
        length: totalCardWidth,
        offset: totalCardWidth * index,
        index,
      };
    },
    [totalCardWidth],
  );

  // Handle scroll to update current page in real-time
  const handleScroll = useCallback(
    event => {
      const {contentOffset} = event.nativeEvent;
      const pageIndex = Math.round(contentOffset.x / totalCardWidth);
      const newPage = Math.min(
        Math.max(pageIndex + 1, 1),
        mappedData?.length || 1,
      );
      if (newPage !== currentPage) {
        setCurrentPage(newPage);
      }
    },
    [mappedData?.length, totalCardWidth, currentPage],
  );

  // Initialize current page when data changes
  useEffect(() => {
    if (mappedData && mappedData.length > 0) {
      setCurrentPage(1);
    }
  }, [mappedData]);

  return (
    <LinearGradientView colors={['#FFF1F0', '#FFFFFF']} style={style.container}>
      <View style={style.header}>
        <Text style={style.headerText}>{label}</Text>
        {!isLoading && mappedData && mappedData.length > 0 && (
          <Text style={style.paginationText}>
            {currentPage}/{mappedData.length}
          </Text>
        )}
      </View>
      {isLoading ? (
        <View style={style.loaderContainer}>
          <ActivityIndicator size="large" color="#35a1fc" />
        </View>
      ) : mappedData && mappedData.length > 0 ? (
        <FlatList
          data={mappedData}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[
            style.listContainer,
            {
              paddingRight: 160,
            },
          ]}
          extraData={currentPage}
          removeClippedSubviews={false}
          maxToRenderPerBatch={mappedData.length}
          windowSize={mappedData.length}
          initialNumToRender={Math.min(mappedData.length, 10)}
          getItemLayout={getItemLayout}
          pagingEnabled={false}
          snapToInterval={totalCardWidth}
          snapToAlignment="start"
          decelerationRate="fast"
          onScroll={handleScroll}
          scrollEventThrottle={16}
        />
      ) : null}
    </LinearGradientView>
  );
};

export default React.memo(ContinueFromWhereYouLeftV2);
