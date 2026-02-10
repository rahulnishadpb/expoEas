import React, {useMemo, useCallback} from 'react';
import {View, Text, FlatList, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import {AnalyticsManagerV2} from '../../../../../config/analytics/AnalyticsManagerV2';
import AppNav from '../../../../../config/AppNav';
import RecentCard from '../../../card/recentCard/RecentCard';
import Strings from '../../../../../utilities/Strings';
import URLUtils from '../../../../../utilities/URLUtils';
import StorageKeys from '../../../../../utilities/keys/StorageKeys';
import RouteKeys from '../../../../../utilities/keys/RouteKeys';
import StorageUtils from '../../../../../utilities/StorageUtils';
import createStyles from './RecentSearchV2Style';

const RecentSearchV2 = props => {
  const {
    label,
    recentData,
    filteredHandleRecentSearch,
    navigateHandler,
    bottomSheetRef,
  } = props;
  const navigator = useNavigation();
  const style = useMemo(() => createStyles(), []);

  const onRecentCardPressHandler = useCallback(
    url => {
      URLUtils.validateDeepLinkingRedirection(navigator, AppNav, url, false, true);
      AnalyticsManagerV2()
        .then(res => {
          res.RecentSearchView({
            utm_source: 'NA',
            utm_medium: 'NA',
            utm_campaign: 'NA',
          });
        })
        .catch(err => {
          console.log(err, 'err at RecentSearchView in RecentSearchV2.js');
        });
    },
    [navigator],
  );

  const renderItem = useCallback(
    ({item, index}) => {
      const {count, items} = item;
      const {countryProductId: selectedCountryProductId, url} = items[0];

      return (
        <TouchableOpacity
          onPress={() => {
            StorageUtils.saveDataToStorage(
              StorageKeys.COUNTRYPRODUCT_ID,
              selectedCountryProductId,
            );
            if (count > 1) {
              bottomSheetRef?.current?.show();
              filteredHandleRecentSearch(selectedCountryProductId);
            } else {
              onRecentCardPressHandler(url);
            }
          }}
          style={style.cardWrapper}>
          <RecentCard count={count} cardInfo={items[0]} />
        </TouchableOpacity>
      );
    },
    [filteredHandleRecentSearch, onRecentCardPressHandler, style, bottomSheetRef],
  );

  const keyExtractor = useCallback((item, index) => {
    return `recent-${item.countryProductId || index}`;
  }, []);

  const getItemLayout = useCallback((data, index) => {
    return {
      length: 180,
      offset: 180 * index,
      index,
    };
  }, []);

  if (!recentData || recentData.length === 0) {
    return (
      <View style={style.container}>
        <View style={style.emptyContainer}>
          <Text style={style.emptyText}>{Strings.COMPARE_AND_BUY}</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={style.container}>
      <View style={style.header}>
        <Text style={style.headerText}>{label}</Text>
        <Text
          onPress={() => {
            navigateHandler(RouteKeys.RECENT_SEARCH, {});
          }}
          style={style.seeAllText}>
          {Strings.SEE_ALL}
        </Text>
      </View>
      <FlatList
        data={recentData}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={style.listContainer}
        removeClippedSubviews={true}
        maxToRenderPerBatch={3}
        windowSize={5}
        initialNumToRender={3}
        getItemLayout={getItemLayout}
        indicatorStyle={'black'}
      />
    </View>
  );
};

export default React.memo(RecentSearchV2);

