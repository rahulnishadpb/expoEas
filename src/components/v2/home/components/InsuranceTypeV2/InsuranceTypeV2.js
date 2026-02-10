import React, {useMemo, useCallback} from 'react';
import {View, Text, FlatList, Dimensions} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {AnalyticsManagerV2} from '../../../../../config/analytics/AnalyticsManagerV2';
import {WebEngageManager} from '../../../../../config/analytics/WebEngageManager';
import Card from '../../../card/Card';
import UrlBuilder from '../../../../../api/UrlBuilder';
import StorageKeys from '../../../../../utilities/keys/StorageKeys';
import RouteKeys from '../../../../../utilities/keys/RouteKeys';
import StorageUtils from '../../../../../utilities/StorageUtils';
import createStyles from './InsuranceTypeV2Style';

const InsuranceTypeV2 = props => {
  const {label, content, navigateHandler} = props;
  const navigator = useNavigation();
  const style = useMemo(() => createStyles(), []);
  const screenWidth = Dimensions.get('window').width;
  const numColumns = 4;
  const cardWidth = (screenWidth - 32) / numColumns; // 32 for padding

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
            console.log(err, 'err at HomeScreenIcon1Click in InsuranceTypeV2.js');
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
          productName: card?.cardTitle,
        });
      }
    },
    [navigator],
  );

  const renderItem = useCallback(
    ({item, index}) => {
      return (
        <View style={[style.cardContainer, {width: cardWidth}]}>
          <Card onPress={onPressHandler} cardInfo={item} />
        </View>
      );
    },
    [onPressHandler, style, cardWidth],
  );

  const keyExtractor = useCallback((item, index) => {
    return `insurance-${item.key || index}`;
  }, []);

  const getItemLayout = useCallback(
    (data, index) => ({
      length: 120,
      offset: 120 * Math.floor(index / numColumns),
      index,
    }),
    [numColumns],
  );

  if (!content || content.length === 0) {
    return null;
  }

  return (
    <View style={style.container}>
      {label && (
        <View style={style.sectionHeading}>
          <Text style={style.sectionHeadingText}>{label}</Text>
        </View>
      )}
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

export default React.memo(InsuranceTypeV2);

