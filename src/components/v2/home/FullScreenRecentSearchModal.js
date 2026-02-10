import React, {useMemo} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';

import AppNav from '../../../config/AppNav';
import DynamicBottomSheet from '../../../common/v2/dynamicBottomSheet/DynamicBottomSheet';
import RecentCard from '../card/recentCard/RecentCard';
import createStyles from './style';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import URLUtils from '../../../utilities/URLUtils';
import RouteKeys from '../../../utilities/keys/RouteKeys';

const FilteredRecentSearch = ({
  hideRecentSearchScreen,
  seeAllHandler,
  filteredRecentHandler,
  recentDataHome = null,
  groupedRecentSearches,
  filteredCountryProductId,
  filteredHandleRecentSearch,
  navigateHandler,
  bottomSheetRef,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);

  const navigator = useNavigation();

  const onRecentCardPressHandler = url => {
    URLUtils.validateDeepLinkingRedirection(navigator, AppNav, url, false, true);
    filteredHandleRecentSearch(null);
  };

  return (
    <DynamicBottomSheet
      ref={bottomSheetRef}
      snapPoints={['25%', '50%', '70%']}
      onClose={() => filteredHandleRecentSearch(null)}>
      {filteredCountryProductId && (
        <>
          <View style={style.halfmodalCloseSection}>
            <View style={style.halfmodalCloseSectionTextRecentSearchSection}>
              <Text style={style.halfmodalCloseSectionText}>
                {'Recent Searches '}
              </Text>
              <Text style={style.productNameText}>
                {`for ${groupedRecentSearches[filteredCountryProductId]?.items[0]?.productName}`}
              </Text>
            </View>
            <View style={style.halfmodalCloseSectionTextSeeAllSection}>
              <Text
                onPress={() => {
                  navigateHandler(RouteKeys.RECENT_SEARCH, {});
                }}
                style={style.halfmodalCloseSectionTextSeeAll}>
                {'See all searches'}
              </Text>
              <View style={style.blueUnderLine} />
            </View>
          </View>
          {groupedRecentSearches?.[filteredCountryProductId]?.items?.map(
            (recentCard, i) => {
              return (
                <View
                  key={i}
                  style={style.recentCardWrapper}>
                  <TouchableOpacity
                    onPress={() => {
                      onRecentCardPressHandler(recentCard.url);
                    }}>
                    <RecentCard cardInfo={recentCard} />
                  </TouchableOpacity>
                </View>
              );
            },
          )}
        </>
      )}
    </DynamicBottomSheet>
  );
};

export default FilteredRecentSearch;
