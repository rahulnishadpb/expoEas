import React, {useMemo, useCallback} from 'react';
import {FlatList, View, StyleSheet} from 'react-native';
import {RefreshControl} from 'react-native-gesture-handler';
import Loader from '../../../../common/v2/loader/Loader';
import getColors from '../../../../utilities/Color';

const GenericList = ({
  data,
  selectedTab,
  allData,
  isLoader,
  refreshing,
  onRefresh,
  onScroll,
  renderItem,
  keyExtractor,
  EmptyComponent,
  ListHeaderComponent,
  ListFooterComponent,
  globalState,
  styleOverrides = {},
  type = 'policies',
}) => {
  const showLoader = isLoader && !globalState?.isFetched;

  const ListEmptyComponent = useMemo(() => {
    if (showLoader) {
      return null;
    }
    if (EmptyComponent) {
      return <EmptyComponent selectedTab={selectedTab} allData={allData} />;
    }
    return null;
  }, [showLoader, EmptyComponent, selectedTab, allData]);

  const listStyle = useMemo(
    () => ({flex: 1, ...styleOverrides.container}),
    [styleOverrides.container],
  );

  const contentContainerStyle = useMemo(() => {
    const baseStyle = {
      paddingBottom: styleOverrides.paddingBottom ?? 160,
      paddingTop: styleOverrides.paddingTop ?? 8,
    };
    if (data.length === 0 && ListEmptyComponent) {
      return {
        ...baseStyle,
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
      };
    }
    return baseStyle;
  }, [data.length, ListEmptyComponent, styleOverrides.paddingBottom, styleOverrides.paddingTop]);

  const optimizedRenderItem = useCallback(
    info => renderItem(info),
    [renderItem],
  );

  // Determine optimal batch sizes based on data length
  const isLargeDataset = data.length > 50;
  const initialNumToRender = isLargeDataset ? 10 : 5;
  const maxToRenderPerBatch = isLargeDataset ? 10 : 5;
  const windowSize = isLargeDataset ? 10 : 5;

  // Show loader - AFTER all hooks
  if (showLoader) {
    return (
      <View style={styles.loaderContainer}>
        <Loader />
      </View>
    );
  }

  return (
    <View style={listStyle}>
      <FlatList
        indicatorStyle={'black'}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListHeaderComponent={ListHeaderComponent}
        ListEmptyComponent={ListEmptyComponent}
        ListFooterComponent={ListFooterComponent}
        contentContainerStyle={contentContainerStyle}
        nestedScrollEnabled={true}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        onScroll={onScroll}
        extraData={type === 'queries' ? selectedTab?.id : undefined}
        // Performance optimizations for large datasets (works on both iOS & Android)
        // removeClippedSubviews: true on Android can improve performance but may cause issues with complex layouts
        // If you experience visual glitches, set styleOverrides.removeClippedSubviews = false
        removeClippedSubviews={styleOverrides.removeClippedSubviews ?? true}
        initialNumToRender={initialNumToRender}
        maxToRenderPerBatch={maxToRenderPerBatch}
        windowSize={windowSize}
        updateCellsBatchingPeriod={50}
        getItemLayout={styleOverrides.getItemLayout}
        {...styleOverrides.flatListProps}
        // Critical props set after spread to prevent accidental overrides
        data={data}
        renderItem={optimizedRenderItem}
        keyExtractor={keyExtractor}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default GenericList;
