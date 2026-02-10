import React, {useMemo} from 'react';
import {View, Text} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {AnalyticsManagerV2} from '../../../config/analytics/AnalyticsManagerV2';
import Card from '../card/Card';
import UrlBuilder from '../../../api/UrlBuilder';
import createStyles from './style';
import {useDispatch, useSelector} from 'react-redux';
import {
  cardTypeReducer,
  filteredRecentSearchReducer,
  fullScreenModalReducer,
} from '../home/Reducer';
import {WebEngageManager} from '../../../config/analytics/WebEngageManager';
import StorageKeys from '../../../utilities/keys/StorageKeys';
import RouteKeys from '../../../utilities/keys/RouteKeys';
import StorageUtils from '../../../utilities/StorageUtils';

const CardContainer = props => {
  const navigator = useNavigation();
  const style = useMemo(() => createStyles(), []);
  const dispatch = useDispatch();

  const onPressHandler = async card => {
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
              console.log(err, 'err at HomeScreenIcon1Click in CardContainer.js');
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
  };

  const onRecentPressHandler = () => {
    navigator.navigate(RouteKeys.RECENT_SEARCH);
    dispatch(fullScreenModalReducer(true));
    dispatch(filteredRecentSearchReducer(undefined));
    dispatch(cardTypeReducer('Your Recent Searches'));
  };
  return (
    <View style={[style.cardMainContainer]}>
      <View style={style.sectionHeading}>
        <Text style={style.sectionHeadingText}>{props.label}</Text>
      </View>
      <View style={style.cardSubContainer}>
        {props.content &&
          props.content.map((card, i) => {
            return (
              <View style={style.singleCard} key={i}>
                <Card onPress={onPressHandler} cardInfo={card} />
              </View>
            );
          })}
        <View style={[style.singleCard]}>
          <Card
            onPress={onRecentPressHandler}
            fullShadow={true}
            cardInfo={{
              cardTitle: 'Recent searches',
              imageUrl:
                'https://cdn.policybazaar.ae/pbuae/images/recent-icon-mobile-app.svg',
              darkImageUrl:
                'https://cdn.policybazaar.ae/pbuae/images/recent-dark-icon-mobile-app.svg',
            }}
          />
        </View>
      </View>
    </View>
  );
};

export default React.memo(CardContainer);
