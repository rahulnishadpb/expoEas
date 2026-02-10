import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useQuotesAndEnquiriesContext } from '../../withQuotesInitPage';
import { findEnquiry, updateEnquiryFilters } from '../../../../utilities/QuoteUtils';
import { setEnquiries } from '../../actions/QuoteActions';
import { applyFilters, saveFiltersSort } from '../../actions/filterPopupActions';
import styles from './LimitedPayTermPopupStyle';

const LimitedPayTermPopup = ({ 
    isOpen, 
    onYes, 
    onNo,
    deselectLimitedPopup,
    message = 'Because you have selected LIMITED PAY TERM option, you cannot select a policy term equal to or lesser than the pay term.',
    highlightText = 'LIMITED PAY TERM',
    question = 'Do you want to deselect limited pay term option?',
    yesButtonText = "YES",
    noButtonText = "NO",
    className = ''
}) => {

    const dispatch = useDispatch();
    const { quotes, enquiries, enquiryId } = useSelector((state) => state.quotesReducer);
    const { filters, sorts } = useSelector((state) => state.filterpopupReducer);

    const enquiry = findEnquiry(enquiries, enquiryId);

  const [data, setData] = useState({ info: null, isChecked: false });
  const { getQuotesData } = useQuotesAndEnquiriesContext();
  const payTermValue = filters?.find((item) => item?.filterSortMasterId == 25)
    ?.values?.[0];

  useEffect(() => {
    if (quotes) {
      const info = getInfoAndCheckedStatus();
      setData(info);
    }
  }, [quotes, filters]);

  const updateEnquiries = (updateData) => dispatch(setEnquiries(updateData));
  const updatedFilterSort = (filter, sort) => dispatch(saveFiltersSort(filter, sort))

  const getInfoAndCheckedStatus = () => {
    const selectedPayTerm = filters?.find(
      (filter) => filter.filterSortMasterId === 25
    );
    const isChecked = !!selectedPayTerm;
    const info = getInfoFromFilter(selectedPayTerm);

    return { info, isChecked };
  };

  const getInfoFromFilter = (selectedPayTerm) => {
    const limitedPayData = quotes?.flatMap(
      (quote) => quote?.limitedPayDropDown ?? []
    );
    const entry = limitedPayData.find(
      (item) => item.name === selectedPayTerm?.values?.[0]
    );
    return entry ? entry?.info : limitedPayData?.[0]?.info;
  };

  const handleClick = async () => {
    try {
      // Start with existing filters from Redux
      let updatedFilter = [...filters];
      
      // Remove the limited pay term filter (filterSortMasterId 25) if it exists
      if (data?.isChecked) {
        updatedFilter = updatedFilter.filter(
          (filter) => filter.filterSortMasterId !== 25
        );
      }

      // Update or add the new filter selection (filterSortMasterId == 4) from deselectLimitedPopup
      if (deselectLimitedPopup?.value && deselectLimitedPopup.value.length > 0) {
        const newFilterData = deselectLimitedPopup.value[0];
        
        // Check if filter with filterSortMasterId == 4 already exists
        const existingFilterIndex = updatedFilter.findIndex(
          (filter) => filter.filterSortMasterId === 4
        );
        
        if (existingFilterIndex !== -1) {
          // Update existing filter
          updatedFilter[existingFilterIndex] = newFilterData;
        } else {
          // Add new filter
          updatedFilter.push(newFilterData);
        }
      }

      // Remove any empty value filters
      const removeEmptyValueFilter = updatedFilter?.filter(item => item.values?.length !== 0);

      // Make a single API call with both the new filter and removal of limited pay term
      const response = await applyFilters(enquiryId, removeEmptyValueFilter, sorts);
      const updatedEnquiry = { ...enquiry, filters: removeEmptyValueFilter };
      
      if (response?.success) {
        await getQuotesData(updatedEnquiry);

        updatedFilterSort(removeEmptyValueFilter, sorts);
        updateEnquiryFilters(
          enquiries,
          enquiryId,
          removeEmptyValueFilter,
          updateEnquiries
        );
      }
    } catch (error) {
      console.error("Error applying filters and fetching quotes:", error);
    }
  };

  const handleYes = () => {
    handleClick();
    onYes();
  };

  const renderMessage = () => {
    if (!message || !highlightText) {
      return <Text style={styles.message}>{message}</Text>;
    }

    const parts = message.split(highlightText);
    return (
      <Text style={styles.message}>
        {parts[0]}
        <Text style={styles.highlight}>{highlightText}</Text>
        {parts[1]}
      </Text>
    );
  };

  return (
    <Modal
      visible={isOpen}
      transparent={true}
      animationType="fade"
      onRequestClose={onNo}
    >
      <View style={styles.overlay}>
        <TouchableOpacity
          style={styles.backdrop}
          activeOpacity={1}
          onPress={onNo}
        />
        <View style={styles.popup}>
          <View style={styles.content}>
            <View style={styles.textContainer}>
              {renderMessage()}
              
              {question && (
                <Text style={styles.question}>{question}</Text>
              )}
            </View>

            <View style={styles.actions}>
              <TouchableOpacity 
                style={[styles.button, styles.buttonSecondary]} 
                onPress={handleYes}
                activeOpacity={0.7}
              >
                <Text style={styles.buttonTextSecondary}>{yesButtonText}</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.button, styles.buttonPrimary]} 
                onPress={onNo}
                activeOpacity={0.7}
              >
                <Text style={styles.buttonTextPrimary}>{noButtonText}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default LimitedPayTermPopup;
