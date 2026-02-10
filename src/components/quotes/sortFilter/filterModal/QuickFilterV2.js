import React from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Loader from '../../../../common/v2/loader/Loader.js';
import { useSortFilter } from '../SortFilterProvider.js';
import { styles } from './QuickFilterV2Style';
import { COUNTRY_PRODUCT_IDS } from '../../../../utilities/Constants.js';

function QuickFilterV2({setDeselectLimitedPopup}) {
  const {
    displayFilterValue,
    applyFilterAndSort,
    selectedIndex,
    renderFilterSortValue,
    loading,
    filtersData,
    closeFilter,
    countryProductId,
    disableApply,
    globalFilter,
  } = useSortFilter();

  const handleApply = () => {
    if (countryProductId != COUNTRY_PRODUCT_IDS.PRODUCT_ID_TERM_INSURANCE) {
      applyFilterAndSort();
      return;
    }
    const policyTermValue = globalFilter?.find(fil => fil?.filterSortMasterId == 4)?.values?.[0];
    const payTermValue = globalFilter?.find(fil => fil?.filterSortMasterId == 25)?.values?.[0];
    try {
      // Convert to numbers for proper numerical comparison
      const policyTermNumber = Number(policyTermValue);
      const payTermNumber = Number(payTermValue);
      
      // Check if policy term is less than or equal to pay term (limited pay term conflict)
      if(policyTermValue && payTermValue && policyTermNumber <= payTermNumber) {
        setDeselectLimitedPopup({
          isVisible: true,
          value: globalFilter?.filter(fil =>fil?.filterSortMasterId == 4)
        });
        closeFilter()
      } else {
        applyFilterAndSort();
      }
    } catch (error) {
      applyFilterAndSort();
      console.error("Error applying filters:", error);
    }
  }

  function displayFilters(filter) {
    return (
      <View style={styles.filterContent}>
        {renderFilterSortValue()}
      </View>
    )
  }

  return (
    <Modal
      visible={true}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={closeFilter}
    >
      <View style={styles.container}>
        {loading && <Loader overlay={true}/>}
        <TouchableOpacity 
          style={styles.backdrop}
          activeOpacity={1}
          onPress={() => closeFilter()}
        />
        <View style={styles.modalContent}>
          <View style={styles.dialogHeader}>
            <Text style={styles.headerTitle}>
              {filtersData?.[selectedIndex]?.displayName}
            </Text>
            <TouchableOpacity 
              style={styles.closeButton}
              onPress={() => closeFilter()}
              activeOpacity={0.7}
            >
              <Icon 
                name="close" 
                size={24} 
                color="#000000"
              />
            </TouchableOpacity>
          </View>
          <ScrollView 
            style={styles.spaceInBlock}
            contentContainerStyle={styles.spaceInBlockContent}
            showsVerticalScrollIndicator={false}
          >
            {displayFilters(filtersData)}
          </ScrollView>
          <View style={styles.dialogFilterBottom}>
            <TouchableOpacity
              style={[styles.applyButton, disableApply && styles.disabledButton]}
              onPress={handleApply}
              activeOpacity={0.7}
              disabled={disableApply}
            >
              <Text style={[styles.applyText, disableApply && styles.disabledText]}>
                Apply
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  )
}

export default QuickFilterV2;