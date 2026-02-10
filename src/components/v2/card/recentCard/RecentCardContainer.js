import React, {useMemo} from 'react';
import {ScrollView, Text, TouchableOpacity, View} from 'react-native';

import {AnalyticsManagerV2} from '../../../../config/analytics/AnalyticsManagerV2';
import AppNav from '../../../../config/AppNav';
// import style from './style';
import RecentCard from './RecentCard';
import Strings from '../../../../utilities/Strings';
import createStyles from './style';
import {useNavigation} from '@react-navigation/native';
import StorageUtils from '../../../../utilities/StorageUtils';
import URLUtils from '../../../../utilities/URLUtils';
import StorageKeys from '../../../../utilities/keys/StorageKeys';
import RouteKeys from '../../../../utilities/keys/RouteKeys';

const RecentCardContainer = ({
  recentData,
  section,
  seeAllHandler,
  filteredRecentHandler,
  cardTypehandler,
  filteredHandleRecentSearch,
  navigateHandler,
  bottomSheetRef,
  ...props
}) => {
  let isAllreadyExist = {};
  const navigator = useNavigation();
  const style = useMemo(() => createStyles(), []);

  const onRecentCardPressHandler = url => {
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
        console.log(err, 'err at RecentSearchView in RecentCardContainer.js');
      });
  };
  return (
    <View style={style.recentSearchSection}>
      {recentData.length > 0 && (
        <View style={style.recentSearch}>
          <Text style={style.recentSearchText}>{section.label}</Text>
          <Text
            onPress={() => {
              navigateHandler(RouteKeys.RECENT_SEARCH, {});
            }}
            style={style.recentSearchSeeAll}>
            {Strings.SEE_ALL}
          </Text>
        </View>
      )}
      {recentData && recentData.length > 0 ? (
        <ScrollView
          indicatorStyle={'black'}
          horizontal
          showsHorizontalScrollIndicator={false}>
          <>
            {recentData &&
              recentData.length > 0 &&
              recentData.map((recentCard, i) => {
                const {count, items} = recentCard;
                const {countryProductId: selectedCountryProductId, url} =
                  items[0];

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
                    key={i}
                    style={style.recentSearchCardWrap}>
                    <RecentCard count={count} cardInfo={items[0]} />
                  </TouchableOpacity>
                );
              })}
            <View style={style.extraWidth}></View>
          </>
        </ScrollView>
      ) : (
        <View style={{marginHorizontal: 5}}>
          <Text style={style.compareAndBuy}>{Strings.COMPARE_AND_BUY}</Text>
        </View>
      )}
    </View>
  );
};

export default React.memo(RecentCardContainer);
