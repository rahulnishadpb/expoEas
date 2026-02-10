import React, { useEffect, useRef } from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import Icon from 'react-native-vector-icons/AntDesign';
import Icon2 from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import { useDispatch, useSelector } from 'react-redux';
import { setShowUserDetails } from '../actions/QuoteActions';
import useHeaderData from '../../../hooks/useHeader.hook';
import TabsHOC from '../../v2/quotesV2/HOC/ProductWise_Json/TabsHOC';
import useToggle from '../../../hooks/useToggle.hook';
import { useQuotesAndEnquiriesContext } from '../withQuotesInitPage';
import { COUNTRY_PRODUCT_IDS } from '../../../utilities/Constants';
import FormDetail from '../../v2/quotesV2/HOC/form/FormDetail';
import { styles } from './headerStyle';
import { CommonActions, useNavigation } from '@react-navigation/native';
import RouteKeys from '../../../utilities/keys/RouteKeys';
import SortFilterProvider from '../sortFilter/SortFilterProvider';
import SortFilterModal from '../sortFilter/SortFilterModal';
import HeaderBackAndTitle from '../../v2/header/HeaderBackAndTitle';
import getColors from '../../../utilities/Color';

function Header(props) {
    const { headerTitle } = useHeaderData();
    const { initEnquiriesAndQuotes, getQuotesData } = useQuotesAndEnquiriesContext();
    const navigation = useNavigation();
    const Colors = getColors();
    const wasEditingRef = useRef(false);

    const [currentValue, setToggleValue] = useToggle(false);
    const { enquiryId, showUserDetails, countryProductId, refUrl } = useSelector(state => state.quotesReducer);

    const {
        editInfo = true,
        filterSection = true,
    } = props;
    const { filtersData, filters, sorts } = useSelector(state => state.filterpopupReducer);
    const dispatch = useDispatch();
    const sortFilterLength = filters?.filter(obj => {
        if (obj?.filterSortMasterId === 25 || obj?.filterSortMasterId === 27) {
            return false;
        } else {
            return true;
        }
    })?.length + sorts?.length;

    const isEnable = {
        SORT_FILTER: filtersData?.length > 0 && (countryProductId !== COUNTRY_PRODUCT_IDS.PRODUCT_ID_1),
        DETAILS_TAB: showUserDetails && [4].includes(countryProductId),
        PERSONAL_DETAIL:
            showUserDetails &&
            [
                COUNTRY_PRODUCT_IDS.PRODUCT_ID_2,
                COUNTRY_PRODUCT_IDS.PRODUCT_ID_5,
                COUNTRY_PRODUCT_IDS.PRODUCT_ID_6,
                COUNTRY_PRODUCT_IDS.PRODUCT_ID_14,
                COUNTRY_PRODUCT_IDS.PRODUCT_ID_13,
                COUNTRY_PRODUCT_IDS.PRODUCT_ID_22,
                COUNTRY_PRODUCT_IDS.PRODUCT_ID_30,
                COUNTRY_PRODUCT_IDS.PRODUCT_ID_1,
            ].includes(countryProductId),
    };

    const setShowProfile = (status) => {
        dispatch(setShowUserDetails(status));

        if (status) {
            wasEditingRef.current = true;
            navigation.navigate(RouteKeys.EDIT_INFO, {
                countryProductId: countryProductId,
                enquiryId: enquiryId,
                refUrl: refUrl,
            });
        }
    };

    const handleEditDetail = () => {
        setShowProfile(!showUserDetails);
    };

    // Listen for when returning from EditInfo screen to refresh data
    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            // Only refresh if we just returned from editing
            if (wasEditingRef.current && !showUserDetails) {
                wasEditingRef.current = false;
                // User just closed edit details, refresh the enquiry and quotes
                if (initEnquiriesAndQuotes) {
                    initEnquiriesAndQuotes();
                }
            }
        });

        return unsubscribe;
    }, [navigation, showUserDetails, initEnquiriesAndQuotes]);

    const handleGoBack = () => {
        // StorageUtils.removeDataFromStorage(StorageKeys.SESSION_ID);
        // StorageUtils.removeDataFromStorage(StorageKeys.RETRY);
        // dispatch(clearQuotesPage());
        const state = navigation.getState();

        if (state?.routes?.length > 1) {
            const lastRoute = state.routes[state.routes.length - 2];

            if (lastRoute.name === RouteKeys.QUESTION_CONTAINER || lastRoute.name === 'RecentSearch') {
                navigation.goBack();
            } else {
                navigation.dispatch(
                    CommonActions.reset({
                        index: 0,
                        routes: [
                            {
                                name: RouteKeys.PB_TABS,
                            },
                        ],
                    })
                );
            }
        }
    };

    return (
        <View style={styles.newHeaderContainer}>
            {/* Header Content */}
            <View style={styles.newHeaderContent}>
                <HeaderBackAndTitle
                    title={headerTitle(countryProductId)}
                    onBackPress={handleGoBack}
                />
                {/* Right Section - Action Buttons */}
                <View style={styles.newHeaderRight}>
                    {/* Edit Info Button */}
                    {editInfo && (
                        <TouchableOpacity
                            style={styles.newEditButton}
                            onPress={handleEditDetail}
                            activeOpacity={0.7}
                        >
                            <Icon name="edit" size={15} color="#0065ff" />
                            <Text style={styles.newEditText}>Edit info</Text>
                        </TouchableOpacity>
                    )}

                    {/* Separator */}
                    <View style={styles.newSeparator} />

                    {/* Filter Button */}
                    {![2].includes(countryProductId) && isEnable.SORT_FILTER && filterSection && (
                        <TouchableOpacity
                            style={styles.newFilterButton}
                            onPress={() => setToggleValue(true)}
                            activeOpacity={0.7}
                        >
                            <Icon2 name="filter" size={12} color="#0065ff" />
                            {sortFilterLength ? (
                                <View style={styles.newBadge}>
                                    <Text style={styles.newBadgeText}>{sortFilterLength}</Text>
                                </View>
                            ) : null}
                        </TouchableOpacity>
                    )}

                    {/* Talk Expert Dropdown */}
                    <View>
                        <TouchableOpacity
                            onPress={() => {
                                navigation.navigate(RouteKeys.TALK_TO_EXPERT);
                            }}
                            style={{
                                borderWidth: 1,
                                borderColor: Colors.IC_BLUE,
                                borderRadius: 4,
                                width: 30,
                                height: 30,
                                justifyContent: 'center',
                                alignItems: 'center',
                                marginRight: 10,
                            }}
                        >
                            <MaterialIcons
                                name="phone-in-talk"
                                size={20}
                                color={Colors.IC_BLUE}
                            />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
            {isEnable.SORT_FILTER && currentValue && (
                <SortFilterProvider closeFilter={setToggleValue} getQuotes={getQuotesData} initEnquiriesAndQuotes={initEnquiriesAndQuotes}>
                    <SortFilterModal />
                </SortFilterProvider>
            )}
            {isEnable.DETAILS_TAB && (
                <View style={styles.blockBottom}>
                    <TabsHOC
                        countryProductId={countryProductId}
                        enquiryId={enquiryId}
                        allowScroll={true}
                        initEnquiriesAndQuotes={initEnquiriesAndQuotes}
                        setQuestionPopupStatus={setShowProfile}>
                        <FormDetail />
                    </TabsHOC>
                </View>
            )}
            {isEnable.PERSONAL_DETAIL && (
                <TabsHOC
                    countryProductId={countryProductId}
                    enquiryId={enquiryId}
                    allowScroll={true}
                    isEditDetail={true}
                    initEnquiriesAndQuotes={initEnquiriesAndQuotes}
                    setQuestionPopupStatus={handleEditDetail}>
                    <FormDetail />
                </TabsHOC>
            )}
        </View>
    );
}

export default Header;
