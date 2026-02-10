import { cloneDeep as _cloneDeep } from 'lodash';
import React, { useState, useMemo } from "react";
import { View, Text, TouchableOpacity, TextInput, FlatList, Image } from "react-native";
import { styles } from './CheckboxStyle.js';
import Icons from '../../../../../utilities/IconsV2.js';

const Checkbox = (props) => {
  const[searchHospital, setSearchHospital] = useState('');
  const[filteredHospital, setFilteredHospital] = useState([]);

  const filterCurrentValue = (masterId, type) => {
    let currentValue;
    let filters = _cloneDeep(props.filter);

    filters.length > 0 && filters.map((v, i) => {
      if (v.filterSortMasterId == masterId) {
        return currentValue = v.values
      }
    });
    return currentValue;
  }

  function isDisabled(item) {
    return false;
  }

  const renderCheckbox = (item, data) => {
    let currentValue = filterCurrentValue(item.filterSortMasterId, "checkbox");
    let isChecked = false;

    if (currentValue && currentValue.length > 0) {
      if (currentValue.indexOf(`${data.id}`) > -1) {
        isChecked = true;
      }
    }

    const disabled = isDisabled(item);
    const isColumn2 = props.fieldId === "12_28" || props.fieldId == "12_37";

    return (
      <TouchableOpacity
        style={[
          styles.checkboxItem,
          isColumn2 && styles.checkboxItemColumn2,
          isChecked && styles.checkboxItemActive,
          disabled && styles.checkboxItemDisabled
        ]}
        onPress={() => !disabled && onChange(item, data)}
        activeOpacity={disabled ? 1 : 0.7}
        disabled={disabled}
      >
        <View style={[styles.checkbox, isChecked && styles.checkboxChecked, disabled && styles.checkboxDisabled]}>
          {isChecked && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <Text style={[styles.checkboxLabel, disabled && styles.checkboxLabelDisabled]}>
          {data.name}
        </Text>
      </TouchableOpacity>
    );
  };

  const onChange = (item, value) => {
    let filters = _cloneDeep(props.filter || []);
    let tempObj = {
      values: []
    }, index;

    filters && filters.length > 0 && filters.map((v, i) => {
      if (v.filterSortMasterId == item.filterSortMasterId) {
        index = i;
        return tempObj = v
      }
    })

    tempObj["filterSortMasterId"] = item.filterSortMasterId;
    let indexOfCurrentValue = tempObj.values.indexOf(value.id.toString());
    if (indexOfCurrentValue >= 0) {
      tempObj.values.splice(indexOfCurrentValue, 1)
    } else {
      tempObj.values.push(value.id.toString());
    }
    if (filters[index] && filters[index]["filterSortMasterId"] ==
      item.filterSortMasterId) {
      filters.splice(index, 1);
    }
    if (tempObj.values.length > 0) {
      filters.push(tempObj);
    }
    props.updateFilters({
      'filter': filters
    });
  }
  
  const togglePopup = () => {
    const { enquiryID,enquiries} = props;
    
    const enquiry = enquiries.find(enquiry => {
        return enquiry.enquiryId === enquiryID;
    });
    const { filters, sorts } = enquiry;

    props.updateFilters({
        'filter': filters,
        'sorts': sorts
    });
    
    props.toggleDropdown();
  };

  /**
 * @desc perform Search operation on Network Hospital(checkbox)
 * @param {text}- search text entered by user
 * @param {regex}- search text entered by user
 * @param {filteredHospital}- deep copy of networkHospital List.
 * @param {networkHospitalSearch}- Filtered List of Network Hospital
 * @return {setFilteredHospital} - state updated.
 */

  function enabledSearchOnNetworkHospital(text) {
    setSearchHospital(text);
    let networkHospitalSearch = null;
    let regex = new RegExp(text, "gi");
    const filteredHospital = _cloneDeep(props.data.values);
    if (text.length >= 3) {
      networkHospitalSearch = filteredHospital.filter((item) => item.name.match(regex) || item.name.includes(regex.source));
    } else {
      networkHospitalSearch = [];
    }
    setFilteredHospital(networkHospitalSearch);
  }

  const displayData = useMemo(() => {
    if (filteredHospital?.length > 0) {
      return filteredHospital;
    }
    return props?.data?.values || [];
  }, [filteredHospital, props?.data?.values]);

  const renderCheckboxItem = ({ item }) => {
    return renderCheckbox(props.data, item);
  };

  const isColumn2 = props.fieldId === "12_28" || props.fieldId == "12_37";

  return (
    <>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {props && props.data && props.data.displayName}
        </Text>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={togglePopup}
          activeOpacity={0.7}
        >
          <Image 
            source={Icons.IC_CLOSE_BLACK} 
            style={styles.closeIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
      <View style={styles.body}>
        {props.fieldId === '12_28' && (
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search"
              placeholderTextColor="#999999"
              value={searchHospital}
              onChangeText={enabledSearchOnNetworkHospital}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>
        )}
        <View style={[styles.container, isColumn2 && styles.containerColumn2]}>
          {displayData && displayData.length > 0 ? (
            <FlatList
              data={displayData}
              renderItem={renderCheckboxItem}
              keyExtractor={(item) => item.id?.toString() || item.name}
              numColumns={isColumn2 ? 2 : 1}
              showsVerticalScrollIndicator={false}
              removeClippedSubviews={true}
              maxToRenderPerBatch={10}
              windowSize={10}
              initialNumToRender={10}
            />
          ) : (
            <View style={styles.noResultsContainer}>
              <Text style={styles.noResultsText}>No results found</Text>
            </View>
          )}
        </View>
      </View>
      <TouchableOpacity 
        style={styles.backdrop}
        activeOpacity={1}
        onPress={togglePopup}
      />
    </>
  );
};

export default Checkbox;
