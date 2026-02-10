import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';
import { styles } from './MultiSelectRadioStyle';
import Icons from '../../../../utilities/IconsV2.js';

const MultiselectRadio = (props) => {
    const[filterList, setFilterList] = useState();
    const[itemData, setItemData] = useState();

    useEffect(()=>{
    renderSubFilterType(props.data, 0);
    },[]);

    const renderSubFilterType = (item, index = 0, e = "") => {
        if (item.values && item.values.length > 0) {
            setFilterList(item.values);
            setItemData(item);
        } 
       
    }

  const renderMultiSelectRadio = (item, data,index) => {
    const{filter,sort}= props

            let selectedValue = null;
            let prefillValObj;
            let dataValues = data?.values;
                filter && filter.length> 0 &&
                    filter.map((v, i) => {
                        if (v.filterSortMasterId == item.filterSortMasterId) {
                            prefillValObj = v
                        }
                    })
                if (prefillValObj && prefillValObj.values && prefillValObj.values.length && data && data.values && data.values.length) {
                    selectedValue = prefillValObj.values.find((prefillValObjValues)=>{
                        return prefillValObjValues.id == data.id;
                    });
                    if (selectedValue && selectedValue.values && selectedValue.values.length) {
                        dataValues = data?.values?.map((dataObj) => {
                          if (dataObj.id == selectedValue.values[0]) {
                            data.selectedName = dataObj.name;
                        }
                            return  {
                                ...dataObj,
                                isChecked: dataObj.id == selectedValue.values[0],
                            }
                        });
                    }
                }        
            
    return (
      <View style={styles.coPaymentDropdown}>
        <View style={styles.dropdownItems}>
          <TouchableOpacity
            style={styles.labelHtmlfor}
            onPress={() => {}}
            activeOpacity={0.7}
          >
            <Text style={styles.labelPlaceholder}>{data.name}</Text>
            {data.selectedName ? (
              <Text style={styles.dropSelectValue}>{data.selectedName}</Text>
            ) : null}
            <View style={styles.labelArrow} />
          </TouchableOpacity>
          <View style={styles.dropdownItemsMn}>
            {dataValues && dataValues.length > 0 && dataValues.map((itemObj, id) => {
              return (
                <View key={itemObj.id} style={styles.dropdownMnInner}>
                  <TouchableOpacity
                    style={styles.radioWrapper}
                    onPress={() => onChange(null, item, itemObj, data)}
                    activeOpacity={0.7}
                  >
                    <View style={[styles.radioButton, itemObj.isChecked && styles.checkedRadio]}>
                      {itemObj.isChecked && <View style={styles.radioDot} />}
                    </View>
                    <Text style={[styles.coPayItemTitle, itemObj.isChecked && styles.selectedText]}>
                      {itemObj.name}
                    </Text>
                  </TouchableOpacity>
                </View>
              )
            })}
          </View>
        </View>
      </View>
    )
    }

  const onChange =(e, item, value, data)=>{
    console.log("item",item);
    console.log("value",value);
    console.log("data",data);
    let filters = _.cloneDeep(props.filter);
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
            if (tempObj.values && tempObj.values.length > 0) {
                let parentIndex = tempObj.values.findIndex((parentCoPaymentObj, parentIndex)=> parentCoPaymentObj.id == data.id);
                if (parentIndex != -1) {
                    console.log(`onChange parentCoPayment2`, tempObj.values[parentIndex]);
                    tempObj.values.splice(parentIndex,1, {id: data.id, values: [value.id] });
                } else {
                    tempObj.values.push({id: data.id, values: [value.id] });

                }
            } else {
                tempObj.values.push({id: data.id, values: [value.id] });
            }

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
  

  const togglePopup = () => {
    props.toggleDropdown();
  };

  return (
    <View style={styles.container}>
      <View style={styles.dialogHeaderBody}>
        <Text style={styles.dialogHeaderTitle}>{props.data.displayName}</Text>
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
      <View style={[styles.dialogMainBody, styles[`modal${props.data.filterSortMasterId}`]]}>
        <ScrollView style={styles.dialogMainBodyScroll}>
          {filterList && filterList.map((item, i) => {
            return renderMultiSelectRadio(itemData, item, i)
          })}
        </ScrollView>
      </View>

      <TouchableOpacity 
        style={styles.dialogBackdropClose} 
        onPress={togglePopup}
        activeOpacity={0.7}
      />
    </View>
  );
}
export default MultiselectRadio;
