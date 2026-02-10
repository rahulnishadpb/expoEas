import React from 'react';
import { useSelector, useDispatch, shallowEqual } from 'react-redux';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useSortFilter } from '../SortFilterProvider';
import { styles } from './FilterModalStyle';
import Loader from '../../../../common/v2/loader/Loader';

function FilterModal(props) {
  const dispatch = useDispatch();
  
  // Select state using useSelector with shallowEqual to prevent unnecessary rerenders
  const { filters, sorts } = useSelector(state => ({
    filters: state.filterpopupReducer.filters,
    sorts: state.filterpopupReducer.sorts,
  }), shallowEqual);

  const {
    displayFilterValue,
    applyFilterAndSort,
    selectedIndex,
    renderFilterSortValue,
    loading,
    filtersData,
    closeFilter,
    countryProductId,
    globalSorts,
    globalFilter,
    disableApply,
  } = useSortFilter()

  function displayFilters(filter) {
    let sideFilters = !!filter?.length && filter.map((data, index) => {
      const isSortSelected = globalSorts?.length && data?.filterSortMasterId === 0;
      const isFilterSelected = globalFilter?.find((item) => item?.filterSortMasterId === data?.filterSortMasterId)?.values?.length;
      return (
        <TouchableOpacity
          key={data.filterSortMasterId}
          style={[styles.filterItem, index === selectedIndex && styles.activeFilterItem]}
          onPress={() => displayFilterValue(data, index)}
          activeOpacity={0.7}
        >
          <Text style={styles.filterName}>
            {data.displayName}
            {isSortSelected || isFilterSelected ? <Text style={styles.asterisk}>*</Text> : null}
          </Text>
        </TouchableOpacity>
      )
    })

    return (
      <View style={styles.containerWrapper}>
        <View style={styles.rightContainer}>
          <ScrollView style={styles.filterMenu}>
            {sideFilters}
          </ScrollView>
        </View>
        <View style={styles.leftContainer}>
          {renderFilterSortValue()}
          <View style={styles.filterFooter}>
            <TouchableOpacity
              style={styles.resetButton}
              onPress={() => applyFilterAndSort(true)}
              activeOpacity={0.7}
            >
              <Text style={styles.resetText}>Reset All</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.applyButton, disableApply && styles.disabledButton]}
              onPress={() => applyFilterAndSort()}
              activeOpacity={0.7}
              disabled={disableApply}
            >
              <Text style={[styles.applyText, disableApply && styles.disabledText]}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      {loading && <Loader />}
      <View style={styles.dialogFilter}>
        <TouchableOpacity 
          style={styles.dialogClose}
          onPress={() => closeFilter()}
          activeOpacity={0.7}
        />
        <View style={styles.filterBody}>
          <View style={styles.filterHeader}>
            <Text style={styles.headerText}>Filter plans by</Text>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => closeFilter()}
              activeOpacity={0.7}
            >
              <View style={styles.closeIcon} />
            </TouchableOpacity>
          </View>
          {displayFilters(filtersData)}
        </View>
      </View>
    </View>
  )
}

export default FilterModal;