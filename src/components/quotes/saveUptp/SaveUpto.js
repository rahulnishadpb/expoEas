import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, Switch } from "react-native";
import Svg, { Path } from "react-native-svg";
import { useDispatch, useSelector } from "react-redux";
import SaveUptoModal from "./SaveUptoModal";
import { setEnquiries } from "../actions/QuoteActions";
import { useQuotesAndEnquiriesContext } from "../withQuotesInitPage";
import { LIMITED_PAY_TERM } from "../../../utilities/Constants";
import useToggle from "../../../hooks/useToggle.hook";
import { findEnquiry, updateEnquiryFilters } from "../../../utilities/QuoteUtils";
import { applyFilters, saveFiltersSort } from "../actions/filterPopupActions";
import styles from './SaveUptoStyle';

const SaveUpto = (props) => {
  const { labelTitleFor, checkboxTitle } = props;
  const dispatch = useDispatch();
  const { quotes, enquiries, enquiryId, refUrl } = useSelector((state) => state.quotesReducer);
  const { filters, sorts } = useSelector((state) => state.filterpopupReducer);

  const enquiry = findEnquiry(enquiries, enquiryId);

  const [showModal, setShowModal] = useToggle(false);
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
    if (data?.isChecked) {
      const updatedFilter = filters?.filter(
        (filter) => filter.filterSortMasterId !== 25
      );

      try {
        const response = await applyFilters(enquiryId, updatedFilter, sorts, null, enquiry, refUrl);
        const updatedEnquiry = { ...enquiry, filters: updatedFilter };
        if (response?.success) {
          await getQuotesData(updatedEnquiry);

          updatedFilterSort(updatedFilter, sorts);
          updateEnquiryFilters(
            enquiries,
            enquiryId,
            updatedFilter,
            updateEnquiries
          );
        }
      } catch (error) {
        console.error("Error applying filters and fetching quotes:", error);
      }
    } else {
      setShowModal(true);
    }
  };

  const handleCheckboxChange = () => {
    setData((prevData) => ({
      ...prevData,
      isChecked: !prevData.isChecked,
    }));
  };
  // Custom Badge Component with SVG
  const CustomBadge = ({ percentage }) => (
    <View style={styles.badgeContainer}>
      <View style={styles.badgeShape}>
        <Svg
          width="52.409"
          height="50.181"
          viewBox="0 0 52.409 50.181"
          style={styles.svgIcon}
        >
          <Path
            d="M26.2,1.693c-2.676,0-5.685-2.315-8.1-1.532-2.5.812-3.57,4.482-5.653,6C10.349,7.69,6.534,7.582,5,9.686c-1.516,2.083-.245,5.67-1.057,8.172C3.163,20.272,0,22.414,0,25.09s3.163,4.818,3.947,7.232c.812,2.5-.459,6.089,1.057,8.172,1.531,2.1,5.345,2,7.449,3.527,2.083,1.516,3.151,5.185,5.653,6,2.414.784,5.424-1.532,8.1-1.532s5.685,2.315,8.1,1.532c2.5-.813,3.57-4.482,5.652-6,2.1-1.531,5.918-1.423,7.449-3.526,1.516-2.083.245-5.67,1.057-8.172.784-2.414,3.947-4.557,3.947-7.232s-3.162-4.818-3.946-7.232c-.812-2.5.458-6.089-1.057-8.172-1.531-2.1-5.346-2-7.449-3.526C37.874,4.644,36.806.974,34.3.162A3.478,3.478,0,0,0,33.221,0c-2.2,0-4.728,1.693-7.017,1.693"
            fill="#007bff"
          />
        </Svg>
        <Text style={styles.badgeText}>{percentage}%</Text>
      </View>
    </View>
  );

  return (
    <>
      {/* <TouchableOpacity
        style={styles.toggleContainer}
        onPress={handleClick}
        activeOpacity={0.7}
      >
        <View style={styles.contentWrapper}>
          {checkboxTitle && (
            <View style={styles.checkboxContainer}>
              <Switch
                value={data?.isChecked}
                onValueChange={handleCheckboxChange}
                trackColor={{ false: '#e0e0e0', true: '#4CAF50' }}
                thumbColor={data?.isChecked ? '#ffffff' : '#f4f3f4'}
                style={styles.switch}
              />
              <Text style={styles.checkboxText}>{checkboxTitle}</Text>
            </View>
          )}
          <View style={styles.badgeWrapper}>
            <CustomBadge percentage={data?.info} />
          </View>
        </View>
        {!data?.isChecked && (
          <Text style={styles.checkSubtitle}>
            {LIMITED_PAY_TERM}
          </Text>
        )}
      </TouchableOpacity> */}
      {showModal && <SaveUptoModal setShowModal={setShowModal} />}
    </>
  );
};

export default SaveUpto;
