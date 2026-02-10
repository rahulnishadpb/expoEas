import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, FlatList, Image } from 'react-native';
import { useSelector, useDispatch, shallowEqual } from 'react-redux';
import { styles } from './CheckboxStyle';
import { searchInsurer } from '../../../../utilities/QuoteUtils.js';

function Checkbox( props ) {
  const { filter, value, enqFilters, onChange, viewedOn } = props;
  const [isChecked, setIsChecked] = useState([]);
  const [searchText, setSearchText] = useState('');

  // Redux hooks
  const dispatch = useDispatch();
  const { enquiryId, enquiries, countryProductId } = useSelector(state => ({
    enquiryId: state.quotesReducer.enquiries[0]?.enquiryId,
    enquiries: state.quotesReducer.enquiries,
    countryProductId: state.quotesReducer.countryProductId,
  }), shallowEqual);

  let data = value ? [...value] : [];

  useEffect(() => {
    const prefillValObj = enqFilters.find(( v ) => v.filterSortMasterId === filter.filterSortMasterId)?.values || null;
    setIsChecked(prefillValObj);
  }, [enqFilters, filter]);

  if(filter?.countryProductId == 1 && filter?.filterSortMasterId == 1 && searchText) {
    data = data?.filter((item)=> searchInsurer(item, searchText));
  }

  const renderCheckboxItem = ({ item }) => {
    const isItemChecked = isChecked?.length && isChecked?.includes(item.id.toString()) || false;

    return (
      <View style={styles.checkboxItem} key={item.id}>
        <TouchableOpacity
          style={styles.checkboxSection}
          onPress={() => onChange(item)}
          activeOpacity={0.7}
        >
          <View style={[styles.checkbox, isItemChecked && styles.checkedCheckbox]}>
            {isItemChecked && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <View style={styles.checkboxContent}>
            {item.icon && (
              <Image
                source={{ uri: item.icon }}
                style={styles.logoIcon}
                resizeMode="contain"
              />
            )}
            <Text style={styles.checkboxLabelText}>{item.name}</Text>
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {viewedOn !== 'mWeb' && (
          <Text style={styles.headerTitle}>{filter.displayName}</Text>
        )}
        {filter?.countryProductId == 1 && filter?.filterSortMasterId == 1 && (
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search"
              placeholderTextColor="#999999"
              value={searchText}
              onChangeText={setSearchText}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>
        )}
      </View>

      <View style={styles.filterContainer}>
        {data?.length ? (
          <FlatList
            data={data}
            renderItem={renderCheckboxItem}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            removeClippedSubviews={true}
            maxToRenderPerBatch={10}
            windowSize={10}
            initialNumToRender={10}
          />
        ) : (
          <View style={styles.noResultsContainer}>
            <Text style={styles.noResultsText}>
              No {filter.displayName} found
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

export default Checkbox;
