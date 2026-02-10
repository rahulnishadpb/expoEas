import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { setEnquiries } from '../actions/QuoteActions';
import styles from './PaymentFrequencyFilterStyle';
import { applyFilters, saveFiltersSort } from '../actions/filterPopupActions';
import StorageUtils from '../../../utilities/StorageUtils';
import StorageKeys from '../../../utilities/keys/StorageKeys';

const _frequencyOption = [
  {
    id: '1',
    name: 'Yearly'
  },
]

const FREQUENCY_MASTER_ID = 9;
const PaymentFrequencyFilter = ( props ) => {
  const [frequencyOption, setFrequencyOption] = useState([]);
  const dispatch = useDispatch();
  const filters = useSelector(state => state.filterpopupReducer.filters);
  const sorts = useSelector(state => state.filterpopupReducer.sorts);
  const enquiries = useSelector(state => state.quotesReducer.enquiries);
  const countryProductId = useSelector(state => state.quotesReducer.countryProductId);
  const refUrl = useSelector(state => state.quotesReducer.refUrl);

  const {
    quote,
    planId,
    availablePaymentFrequencies, 
    getQuotes,
  } = props;


  const frequencyValues = filters.find(f => f.filterSortMasterId === FREQUENCY_MASTER_ID)?.values ?? [];

  useEffect(() => {
      if (availablePaymentFrequencies?.length) {
        manipulatingFrequencyOptions();
      }
    },
    [frequencyValues?.[0]]
  )
  //changes in frequencyOption array
  const manipulatingFrequencyOptions = () => {
    if (frequencyValues?.length) {
      if (frequencyValues[0] === '12' || frequencyValues[0] === '1') {
        setData({
          id: '12',
          name: 'Monthly'
        })
      } else {
        let paymentFreqObj = availablePaymentFrequencies?.find(freq => freq.id === Number(frequencyValues[0]));
        setData({
          id: paymentFreqObj?.id?.toString(),
          name: paymentFreqObj?.name
        });
      }
    }
  }

  function setData( data ) {
    let updatedOptions = [data, ..._frequencyOption];
    setFrequencyOption(updatedOptions);
  }

  const updatingFilter = async ( filter ) => {
    let enquiryID = enquiries?.[0]?.enquiryId;
    try {
      let applyingFilter = await applyFilters(enquiryID, filter, sorts, null, enquiries?.[0], refUrl);
      if (applyingFilter?.success) {
        // updating the enquiry
        let _updatingEnquiry = enquiries.map(enquiry => ( { ...enquiry, filters: filter } ));
        dispatch(setEnquiries(_updatingEnquiry));
        const updatedFilters = _updatingEnquiry?.[0]?.filters;
        const sorts = _updatingEnquiry?.[0]?.sorts;
        dispatch(saveFiltersSort(updatedFilters, sorts));
        StorageUtils.removeDataFromStorage(StorageKeys.SESSION_ID);
        StorageUtils.removeDataFromStorage(StorageKeys.RETRY);

        await getQuotes(enquiries, enquiryID, countryProductId);
      }
    } catch (e) {
      console.log("something went wrong while updating filter", e)
    }
  }

  const handleChange = ( obj ) => {
    const updatedData = filters.map(item => {
      if (item.filterSortMasterId === 9) {
        return {
          ...item,
          values: [`${obj.id}`]
        };
      }
      return item;
    });

    updatingFilter(updatedData)
  }

  if (frequencyOption?.length === 0) {
    return null;
  }
  return (
    <View style={styles.frequencyCenter}>
      <View style={styles.frequencyFilterOuter}>
        {
          frequencyOption.map(item => {
            const isSelected = frequencyValues?.[0] === item.id;
            let freqKey = `${planId ? planId : ''}${item.name}`
            return (
              <TouchableOpacity
                key={`${planId ? planId : ''}${item.id}`}
                style={[
                  styles.frequencyOption,
                  isSelected && styles.frequencyOptionSelected
                ]}
                onPress={() => handleChange(item)}
                activeOpacity={0.7}
              >
                <View style={[
                  styles.radioButton,
                  isSelected && styles.radioButtonSelected
                ]}>
                  {isSelected && <View style={styles.radioButtonInner} />}
                </View>
                <Text style={[
                  styles.frequencyText,
                  isSelected && styles.frequencyTextSelected
                ]}>
                  {item.name}
                </Text>
              </TouchableOpacity>
            )
          })
        }
      </View>
    </View>
  )
}

export default PaymentFrequencyFilter;

