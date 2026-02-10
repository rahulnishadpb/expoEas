import React, {useMemo, useEffect, useCallback} from 'react';
import {View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {ScrollView} from 'react-native-gesture-handler';
import Loader from '../../../common/v2/loader/Loader';
import createStyles from './style';
import Strings from '../../../utilities/Strings';
import {useQueryDetailsConfiguration} from './config/queryDetailsConfig';
import {useShowMore} from './hooks/useShowMore';
import {useExpandable} from './hooks/useExpandable';
import {getCategoryTag, processLeadDetails} from './utils/queryDetailsUtils';
import {QueryCard} from './components/QueryCard';
import {QueryDetailsCard} from './components/QueryDetailsCard';
import HeaderBackAndTitle from '../header/HeaderBackAndTitle';
import { useNavigation } from '@react-navigation/native';
import NoDataFound from '../noDataFound/NoDataFound';

const QueryDetailsv2 = ({route}) => {
  const style = useMemo(() => createStyles(), []);
  const navigator = useNavigation();

  // State management hooks
  const {isShowMore, showMore, showLess} = useShowMore(false);
  const {isExpanded, toggleExpanded} = useExpandable(true);

  // Configuration hook - for generic data management
  const configHook = useQueryDetailsConfiguration(route.params);
  const {isLoader, detailData: queryDetailsData} = configHook.dataHook;

  // Process lead details for future use
  useEffect(() => {
    const processedData = processLeadDetails(queryDetailsData?.leadDetails);
    // Store processed data for future use if needed
  }, [queryDetailsData?.leadDetails]);

  // Computed values
  const categoryTag = useMemo(
    () => getCategoryTag(queryDetailsData),
    [queryDetailsData],
  );

  const onBackPress = useCallback(() => {
    navigator.goBack();
  }, [navigator]);

  return (
    <SafeAreaView style={style.safeArea}>
      <View style={style.queryMainContainer}>
        <HeaderBackAndTitle title={Strings.QUERY_DETAILS} onBackPress={onBackPress} />
        {isLoader ? (
          <Loader isLoader={true} />
        ) : queryDetailsData ? (
          <ScrollView
            indicatorStyle={'black'}
            style={style.scrollContainer}
            showsVerticalScrollIndicator={false}>
            <QueryCard
              queryDetailsData={queryDetailsData}
              categoryTag={categoryTag}
              style={style}
            />

            <QueryDetailsCard
              queryDetailsData={queryDetailsData}
              isExpanded={isExpanded}
              onToggleExpanded={toggleExpanded}
              isShowMore={isShowMore}
              onShowMore={showMore}
              onShowLess={showLess}
              style={style}
            />
          </ScrollView>
        ) : <NoDataFound text={Strings.SOMETHING_WENT_WRONG} />}
      </View>
    </SafeAreaView>
  );
};

export default QueryDetailsv2;
