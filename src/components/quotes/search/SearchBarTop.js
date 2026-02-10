import React from 'react';
import { SvgUri } from 'react-native-svg';
import { View, TextInput, TouchableOpacity, Text, Image } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { styles } from './SearchBarTopStyle';
import { useQuotesAndEnquiriesContext } from '../withQuotesInitPage.js';
import SortFilterProvider from '../sortFilter/SortFilterProvider';
import SortFilterModal from '../sortFilter/SortFilterModal';
import useToggle from '../../../hooks/useToggle.hook';

function SearchBarTop({ props, classBlock, inputFieldClass }) {
  const { handleSearchText, searchText, getQuotesData } = useQuotesAndEnquiriesContext();
  const dispatch = useDispatch();
  
  const [showFilter, toggleFilter] = useToggle(false);
  
  const {
    enquiries,
    enquiryId,
    countryProductId,
    ipData,
  } = useSelector(state => state.quotesReducer);
  
  const { filtersData, filters, sorts } = useSelector(state => state.filterpopupReducer);
  
  const isIndianIp = ipData?.countryCode === 'IN';
  const carValueData = filtersData?.find(({ filterSortMasterId }) => filterSortMasterId === 5);
  const filterLength = (filters?.length || 0) + (sorts?.length || 0);

  const onToggleFilter = () => {
    toggleFilter();
  };

  return (
    <>
      <View style={styles.searchFilterWrapper}>
        <View style={[styles.searchContainer, classBlock && styles[classBlock]]}>
          <View style={styles.iconSearchBlock}>
             <SvgUri
                {...styles.searchIcon}
                uri={
                  'https://cdn.policybazaar.ae/pbuae/images/icon-search-mobile-app.svg'
                }
              />
          </View>
          <TextInput
            style={[styles.searchInput, inputFieldClass && styles[inputFieldClass]]}
            placeholder="Search"
            placeholderTextColor="#999999"
            onChangeText={handleSearchText}
            value={searchText || ''}
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>
        
        <TouchableOpacity
          style={styles.healthBtnFilter}
          onPress={onToggleFilter}
          activeOpacity={0.8}
        >
          <Image
            source={require('../../../assets/v2/filter.png')}
            style={styles.filterIcon}
            resizeMode="contain"
          />

          {filterLength > 0 && (
            <View style={styles.countFilter}>
              <Text style={styles.countFilterText}>{filterLength}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
      
      {showFilter && (
        <SortFilterProvider closeFilter={toggleFilter} getQuotes={getQuotesData}>
          <SortFilterModal />
        </SortFilterProvider>
      )}
    </>
  );

}

export default SearchBarTop;