import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image, Modal } from 'react-native';
import { useSortFilter } from './SortFilterProvider';
import { styles } from './SortFilterModalStyle';
import Icon from 'react-native-vector-icons/Feather';
import { findEnquiry, isCarRenewalCase } from '../../../utilities/QuoteUtils.js';

import CompanyCarFilter from './filterUi/CompanyCarFilter';
import { COUNTRY_PRODUCT_IDS } from '../../../utilities/Constants.js';

function SortFilterModal(props) {
  const {
    displayFilterValue,
    applyFilterAndSort,
    selectedIndex,
    renderFilterSortValue,
    filtersData,
    closeFilter,
    globalSorts,
    globalFilter,
    enquiries,
    updateEnquiryObj,
    enquiryId,
    countryProductId,
  } = useSortFilter();

  const isCarRenewal = isCarRenewalCase(findEnquiry(enquiries, enquiryId));

  function displayFilters(filter) {
    let sideFilters = !!filter?.length && filter.map((data, index) => {
      const isSortSelected = globalSorts?.length && data?.filterSortMasterId === 0;
      const isFilterSelected = globalFilter?.find((item) => item?.filterSortMasterId === data?.filterSortMasterId)?.values?.length;

      if (isCarRenewal && data.filterSortMasterId === 0) {
        return null;
      }

      return (
        <View
          key={data.filterSortMasterId}
          style={[styles.filterItem, index === selectedIndex && styles.activeFilterItem]}
        >
          <TouchableOpacity
            style={styles.filterAccordion}
            onPress={() => displayFilterValue(data, index === selectedIndex ? undefined : index)}
            activeOpacity={0.7}
          >
            <Text style={styles.filterName}>
              {data.displayName}
              {isSortSelected || isFilterSelected ? <Text style={styles.asterisk}>*</Text> : null}
            </Text>
            {/* <View style={[styles.boxIcon, index === selectedIndex && styles.activeBoxIcon]}>
              <Image source={Icons.IC_DOWN_BLUE_CHEVRON} />
              <Icon name="chevron-down" size={12} color="#333333" />
            </View> */}
            <Icon name="chevron-down" size={12} color="#333333" />
          </TouchableOpacity>
          <View style={styles.filterAccordionBody}>
            {index === selectedIndex && renderFilterSortValue()}
          </View>
        </View>
      );
    });

    return (
      <View style={styles.filterContainer}>
        <ScrollView style={styles.filterList}>
          {sideFilters}
          {/* ===== car company  == */}
          {countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_1 && !isCarRenewal ? (
            <View style={styles.filterItem}>
              <CompanyCarFilter
                isCompanyOwnedVehicle={enquiries?.[0]?.isCompanyOwnedVehicle}
                updateEnquiryObj={updateEnquiryObj}
              />
            </View>
          ) : null}
          {/* ===== car company  == */}
        </ScrollView>
      </View>
    );
  }

  return (
    <Modal
      visible={true}
      animationType="slide"
      transparent={true}
      onRequestClose={closeFilter}
    >
      <View style={styles.modalOverlay}>
        <TouchableOpacity
          style={styles.backdrop}
          activeOpacity={1}
          onPress={closeFilter}
        />
        <View style={styles.modalWrapper}>
          <View style={styles.modalBody}>
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => closeFilter()}
              activeOpacity={0.7}
            >
              <Icon name="arrow-left" size={20} color="#333333" style={styles.backArrow} />
              <Text style={styles.backText}>Sort / Filter</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.resetButton}
              onPress={() => applyFilterAndSort(true)}
              activeOpacity={0.7}
            >
              <Text style={styles.resetText}>Reset All</Text>
            </TouchableOpacity>
          </View>

          {displayFilters(filtersData)}

          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.footerResetButton}
              onPress={() => applyFilterAndSort(true)}
              activeOpacity={0.7}
            >
              <Text style={styles.footerResetText}>Reset All</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.applyButton}
              onPress={() => applyFilterAndSort()}
              activeOpacity={0.7}
            >
              <Text style={styles.applyText}>Apply</Text>
            </TouchableOpacity>
          </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}

export default SortFilterModal;
