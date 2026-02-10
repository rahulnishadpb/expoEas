import React, { useEffect, useState, useCallback, useRef } from "react";
import { View, Text, TouchableOpacity, TextInput, Image, ScrollView } from "react-native";
import SliderComponent from '@react-native-community/slider';
import { useDispatch, useSelector } from "react-redux";
import { cloneDeep as _cloneDeep } from "lodash";

import { getFilterList } from "../../../actions/filterPopupActions";
import { styles } from './SliderStyle.js';
import Icons from "../../../../../utilities/IconsV2.js";
import ErrorMsg from "../../../popups/landingPopupV2/ui/ErrorMsg.js";
import ValidationUtils from "../../../../../utilities/ValidationUtils.js";
import CustomTooltip from "../../../../../common/tooltip/CustomTooltip.js";
import { mode } from "../../../../../utilities/QuoteUtils.js";

const CAR_VALUE_TOOLTIP =
    "It is the current valuation of the vehicle in the market. It is the maximum amount of compensation you can claim from the insurance company in the event of the complete loss of a vehicle due to an accident.";
const IDV_OPTIONS = [
    {
        id: 1,
        type: "radio",
        name: "Choose Your Car Value",
    },
    {
        id: 2,
        type: "radio",
        name: "Recommended Car Value",
    },
    {
        id: 3,
        type: "radio",
        name: "What should be my Car Value?",
        info: "Your Car value should be 15% less then your previous year policy's car value. Refer to your previous car policy.",
        inputLabel: "Enter your previous policy Car Value",
    },
];

const Slider = (props) => {
    const { refUrl } = useSelector(state => state.quotesReducer);
    const dispatch = useDispatch();
    const [IdvError, setIdvError] = useState(true);
    const [IdvErrorMsg, setIdvErrorMsg] = useState("");
    const [sliderContent, setSliderContent] = useState(null);
    const [recommendedIdv, setRecommendedIdv] = useState(null);
    const [selectedOption, setSelectedOption] = useState("");
    const [insurersCount, setInsurersCount] = useState(0);
    const [previousPolicyIdv, setPreviousPolicyIdv] = useState(null);

    useEffect(() => {
        let mounted = true;
        if (!props?.data?.values) {
            let quotes = [];
            if (props.quotes) {
                props.quotes.map((quote, index) => {
                    if (quote.quotes) {
                        quotes.push(...quote.quotes);
                    } else {
                        quotes.push(quote);
                    }
                });
            }
            getFilterList(
                props?.data?.path,
                props?.data?.countryProductId,
                props.enquiryID,
                props?.data?.params,
                props.enquiry,
                quotes,
                refUrl
            ).then((items) => {
                if (mounted) {

                    if (items?.idvSlider) setSliderContent(items.idvSlider);
                    let recommendedIdvFromAPI = null;
                    if (items?.recommendedIdv) {
                        let currentYear = new Date().getFullYear();
                        if (props.enquiry?.utmSource != 'Renewal_CJ' && props.enquiry?.modelYear?.id && props.enquiry?.modelYear?.id <= (currentYear - 3)) {

                            let modeIdv = mode(quotes, items?.idvSlider);
                            if (modeIdv) {
                                recommendedIdvFromAPI = {
                                    id: modeIdv,
                                    name: `AED ${(modeIdv).toString().replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1,")}`
                                };
                            }
                        } else {
                            recommendedIdvFromAPI = items.recommendedIdv;
                        }
                        setRecommendedIdv(recommendedIdvFromAPI);
                        dispatch(setQuoteFilter({
                            idvSlider: items.idvSlider,
                            recommendedIdv: recommendedIdvFromAPI,
                        }, props?.data?.filterSortMasterId));
                    } else {
                        setSliderContent(items);
                        dispatch(setQuoteFilter(items, props?.data?.filterSortMasterId));
                    }

                }
            });
        }
        return () => (mounted = false);
    }, []);

    const isCarJourney = props.countryProductId === 1;
    const isTermJourney = props.countryProductId === 5 || props.countryProductId === 6 || props.countryProductId === 14;

    useEffect(() => {
        if (isCarJourney) {
            const filterSortMasterId = props?.data?.filterSortMasterId;
            let currentValue = filterCurrentValue(filterSortMasterId, "slider")?.[0];
            const count = findInsurersCount(currentValue);
            setInsurersCount(count);
        }

    }, [props.filter, sliderContent, isCarJourney]);

    const checkLength = (text, maxLength) => {
        let cleaned = text.replace(/[^0-9]*/g, "");
        if (maxLength && cleaned.length > maxLength) {
            cleaned = cleaned.slice(0, maxLength);
        }
        return cleaned;
    };

    function validateValues(value, name, max, min) {
        let error = false;
        let idvErrorMsg = "";
        if (!ValidationUtils.checkValueExists(value)) {
            error = true;
            idvErrorMsg = "IDV value required";
        } else {
            if (name === "idvNumber" && (value > max || value < min)) {
                error = true;
                idvErrorMsg = "IDV value not in range";
            } else if (error) {
                error = false;
                idvErrorMsg = "";
            }
        }

        setIdvError(error);
        setIdvErrorMsg(idvErrorMsg);
        return error;
    }

    // to get slider Data and update the filter handled by APi
    // Use ref to track last value to prevent unnecessary updates
    const lastValueRef = useRef(null);
    const lastMasterIdRef = useRef(null);

    const onClickSlider = useCallback((value, masterId, name, min, max) => {
        // Prevent duplicate updates for the same value
        if (lastValueRef.current === value && lastMasterIdRef.current === masterId) {
            return;
        }
        
        lastValueRef.current = value;
        lastMasterIdRef.current = masterId;

        let filters = _cloneDeep(props.filter || []);
        let index,
            tempObj = { values: [] };

        const error = validateValues(value, name, max, min);

        filters &&
            filters.length > 0 &&
            filters.map((v, i) => {
                if (v.filterSortMasterId === masterId) {
                    return (index = i);
                }
            });
        if (filters[index] && filters[index]["filterSortMasterId"] === masterId) {
            filters[index].values = [];
            filters[index].values.push(value.toString());
        } else {
            tempObj["filterSortMasterId"] = masterId;
            tempObj.values.push(value.toString());
            filters.push(tempObj);
        }

        props.updateFilters(
            {
                filter: filters,
            },
            error
        );
    }, [props.filter, props.updateFilters]);

    function checkRange(currentValue) {
        const { data } = props;

        let min = !!data?.values?.length && data.values[0].id;
        let max = !!data?.values?.length && data.values[data.values.length - 1].id;
        if (currentValue < min || currentValue > max) {
            setIdvErrorMsg("Please enter a value between " + min + " and " + max);
            setIdvError(true);
            return true;
        } else {
            setIdvErrorMsg("");
            setIdvError(false);
            return false;
        }
    }

    function handleInputChange(text) {
        let _value = text.replace(/\D/g, '')
        let filters = _cloneDeep(props.filter || []);
        let searchFilter = filters.find((v) => v.filterSortMasterId === props.data.filterSortMasterId);
        let error = checkRange(_value);


        if (searchFilter) {
            searchFilter.values = [_value.toString()];
        } else {
            searchFilter = {
                filterSortMasterId: props.data.filterSortMasterId,
                values: [_value.toString()]
            }
            filters.push(searchFilter);
        }
        console.log("filters234", filters);
        props.updateFilters(
            {
                filter: filters,
            },
            error
        );
    }

    // get the current value of slider  , present in enquiry API (key - filters)
    const filterCurrentValue = (masterId, type) => {
        let currentValue;
        props.filter.forEach((v, i) => {
            if (v.filterSortMasterId == masterId) {
                currentValue = v.values;
            }
        });
        return currentValue;
    };

    /**
     * togglePopup function to toggle slider
     */
    const togglePopup = () => {
        const { enquiryID, enquiries } = props;

        const enquiry = enquiries.find((enquiry) => {
            return enquiry.enquiryId === enquiryID;
        });
        // on closing , the filer and sorts are set to actual data coming from API
        const { filters, sorts } = enquiry;

        props.updateFilters({
            filter: filters,
            sorts: sorts,
        });
        props.toggleDropdown();
    };

    /**
     * @desc handle radio selection and in case of recommended selection . set the filter to
     * recommended IDV getting from API.
     * @param {string} value - option value
     * @param {number} masterId - masterId(carValue unique ID)
     */
    const handleOptionChange = (value, masterId) => {
        const filters = _cloneDeep(props.filter || []);
        if (value && value.includes("Recommended Car Value")) {
            setIdvError(false);
            setIdvErrorMsg("");
            const index = filters.findIndex((v) => v.filterSortMasterId === masterId);
            if (index !== -1) {
                filters[index].values[0] = (
                    (ValidationUtils.checkValueExists(props.data?.values?.recommendedIdv?.id) ? props.data?.values?.recommendedIdv.id : props.data?.values?.recommendedIdv) || (ValidationUtils.checkValueExists(recommendedIdv?.id) ? recommendedIdv?.id : recommendedIdv)
                ).toString();
            }
            props.updateFilters({
                filter: filters,
            });
        }
        if (value === "IDV?" && selectedOption != value) {
            setSelectedOption(value);
            return;
        }
        setSelectedOption(value);
    };

    const findInsurersCount = (value) => {
        const idvArray = props?.data?.values?.idvSlider || sliderContent;
        const matchingObject = idvArray?.length ? idvArray?.find(item => {
            return ((Number(value) - item.id === 0) || (Number(value) - item.id <= 99));
        }) : null;

        return matchingObject?.insurersCount || 0
    }

    function getUnit() {
        let unit;
        if (props.fieldId === 'Life Cover' || props.fieldId === 'Critical Illness Cover')
            unit = 'AED';
        else if (props.fieldId === 'Policy Term')
            unit = 'Years';
        return unit;
    }

    function roundToNearestMax() {
        if (!isTermJourney) return;
        const { data, filter } = props;

        let filters = _cloneDeep(filter || []);
        let searchFilter = filters
            .find((v) => v.filterSortMasterId === props.data.filterSortMasterId);

        let adjustedValue = parseInt(searchFilter?.values[0]);
        let min = !!data?.values?.length && data.values[0].id;
        let max = !!data?.values?.length && data.values[data.values.length - 1].id;
        let interval = data?.values?.length > 0 && data.values[1].id - data.values[0].id;


        if (searchFilter?.values[0] < min) {
            adjustedValue = min;
        } else if (searchFilter?.values[0] > max) {
            adjustedValue = max;
        } else {
            const remainder = adjustedValue % interval;
            if (remainder !== 0) {
                adjustedValue += interval - remainder;
            }
        }
        searchFilter.values = [adjustedValue.toString()];

        let error = checkRange(adjustedValue);

        props.updateFilters(
            {
                filter: filters,
            },
            error
        );

    }


    /**
     * renderSlider function  handled sliding
     * @param {sliderData} item - object
     * @param {Slidervalue} contents - Array
     */
    const renderSlider = (item, contents) => {
        let content = contents;
        if (!content) {
            if (sliderContent) {
                content = sliderContent;
            }
        }
        let currentValue = filterCurrentValue(item.filterSortMasterId, "slider");
        let min = content && content.length > 0 && content[0].id;
        let max = content && content.length > 0 && content[content.length - 1].id;
        let minValue;
        let maxValue;
        let labelVal;
        let data = content;
        let maxLength = max?.toString()?.length;
        minValue = data && data.length > 0 && data[0].name;
        maxValue = data && data.length > 0 && data[data.length - 1].name;
        let step = 1;
        if (!isCarJourney && data && data.length > 2) {
            step = data[2].id - data[1].id;
        }

        if (data && currentValue && data.length > 0) {
            if (currentValue && currentValue.length) {
                currentValue = currentValue[0];
            }
            let tempIndex = (currentValue - min) / step;
            if (tempIndex < 0) {
                tempIndex = 0;
            }

            if (!(item.displayName == "Car Value") && !isTermJourney) {
                if (!data[tempIndex]) {
                    currentValue = data[0].id;
                    tempIndex = 0;
                }
            }

            if (isTermJourney ? !(item.filterSortMasterId === 5 || item.filterSortMasterId === 4) : currentValue >= max) {
                labelVal = maxValue;
                currentValue = max;
            } else if (currentValue <= min) {
                labelVal = minValue;
                // currentValue = min;
            } else if (item.displayName == "Car Value") {
                // min += currentValue % step;
                // max -= currentValue % step;
                labelVal =
                    "AED " +
                    (Math.floor(currentValue)).toString().replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1,");
            } else {
                labelVal = data[tempIndex]?.name;
            }
        } else {
            labelVal = data && data.length > 0 && data[0]?.name;
        }

        const percent = currentValue > 1 ? ((currentValue - min) / (max - min)) * 100 : 0;
        const updatedIdvOption = recommendedIdv || props.data?.values?.recommendedIdv ? IDV_OPTIONS : IDV_OPTIONS.filter(idv => idv.id !== 2);
        const count = findInsurersCount(currentValue);
        const sliderValue = ValidationUtils.checkValueExists(currentValue) ? currentValue : min;

        return (
            <>
                <View style={styles.emiProgress}>
                    <View style={styles.sliderLabels}>
                        {!isTermJourney && <Text style={styles.labelValue}>{labelVal}</Text>}
                        <Text style={styles.unitText}>{getUnit()}</Text>
                        {isTermJourney &&
                            <TextInput
                                style={styles.sliderInput}
                                value={currentValue?.toString() || ''}
                                onChangeText={handleInputChange}
                                keyboardType="numeric"
                                autoCapitalize="none"
                                autoCorrect={false}
                            />
                        }
                    </View>
                    {isTermJourney && IdvError && <ErrorMsg error={IdvErrorMsg} />}
                    {isCarJourney ? (
                        <View style={styles.offrIDV}>
                            <View style={styles.coloIDV}>
                                <Text style={styles.countInsr}>
                                    {`${count > 0 ? count : insurersCount > 0 ? insurersCount : 0} insurer`}
                                </Text>
                                <Text style={styles.offerText}>Offer this car value</Text>
                            </View>
                        </View>
                    ) : null}
                    <View style={styles.progressTitle}>
                        <Text style={styles.progressLabel}>Min</Text>
                        <Text style={styles.progressLabel}>Max</Text>
                    </View>
                    <View style={styles.emiProgressBar}>
                        {isTermJourney && (
                            <TouchableOpacity
                                style={styles.progBtn}
                                onPress={() => onClickSlider(
                                    parseInt(currentValue) - step,
                                    item.filterSortMasterId,
                                    "idvNumber",
                                    min,
                                    max
                                )}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.progBtnText}>-</Text>
                            </TouchableOpacity>
                        )}
                        <View style={styles.sliderContainer}>
                            <View style={[styles.fillSlider, { width: `${percent}%` }]} />
                            <SliderComponent
                                style={styles.fillProgress}
                                minimumValue={min}
                                maximumValue={max}
                                step={step}
                                value={sliderValue}
                                onSlidingComplete={(value) =>
                                    onClickSlider(
                                        value,
                                        item.filterSortMasterId,
                                        "idvNumber",
                                        min,
                                        max
                                    )
                                }
                                minimumTrackTintColor="#007AFF"
                                maximumTrackTintColor="#E0E0E0"
                            />
                        </View>
                        {isTermJourney && (
                            <TouchableOpacity
                                style={[styles.progBtn, styles.progBtnRight]}
                                onPress={() => onClickSlider(
                                    parseInt(currentValue) + step,
                                    item.filterSortMasterId,
                                    "idvNumber",
                                    min,
                                    max
                                )}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.progBtnText}>+</Text>
                            </TouchableOpacity>
                        )}
                    </View>

                    <View style={[styles.progressTitle, styles.valueTitle]}>
                        <Text style={styles.progressLabel}>{minValue}</Text>
                        <Text style={styles.progressLabel}>{maxValue}</Text>
                    </View>
                </View>
                {props?.data?.displayName === "Car Value" && (
                    <>
                        <View style={styles.sliderSeparator}>
                            <Text style={styles.centerSeparator}>OR</Text>
                        </View>
                        <View style={styles.idvContainerMain}>
                            {updatedIdvOption.map((option, index) => {
                                let optionName = option.name;
                                if (option.id == 2 && (recommendedIdv || props.data?.values?.recommendedIdv)) {
                                    optionName = `${optionName} (${(props.data?.values?.recommendedIdv?.name ? props.data?.values?.recommendedIdv.name : props.data?.values?.recommendedIdv) || (recommendedIdv?.name ? recommendedIdv?.name : recommendedIdv)
                                        })`;
                                }
                                if ([1, 2].includes(option.id)) {
                                    return (
                                        <View key={index} style={styles.idvLabelOuter}>
                                            <TouchableOpacity
                                                style={styles.idvLabelContainer}
                                                onPress={() => handleOptionChange(optionName, item.filterSortMasterId)}
                                                activeOpacity={0.7}
                                            >
                                                <Text style={styles.idvLabelTitle}>{optionName}</Text>
                                                <View style={styles.idvLabelRadio}>
                                                    <View style={[styles.radioCircle, selectedOption === optionName && styles.radioCircleSelected]}>
                                                        {selectedOption === optionName && <View style={styles.radioCircleDots} />}
                                                    </View>
                                                </View>
                                            </TouchableOpacity>
                                            {selectedOption === "Choose Your Car Value" && index === 0 && (
                                                <View style={styles.inputGroup}>
                                                    <TextInput
                                                        style={styles.inputIdv}
                                                        placeholder="Enter Car Value"
                                                        maxLength={maxLength}
                                                        value={currentValue?.toString() || ''}
                                                        onChangeText={(text) => {
                                                            const cleaned = checkLength(text, maxLength);
                                                            onClickSlider(
                                                                cleaned,
                                                                item.filterSortMasterId,
                                                                "idvNumber",
                                                                min,
                                                                max
                                                            )
                                                        }}
                                                        keyboardType="numeric"
                                                    />
                                                    {IdvError && (
                                                        <View style={styles.errorTextMsg}>
                                                            <ErrorMsg error={IdvErrorMsg} />
                                                        </View>
                                                    )}
                                                </View>
                                            )}
                                        </View>
                                    );
                                }
                                else {
                                    return (
                                        <View key={index} style={styles.inputIDV}>
                                            <TouchableOpacity
                                                style={styles.idvAccrd}
                                                onPress={() => {
                                                    handleOptionChange("IDV?", item.filterSortMasterId)
                                                }}
                                                activeOpacity={0.7}
                                            >
                                                <Text style={styles.accrdTitle}>{option.name}</Text>
                                                <View>
                                                    <Image
                                                        source={Icons.IC_ARROW_FORWORD_OUTLINE}
                                                        style={[styles.dropIcon, selectedOption === "IDV?" && styles.dropIconRotated]}
                                                        resizeMode="contain"
                                                    />
                                                </View>
                                            </TouchableOpacity>
                                            {selectedOption === "IDV?" && (
                                                <View style={styles.accrdData}>
                                                    <Text style={styles.prvIdvInfo}>{option.info}</Text>
                                                    <View style={styles.formField}>
                                                        <View style={styles.inputGroupFloating}>
                                                            <TextInput
                                                                type="number"
                                                                style={styles.input}
                                                                value={previousPolicyIdv?.toString() || props.previousPolicyIdv?.toString() || ''}
                                                                maxLength={maxLength}
                                                                placeholder={option.inputLabel}
                                                                onChangeText={(text) => {
                                                                    const newValue = Math.floor(parseFloat(text || 0) * 0.85);
                                                                    setPreviousPolicyIdv(text);
                                                                    if (props.updateIdv) {
                                                                        props.updateIdv(text);
                                                                    }
                                                                    onClickSlider(newValue, item.filterSortMasterId, "idvNumber", min, max)
                                                                }}
                                                                keyboardType="numeric"
                                                            />
                                                            <Text style={styles.floatingLabel}>{option.inputLabel}</Text>
                                                        </View>
                                                        {IdvError && (
                                                            <View style={styles.errorTextMsg}>
                                                                <ErrorMsg error={IdvErrorMsg} />
                                                            </View>
                                                        )}
                                                    </View>
                                                    {!IdvErrorMsg && previousPolicyIdv ? (
                                                        <Text style={styles.idvUpdSpan}>
                                                            Your Current IDV will be updated to {(Math.floor(parseFloat(previousPolicyIdv || 0) * 0.85)).toString().replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1,")}
                                                        </Text>
                                                    ) : null}
                                                </View>
                                            )}
                                        </View>
                                    )
                                }
                            })}
                        </View>
                    </>
                )}
                {!!(props?.data?.displayName == "Car Value") && (
                    <>
                        <View style={styles.sliderInfoContent}>
                            <Text style={styles.infoText}>
                                Note: The car value range shown is a guide, and is subject to
                                approval from the insurance company. Final premium may vary
                                based on the car value approved by the chosen insurer.
                            </Text>
                            <Text style={styles.infoText}>
                                Amount you'll receive in case of total damage or theft of your
                                car. It doesn't affect your car's resale value.
                            </Text>
                        </View>
                    </>
                )}
            </>
        );
    };
    return (
        <>
            <View style={styles.header}>
                <View style={styles.headerTitle}>
                    <Text style={styles.textDia}>{props && props.data && props.data.displayName}</Text>
                    {props?.data?.filterSortMasterId == 5 && isCarJourney && (
                        <View style={styles.idvSpl}>

                            <CustomTooltip text={CAR_VALUE_TOOLTIP}>
                                <Image
                                    style={[styles.tooltipIcon]}
                                    resizeMode="contain"
                                    source={Icons.IC_INFORMATION}
                                />
                            </CustomTooltip>
                        </View>
                    )}
                </View>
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
            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                {renderSlider(
                    props?.data,
                    props?.data?.values?.idvSlider
                        ? props?.data?.values?.idvSlider
                        : props?.data?.values || sliderContent?.idvSlider
                )}
            </ScrollView>
            <TouchableOpacity
                style={styles.backdrop}
                activeOpacity={1}
                onPress={togglePopup}
            />
        </>
    );
};

export default React.memo(Slider);
