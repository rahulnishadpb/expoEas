import React from "react";
import { View, Text, TouchableOpacity, FlatList } from "react-native";
import { cloneDeep as _cloneDeep } from "lodash";
import { styles } from './RadioStyle.js';

const Radio = (props) => {

  const renderRadio = (item, data) => {
    let isChecked = false;
    if (item.filterSortMasterId !== 0) {
      let prefillValObj;
      props.filter && props.filter.length > 0 &&
        props.filter.map((v, i) => {
          if (v.filterSortMasterId == item.filterSortMasterId) {
            return prefillValObj = v
          }
        })
      isChecked = (prefillValObj && prefillValObj.values[0] == data.id)
    } else {
      isChecked = (props.sort && props.sort.length > 0 &&
        props.sort[0]["filterSortMasterId"] === data.id)
    }

    return (
      <TouchableOpacity
        key={data.id}
        style={[styles.radioItem, isChecked && styles.radioItemActive]}
        onPress={() => onChange(item, data)}
        activeOpacity={0.7}
      >
        <View style={[styles.radioButton, isChecked && styles.radioButtonSelected]}>
          {isChecked && <View style={styles.radioButtonInner} />}
        </View>
        <Text style={[styles.radioLabel, isChecked && styles.radioLabelActive]}>
          {data.name}
        </Text>
      </TouchableOpacity>
    );
  };

  const onChange = (item, value) => {
    console.log("item", item);
    console.log("value", value);
    let filters = _cloneDeep(props.filter);
    let sorts = [];
    if (item.filterSortMasterId == 0) {
      sorts.push({ "filterSortMasterId": value.id })
      props.updateFilters({
        'sorts': sorts
      });
    } else {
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
      tempObj.values = [];
      tempObj.values.push(value.id.toString());

      if (filters[index] && filters[index]["filterSortMasterId"] ==
        item.filterSortMasterId) {
        filters.splice(index, 1);
      }
      if (tempObj.values.length > 0) {
        filters.push(tempObj);
      }
      console.log(`onChange filters2`, filters);

      props.updateFilters({
        'filter': filters
      });
    }
  }

  const togglePopup = () => {
    const { enquiryID, enquiries } = props;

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

  const renderRadioItem = ({ item }) => {
    return renderRadio(props.data, item);
  };

  return (
    <>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{props && props.data?.displayName}</Text>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={togglePopup}
          activeOpacity={0.7}
        >
          <Text style={styles.closeButtonText}>+</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.body}>
        {props && props.data && props.data?.values && (
          <FlatList
            data={props.data.values}
            renderItem={renderRadioItem}
            keyExtractor={(item) => item.id?.toString() || item.name}
            style={styles.container}
            contentContainerStyle={styles.bodyContent}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
      <TouchableOpacity 
        style={styles.backdrop}
        activeOpacity={1}
        onPress={togglePopup}
      />
    </>
  );
};

export default Radio;
