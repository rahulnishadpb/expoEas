import React, {useMemo, useCallback} from 'react';
import {View, FlatList, Dimensions} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {AnalyticsManagerV2} from '../../../../../config/analytics/AnalyticsManagerV2';
import {WebEngageManager} from '../../../../../config/analytics/WebEngageManager';
import ProductCard from '../../../card/ProductCard';
import UrlBuilder from '../../../../../api/UrlBuilder';
import StorageKeys from '../../../../../utilities/keys/StorageKeys';
import RouteKeys from '../../../../../utilities/keys/RouteKeys';
import StorageUtils from '../../../../../utilities/StorageUtils';
import createStyles from './ProductCardContainerStyle';

const ProductCardContainer = props => {
  const {content} = props;
  const navigator = useNavigation();
  const style = useMemo(() => createStyles(), []);
  const numColumns = 4;
  const screenWidth = Dimensions.get('window').width;

  // Calculate card dimensions dynamically based on screen width
  const {cardWidth, cardHeight, itemHeight} = useMemo(() => {
    const margin = 32; // Total margin (container marginHorizontal: 16 * 2)
    const spacingBetweenCards = 8; // marginRight between cards
    const totalSpacing = (numColumns - 1) * spacingBetweenCards; // Spacing between all cards
    const calculatedWidth = Math.floor((screenWidth - margin - totalSpacing) / numColumns);

    // Ensure minimum width (60px) and maximum width (120px) for readability
    const minWidth = 60;
    const maxWidth = 120;
    const finalWidth = Math.max(minWidth, Math.min(maxWidth, calculatedWidth));

    // Maintain aspect ratio (original: 80x78, ratio: 0.975)
    const calculatedHeight = Math.round(finalWidth * 0.975);

    // Total item height includes card height + text container + margins
    // Approximate: cardHeight + text (~20px) + margins (~20px)
    const totalItemHeight = calculatedHeight + 40;

    return {
      cardWidth: finalWidth,
      cardHeight: calculatedHeight,
      itemHeight: totalItemHeight,
    };
  }, [screenWidth, numColumns]);

  const onPressHandler = useCallback(
    async card => {
      try {
        StorageUtils.saveDataToStorage(
          StorageKeys.COUNTRYPRODUCT_ID,
          card.next.headers.countryProductID,
        );
        AnalyticsManagerV2()
          .then(res => {
            res?.HomeScreenIcon1Click({
              utm_source: 'NA',
              utm_medium: 'NA',
              utm_campaign: 'NA',
            });
          })
          .catch(err => {
            console.log(
              err,
              'err at HomeScreenIcon1Click in ProductCardContainer.js',
            );
          });
      } catch (error) {
        console.warn(error);
      }
      if (card.next.type === 'REDIRECT') {
        let url = card.next.config.rediectUrl;
        if (url.includes('?')) {
          url = `${url}&ismobileapp=true`;
        } else {
          let urlBuilder = new UrlBuilder(url);
          urlBuilder.addQueryParam('ismobileapp', 'true');
          url = urlBuilder.build();
        }
        navigator.navigate(RouteKeys.WEBVIEW, {
          url: url,
        });
      } else {
        navigator.navigate(RouteKeys.QUESTION_CONTAINER, {
          config: card.next.config,
          countryProductId: card.next.headers.countryProductID,
        });
        const webEngageManager = WebEngageManager();
        webEngageManager.ProductViewed({
          productId: card?.next?.headers?.countryProductID,
          productName: card?.label,
        });
      }
    },
    [navigator],
  );

  const renderItem = useCallback(
    ({item, index}) => {
      const isLastInRow = (index + 1) % numColumns === 0;
      return (
        <View
          style={[
            style.cardContainer,
            {width: cardWidth},
            !isLastInRow && {
              marginRight: 8,
            },
          ]}>
          <ProductCard
            onPress={onPressHandler}
            cardInfo={item}
            cardWidth={cardWidth}
            cardHeight={cardHeight}
          />
        </View>
      );
    },
    [onPressHandler, style, cardWidth, cardHeight, numColumns],
  );

  const keyExtractor = useCallback((item, index) => {
    return `product-${item.key || item.pbProductId || index}`;
  }, []);

  const getItemLayout = useCallback(
    (data, index) => ({
      length: itemHeight,
      offset: itemHeight * Math.floor(index / numColumns),
      index,
    }),
    [numColumns, itemHeight],
  );

  if (!content || content.length === 0) {
    return null;
  }

  return (
    <View style={style.container}>
      <FlatList
        data={content}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        numColumns={numColumns}
        scrollEnabled={false}
        removeClippedSubviews={true}
        maxToRenderPerBatch={8}
        windowSize={5}
        initialNumToRender={8}
        getItemLayout={getItemLayout}
        contentContainerStyle={style.listContainer}
      />
    </View>
  );
};

export default React.memo(ProductCardContainer);
