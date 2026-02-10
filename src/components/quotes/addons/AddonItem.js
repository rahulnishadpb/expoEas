import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, Switch } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import MultiAddon from './MultiAddon';
import { getEnquiries } from '../../v2/quotesV2/api/quoteApiCall';
import { setAddOns } from '../actions/QuoteActions';
import styles from './PlanAddonsStyle';
import { useDispatch, useSelector } from 'react-redux';
import { COUNTRY_PRODUCT_IDS } from '../../../utilities/Constants';
import StorageUtils from '../../../utilities/StorageUtils';
import StorageKeys from '../../../utilities/keys/StorageKeys';
/**
 * Component for showing listing of addons.
 *
 * @component
 * @addonItem
 * return (
 *   listing of addons.
 * we handled onChange function
 * )
 */
// Note:- planSpecific addons are singleselected checkbox on web and multiselected checkbox on m-web(for better user-experience).
const AddonItem = (props) => {
    const [selectedAddon, setSelectedAddon] = useState(props.item);
    const [showCoverTerm, setShowCoverTerm] = useState(false);
    const {
        countryProductId,
    } = useSelector(state => state.quotesReducer);
    const wrapperRef = useRef(null);
    const dispatch = useDispatch();

    const handleDropdownChange = (item) => {
        const multiAddons = {
            cover: item.cover || null,
            term: item.term || null,
        };
        setSelectedAddon(item);
        toggleShowCoverTerm();
        StorageUtils.removeDataFromStorage(StorageKeys.SESSION_ID);
        StorageUtils.removeDataFromStorage(StorageKeys.RETRY);

        if (props.abortV2Calls) {
            props.abortV2Calls();
        }
        const { submitAddOns } = props;
        submitAddOns ? submitAddOns(item, multiAddons, props.item) : null;
    };

    const toggleShowCoverTerm = () => {
        setShowCoverTerm(!showCoverTerm);
    };

    //calling EnquiryApi to get updated enquiryAddons.
    const getEnquiriesDetail = async (enquiryId) => {
        return await getEnquiries(enquiryId).then((response) => {
            return response;
        });
    };

    /**
     * initEnquiry_Addons  calls the addonApi , enquiry and quotesApi and setthe updateddata
     * @param  {array} enquiries (array -new enquiry Data after addonAPi get called)
     */
    const initEnquiry_Addons = (enquiries) => {
        const { enquiryId, setEnquiries } = props;
        const enquiry = enquiries.find((enquiry) => {
            return enquiry.enquiryId === enquiryId;
        });
        setEnquiries(enquiries);
        const { addOns } = enquiry;
        // Note: dispatch needs to be imported from react-redux
        dispatch(setAddOns(addOns));
        props.updateAddonsOnStore(addOns);
    };

    /**
     * onChange function  which call submitAddonsAPI (to save addons changes).
     * @variable {multiAddons} -variable - made params  for API call .
     */
    const onChange = () => {
        const { enquiryId } = props;
        const multiAddons = {
            cover: props.item.cover || null,
            term: props.item.term || null,
        };
        StorageUtils.removeDataFromStorage(StorageKeys.SESSION_ID);
        StorageUtils.removeDataFromStorage(StorageKeys.RETRY);
        if (props.abortV2Calls) {
            props.abortV2Calls();
        }
        const { item, submitAddOns } = props;
        submitAddOns ? submitAddOns(item) : null;
    };

    const renderAddonItem = (item, index) => {
        let isIncluded = item.is_included;
        let addonItemText = '';
         if (item?.premium > 0 && !isIncluded) {
          if (countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_5 && item?.showPriceOnRequest) {
            addonItemText = 'On Request';
          } else {
            addonItemText = countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_5 && props?.quote?.showPriceOnRequest ?  'On Request' : `AED ${item.premium}`;
          }
        } else if (countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_5 && !isIncluded && props?.quote?.planId == '1641'){
          if (item.is_selected) {
            addonItemText = 'Included';
          } else {
            addonItemText = 'On Request';
          }
        } else if (isIncluded) {
            isIncluded = true;
            addonItemText = 'Included';
        } else if (item?.premium == 0 && countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_5 && item?.showPriceOnRequest) {
          addonItemText = 'On Request';
        }

        return (
            <View key={index} style={styles.addonListItem}>
                <View style={[
                    styles.checkGroup,
                    isIncluded ? styles.itemIncluded : styles.inclusionSectionCus,
                ]}>
                    <View style={[
                        styles.addonListItems,
                        item?.is_disable ? styles.isDisable : null,
                    ]}>
                        {isIncluded ? (
                            <View style={styles.unChecked}>
                                <Icon name="check" size={12} color="#ffffff" />
                            </View>
                        ) : (
                            <View style={styles.inputAddonC}>
                                {item?.hasOwnProperty('is_selectable') && !item?.is_selectable && (
                                    <Text style={styles.inputBoxInfo}>
                                        This is not selectable
                                    </Text>
                                )}
                                <TouchableOpacity
                                    onPress={onChange}
                                    disabled={item?.is_disable || (item?.hasOwnProperty('is_selectable') && !item?.is_selectable)}
                                    activeOpacity={0.7}
                                >
                                    <View style={[
                                        styles.customCheckbox,
                                        item.is_selected ? styles.checkboxSelected : styles.checkboxUnselected,
                                    ]}>
                                        {item.is_selected && (
                                            <Icon name="check" size={12} color="#ffffff" />
                                        )}
                                    </View>
                                </TouchableOpacity>
                            </View>
                        )}
                        <View style={[
                            styles.checkText,
                            props.isValueLoading ? styles.noData : styles.itemsCoverText,
                        ]}>
                            <View style={styles.inclusionRider}>
                                <Text style={styles.titleSpan}>
                                    {`${item.name} : `}
                                    {item?.covers && item?.covers.length ? (
                                        <View style={styles.addonsDropdownMain} ref={wrapperRef}>
                                            <TouchableOpacity
                                                style={styles.addonDropdownwb}
                                                onPress={() => {
                                                    (!item.is_disable && (item?.hasOwnProperty('is_selectable') ? item?.is_selectable : true)) && toggleShowCoverTerm();
                                                }}
                                                activeOpacity={0.7}
                                            >
                                                <View style={styles.sqrArrow}>
                                                    <View style={styles.sqrArrowIcons} />
                                                </View>
                                            </TouchableOpacity>
                                            <MultiAddon
                                                showCoverTerm={showCoverTerm}
                                                index={index}
                                                addon={item}
                                                multiAddon={selectedAddon}
                                                onDropdownChange={(!item.is_disable && (item?.hasOwnProperty('is_selectable') ? item?.is_selectable : true)) ? handleDropdownChange : null}
                                                title={item.displayName || 'Cover'}
                                            />
                                        </View>
                                    ) : null}
                                </Text>
                                <View style={styles.coverInlineBlock}>
                                    {!!item.coverText && !!item.termText && (
                                        <View style={styles.coverTextBlock}>
                                            {!!item.coverText && (
                                                <Text style={styles.coverText}>Cover : {item.coverText}</Text>
                                            )}
                                            {!!item.termText && (
                                                <Text style={styles.termText}>Term: {item.termText}</Text>
                                            )}
                                        </View>
                                    )}
                                </View>
                                {/* {props.isValueLoading ? (
                                    <View style={styles.dotLoading}>
                                        <Text style={styles.loadingText}>Loading...</Text>
                                    </View>
                                ) : (
                                    <>
                                        {item?.coverText && (
                                            <Text style={styles.oneLineSection}>
                                                {item?.coverText ? item?.coverText : ''}
                                            </Text>
                                        )}
                                    </>
                                )} */}
                            </View>
                            <Text style={[
                                styles.addonItemText,
                                isIncluded ? styles.includedText : styles.optionalText,
                            ]}>
                                {addonItemText}
                            </Text>
                        </View>
                    </View>
                </View>
            </View>
        );
    };

    const { item, index } = props;

    return (
        <View style={styles.addonItemContainer}>
            {renderAddonItem(item, index)}
        </View>
    );
};

export default AddonItem;
