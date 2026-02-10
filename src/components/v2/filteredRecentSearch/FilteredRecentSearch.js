import React, {useMemo} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';

import AppNav from '../../../config/AppNav';
import DynamicBottomSheet from '../../../common/v2/dynamicBottomSheet/DynamicBottomSheet';
import RecentCard from '../card/recentCard/RecentCard';
import createStyles from './style';
import getColors from '../../../utilities/Color';
import {useNavigation} from '@react-navigation/native';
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
  const Colors = getColors();
  const navigator = useNavigation();

  const onRecentCardPressHandler = url => {
    bottomSheetRef.current?.hide();
    URLUtils.validateDeepLinkingRedirection(navigator, AppNav, url, false, true);
    filteredHandleRecentSearch(null);
  };

  return (
    <DynamicBottomSheet
      ref={bottomSheetRef}
      onClose={() => filteredHandleRecentSearch(null)}
      snapPoints={['35%', '50%', '70%']}
      initialSnapIndex={0}>
      {filteredCountryProductId && (
        <>
          <View style={style.halfmodalCloseSection}>
            <View style={style.halfmodalCloseSectionTextRecentSearchSection}>
              <Text style={style.halfmodalCloseSectionText}>
                {`Recent Searches `}
              </Text>
              <Text style={{fontSize: 12, color: 'gray'}}>
                {`for ${groupedRecentSearches[filteredCountryProductId]?.productName}`}
              </Text>
            </View>
            <View style={style.halfmodalCloseSectionTextSeeAllSection}>
              <Text
                onPress={() => {
                  bottomSheetRef.current?.hide();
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
                  style={{
                    marginHorizontal: '3%',
                    marginVertical: '2%',
                    width: '95%',
                  }}>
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
