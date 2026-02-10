import React, { useState, useEffect, useCallback, useMemo, memo, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, Linking } from 'react-native';
import { useSelector } from 'react-redux';
import debounce from 'lodash/debounce';
import { styles } from './GarageDetailsStyles';
import Loader from '../../../../common/v2/loader/Loader.js';
import Configs from '../../../../api/Configs.js';
import ValidationUtils from '../../../../utilities/ValidationUtils.js';
import CustomSelectDropdown from '../../../../common/v2/fields/customDropdown/CustomSelectDropdown.js';
import { generatePlanGaragePdf, getCities, getGarage, getGarageNames } from '../../../v2/quotesV2/api/quoteApiCall.js';

const searchData = {
    'company': {
        fieldId: "company",
        fieldType: "dropdown",
        label: "Company Name",
        info: "select company",
        attributes: {
            placeholder: "Search",
            notFormMember: false,
            required: false,
            defaultError: "Company name is invalid"
        },
        isSearchable: true,
        fetch: true,
        fetchOptions: {
            url: `${Configs.BASE_URL}/companies`,
            param: "searchText",
            idKey: "companyId",
            valueKey: "name",
            responseFormat: "data",
            async: true
        },
        validations: [
            {
                type: "required",
                errorMessage: "error"
            }
        ],
        constraints: null
    }
}

const GarageDetails = memo((props) => {
    const [type, setType] = useState('');
    const [city, setCity] = useState('');
    const [company, setCompany] = useState('');
    const [skip, setSkip] = useState(0);
    const [limit, setLimit] = useState(10);
    const [networks, setNetworks] = useState([]);
    const [currentPageNo, setCurrentPageNo] = useState(1);
    const [pagination, setPagination] = useState('');
    const [lastPage, setLastPage] = useState(6);
    const [clearTypeField, setClearTypeField] = useState(false);
    const [clearCityField, setClearCityField] = useState(false);
    const [cities, setCities] = useState([]);
    const [garageName, setGarageName] = useState([]);
    const [loading, setLoading] = useState(false);
    const [pageNoError, setPageNoError] = useState('');
    const [initialLoadDone, setInitialLoadDone] = useState(false);
    
    const { refUrl } = useSelector(state => state.quotesReducer);
    
    // Use refs to avoid recreating functions
    const skipRef = useRef(skip);
    const limitRef = useRef(limit);
    
    useEffect(() => {
        skipRef.current = skip;
        limitRef.current = limit;
    }, [skip, limit]);

    const prepareParams = useCallback((skipValue, limitValue) => {
        const reqData = {
            city: city && city.name && city.name !== 'All' ? city.name : '',
            cityId: city?.id || '',
            searchText: company,
            planId: props.planId,
            skip: skipValue.toString(),
            limit: limitValue.toString(),
            garageId: type?.id || '',
        }
        return reqData;
    }, [city, company, props.planId, type]);

    const getNetworksCall = useCallback(() => {
        const reqData = prepareParams(skipRef.current, limitRef.current);
        setLoading(true);
        getGarage(reqData, refUrl).then((res) => {
            if (res) {
                const { items, ...paginationData } = res;
                setNetworks(items || []);
                setPagination(paginationData);
            }
        }).catch((err) => {
            console.log('Error fetching garages:', err);
            setNetworks([]);
            setPagination({});
        }).finally(() => {
            setLoading(false);
        });
    }, [prepareParams, refUrl]);

    // Create debounced function that uses latest filter values
    const debouncedNetworkCallRef = useRef(null);
    
    useEffect(() => {
        debouncedNetworkCallRef.current = debounce(() => {
            const reqData = prepareParams(skipRef.current, limitRef.current);
            setLoading(true);
            getGarage(reqData, refUrl).then((res) => {
                if (res) {
                    const { items, ...paginationData } = res;
                    setNetworks(items || []);
                    setPagination(paginationData);
                }
            }).catch((err) => {
                console.log('Error fetching garages:', err);
                setNetworks([]);
                setPagination({});
            }).finally(() => {
                setLoading(false);
            });
        }, 1000);
        
        return () => {
            if (debouncedNetworkCallRef.current) {
                debouncedNetworkCallRef.current.cancel();
            }
        };
    }, [prepareParams, refUrl]);
    
    const debouncedNetworkCall = useCallback(() => {
        if (debouncedNetworkCallRef.current) {
            debouncedNetworkCallRef.current();
        }
    }, []);

    const onChange = useCallback((id, value) => {
        if (id === 'clearType') {
            setClearTypeField(true);
            setType('');
        } else if (id === 'clearCity') {
            setClearCityField(true);
            setCity('');
        } else {
            const regex = /^[a-zA-Z0-9.*\-\s,()/]+$/;
            const isValidInput = (id === 'city' || id === 'type') || 
                                ((id !== 'city' && id !== 'type') && (value.match(regex) || value === ""));
            
            if (isValidInput) {
                // Update state based on field type
                switch (id) {
                    case 'city':
                        setCity(value);
                        break;
                    case 'type':
                        setType(value);
                        break;
                    case 'company':
                        setCompany(value);
                        break;
                    default:
                        break;
                }
                
                setClearCityField(false);
                setClearTypeField(false);
                setCurrentPageNo(1);
                setLastPage(6);
            }
        }
    }, []);

    const returnAddress = useCallback(({ contactPerson, address, area, landlineNumber, phoneNumber }) => {
        const dataToReturn = [
            contactPerson,
            address,
            area ? `${area}` : null,
            landlineNumber,
            phoneNumber
        ].filter(value => value);

        return dataToReturn.join(", ");
    }, []);

    const renderGarageItem = useCallback(({ item, index }) => {
        const { garageName, cityName, area } = item;
        const lowercaseArea = area?.toLowerCase();
        const lowercaseCityName = cityName?.toLowerCase();
        
        let displayCity = '';
        if (lowercaseArea?.startsWith(lowercaseCityName)) {
            displayCity = cityName;
        } else if (cityName && area) {
            displayCity = `${cityName}/${area}`;
        } else if (cityName && !area) {
            displayCity = `${cityName}`;
        } else if (area && !cityName) {
            displayCity = `${area}`;
        }

        return (
            <View style={styles.tableRow}>
                <Text style={[styles.tableCell, { flex: 1.2 }]}>{garageName}</Text>
                <Text style={[styles.tableCell, { flex: 1 }]}>{displayCity}</Text>
                <Text style={[styles.tableCell, { flex: 1.5 }]}>{returnAddress(item)}</Text>
            </View>
        );
    }, [returnAddress]);

    const renderGarageList = useCallback(() => {
        if (!networks.length) {
            return <Text style={styles.noResult}>No Results found!</Text>
        }

        return (
            <View style={styles.networkTable}>
                <View style={styles.tableHeader}>
                    <Text style={[styles.headerCell, { flex: 1.2 }]}>Garage Name</Text>
                    <Text style={[styles.headerCell, { flex: 1 }]}>City/Area</Text>
                    <Text style={[styles.headerCell, { flex: 1.5 }]}>Garage Address</Text>
                </View>
                <FlatList
                    data={networks}
                    renderItem={renderGarageItem}
                    keyExtractor={(item, index) => `${item.garageName}-${index}`}
                    showsVerticalScrollIndicator={false}
                    removeClippedSubviews={true}
                    maxToRenderPerBatch={10}
                    windowSize={10}
                    initialNumToRender={10}
                />
            </View>
        );
    }, [networks, renderGarageItem]);

    const downloadPdf = useCallback(() => {
        setLoading(true);
        const data = {
            planId: props.planId,
            enquiryId: props.enquiry?.enquiryId || '',
            searchText: company,
        };
        
        if (city && city.id) {
            data.cityId = city.id;
        }
        
        if (type && type.id) {
            data.garageId = type.id;
        }
        
        generatePlanGaragePdf(data, refUrl).then((res) => {
            setLoading(false);
            if (res && ValidationUtils.checkValueExists(res.signedUrl)) {
                Linking.openURL(res.signedUrl);
            }
        }).catch((err) => {
            console.log('Error downloading PDF:', err);
            setLoading(false);
        });
    }, [props.planId, props.enquiry?.enquiryId, company, city, type, refUrl]);

    const clear = useCallback((clearType) => {
        if (clearType === 'search') {
            setCompany('');
            setCurrentPageNo(1);
            setLastPage(6);
        }
    }, []);

    // Pagination handlers
    const prevPageHandler = useCallback((e, prevArgsObj) => {
        e.stopPropagation();
        e.preventDefault();

        const newPageNo = parseInt(currentPageNo) - 1;
        const newSkip = prevArgsObj.skip - prevArgsObj.limit;
        const params = prepareParams(newSkip, prevArgsObj.limit);

        if (prevArgsObj.hasPrev) {
            setLoading(true);
            getGarage(params, refUrl).then((response) => {
                if (response) {
                    const { items, ...paginationData } = response;
                    setNetworks(items || []);
                    setPagination(paginationData);
                    setPageNoError('');
                    setSkip(newSkip);
                    setLastPage(currentPageNo - 6 <= 0 ? 6 : (((currentPageNo - 6) % 5 === 0) ? (lastPage - 5) : lastPage));
                    setCurrentPageNo(newPageNo === 0 ? 1 : newPageNo);
                }
            }).catch((err) => {
                console.log('Error:', err);
            }).finally(() => {
                setLoading(false);
            });
        } else {
            setPageNoError('No prev Page');
        }
    }, [currentPageNo, lastPage, prepareParams, refUrl]);

    const nextPageHandler = useCallback((e, nextArgsObj) => {
        e.stopPropagation();
        e.preventDefault();

        const newPageNo = parseInt(currentPageNo) + 1;
        const newSkip = nextArgsObj.skip + nextArgsObj.limit;
        const params = prepareParams(newSkip, nextArgsObj.limit);

        if (nextArgsObj.hasNext && nextArgsObj.itemCount === 10) {
            setLoading(true);
            getGarage(params, refUrl).then((response) => {
                if (response) {
                    const { items, ...paginationData } = response;
                    setNetworks(items || []);
                    setPagination(paginationData);
                    setPageNoError('');
                    setSkip(newSkip);
                    setCurrentPageNo(newPageNo);
                    setLastPage((currentPageNo / 5) >= 1 ? 6 + parseInt(currentPageNo / 5) * 5 : 6);
                }
            }).catch((err) => {
                console.log('Error:', err);
            }).finally(() => {
                setLoading(false);
            });
        } else {
            setPageNoError('No Next Page');
        }
    }, [currentPageNo, prepareParams, refUrl]);

    const getPageNo = useCallback((e, getPageNoArgObj, findPageNo) => {
        e.stopPropagation();
        e.preventDefault();

        if (findPageNo && findPageNo > 0 && findPageNo <= getPageNoArgObj.totalNoOfPages && findPageNo !== currentPageNo) {
            const newSkip = findPageNo * getPageNoArgObj.limit - getPageNoArgObj.limit;
            const params = prepareParams(newSkip, getPageNoArgObj.limit);

            setLoading(true);
            getGarage(params, refUrl).then((response) => {
                if (response) {
                    const { items, ...paginationData } = response;
                    setNetworks(items || []);
                    setPagination(paginationData);
                    setPageNoError('');
                    setSkip(newSkip);
                    setCurrentPageNo(findPageNo);
                }
            }).catch((err) => {
                console.log('Error:', err);
            }).finally(() => {
                setLoading(false);
            });
        } else if (findPageNo && findPageNo > 0 && findPageNo === currentPageNo) {
            setPageNoError('This is current page');
        } else {
            setPageNoError('No page exist');
        }
    }, [currentPageNo, prepareParams, refUrl]);

    const skipPages = useCallback((type, count, getPageNoArgObj) => {
        const { totalNoOfPages, limit } = getPageNoArgObj;

        let newLastPage;
        if (type === 'prev') {
            newLastPage = lastPage - count;
        } else if (type === 'next') {
            newLastPage = lastPage + count;
        }

        if (!(newLastPage >= 5 && newLastPage <= totalNoOfPages)) {
            return;
        }

        const newPageNo = newLastPage - 5 > 0 ? newLastPage - 5 : currentPageNo;
        const newSkip = (newPageNo - 1) * 10;
        const params = prepareParams(newSkip, limit);

        setLoading(true);
        getGarage(params, refUrl).then((response) => {
            if (response) {
                const { items, ...paginationData } = response;
                setNetworks(items || []);
                setPagination(paginationData);
                setPageNoError('');
                setSkip(newSkip);
                setCurrentPageNo(newPageNo);
                setLastPage(newLastPage);
            }
        }).catch((err) => {
            console.log('Error:', err);
        }).finally(() => {
            setLoading(false);
        });
    }, [lastPage, currentPageNo, prepareParams, refUrl]);

    const renderMidPages = useCallback((totalNoOfPages, getPageNoArgObj) => {
        const pages = [];

        for (let i = lastPage - 5; i < lastPage; i++) {
            if (i > 0 && i <= totalNoOfPages) {
                pages.push(
                    <TouchableOpacity
                        key={i}
                        style={[styles.paginationPage, currentPageNo === i && styles.activePage]}
                        onPress={(e) => getPageNo(e, getPageNoArgObj, i)}
                    >
                        <Text style={[styles.pageText, currentPageNo === i && styles.activePageText]}>
                            {i}
                        </Text>
                    </TouchableOpacity>
                );
            }
        }
        return pages;
    }, [lastPage, currentPageNo, getPageNo]);

    const renderPagination = useCallback(() => {
        if (!pagination || typeof pagination !== 'object') return null;

        const { skip, limit, total_count, hasPrev, hasNext, item_count } = pagination;
        
        if (!limit || total_count === undefined) return null;

        let totalNoOfPages = Math.ceil(total_count / limit);
        
        if (total_count === 0) {
            totalNoOfPages = totalNoOfPages + 1;
        }

        const nextArgsObj = {
            hasNext: hasNext,
            skip: skip,
            limit: limit,
            itemCount: item_count
        };

        const prevArgsObj = {
            hasPrev: hasPrev,
            skip: skip,
            limit: limit
        };

        const getPageNoArgObj = {
            totalNoOfPages: totalNoOfPages,
            skip: skip,
            limit: limit
        };

        const isInRange = currentPageNo >= 1 && currentPageNo < 6;

        return (
            <View style={styles.paginationContainer}>
                {pageNoError ? <Text style={styles.pageErrorMsg}>{pageNoError}</Text> : null}
                
                <View style={styles.paginationLinks}>
                    {!isInRange && (
                        <>
                            <TouchableOpacity 
                                style={styles.paginationButton}
                                onPress={(e) => prevPageHandler(e, prevArgsObj)}
                            >
                                <Text style={styles.paginationButtonText}>« Prev</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.skipButton}
                                onPress={() => skipPages('prev', 5, getPageNoArgObj)}
                            >
                                <Text style={styles.skipButtonText}>«</Text>
                            </TouchableOpacity>
                        </>
                    )}

                    <View style={styles.pageNumbers}>
                        {renderMidPages(totalNoOfPages, getPageNoArgObj)}
                    </View>

                    {totalNoOfPages - lastPage - 1 >= 5 && (
                        <TouchableOpacity
                            style={styles.skipButton}
                            onPress={() => skipPages('next', 5, getPageNoArgObj)}
                        >
                            <Text style={styles.skipButtonText}>»</Text>
                        </TouchableOpacity>
                    )}
                    
                    {lastPage - 1 < totalNoOfPages && (
                        <TouchableOpacity 
                            style={styles.paginationButton}
                            onPress={(e) => nextPageHandler(e, nextArgsObj)}
                        >
                            <Text style={styles.paginationButtonText}>Next »</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </View>
        );
    }, [pagination, currentPageNo, lastPage, pageNoError, prevPageHandler, nextPageHandler, skipPages, renderMidPages]);

    // Memoize common props to prevent unnecessary re-renders
    const cityCommonProps = useMemo(() => ({
        fieldId: 'city',
        title: 'City',
        placeholder: 'Select City',
    }), []);

    const typeCommonProps = useMemo(() => ({
        fieldId: 'type',
        title: 'Garage Name',
        placeholder: 'Select Garage Name',
    }), []);

    // Memoize dropdown options to prevent unnecessary re-renders
    const cityOptions = useMemo(() => 
        (cities || []).map(item => ({
            ...item, 
            value: item.id, 
            label: item.name
        })), [cities]
    );

    const garageOptions = useMemo(() => 
        (garageName || []).map(item => ({
            ...item, 
            value: item.id, 
            label: item.name
        })), [garageName]
    );

    // Initial data load - runs once on mount
    useEffect(() => {
        if (initialLoadDone) return;
        
        const tempObj = { id: '', name: 'All' };

        // Load cities
        getCities(refUrl).then((res) => {
            if (res) {
                res.unshift(tempObj);
                setCities(res);
            }
        }).catch((err) => {
            console.log('Error fetching cities:', err);
        });

        // Load garage names
        getGarageNames(props.providerId, null, refUrl).then((res) => {
            if (res) {
                res.unshift(tempObj);
                setGarageName(res);
            }
        }).catch((err) => {
            console.log('Error fetching garage names:', err);
        });

        // Load initial garages
        const reqData = {
            city: '',
            cityId: '',
            searchText: '',
            planId: props.planId,
            skip: '0',
            limit: '10',
            garageId: '',
        };
        
        setLoading(true);
        getGarage(reqData, refUrl).then((res) => {
            if (res) {
                const { items, ...paginationData } = res;
                setNetworks(items || []);
                setPagination(paginationData);
            }
        }).catch((err) => {
            console.log('Error fetching garages:', err);
            setNetworks([]);
            setPagination({});
        }).finally(() => {
            setLoading(false);
            setInitialLoadDone(true);
        });
    }, [refUrl, props.providerId, props.planId, initialLoadDone]);
    
    // Update garage names when city changes
    useEffect(() => {
        if (!initialLoadDone) return;
        
        if (city) {
            const tempObj = { id: '', name: 'All' };
            getGarageNames(props.providerId, city?.id, refUrl).then((res) => {
                if (res) {
                    res.unshift(tempObj);
                    setGarageName(res);
                }
            }).catch((err) => {
                console.log('Error fetching garage names for city:', err);
            });
        }
    }, [city, props.providerId, refUrl, initialLoadDone]);
    
    // Handle filter changes - runs when filters change after initial load
    useEffect(() => {
        if (!initialLoadDone) return;
        
        // Call API whenever city or type changes (including when cleared)
        debouncedNetworkCall();
    }, [type, city, initialLoadDone, debouncedNetworkCall]);
    
    // Handle company search separately with validation
    useEffect(() => {
        if (!initialLoadDone) return;
        
        // For company search, only call if length > 2 or empty
        if (company.length > 2 || company === '') {
            debouncedNetworkCall();
        }
    }, [company, initialLoadDone, debouncedNetworkCall]);

    return (
        <View style={styles.container}>
            <View style={styles.quoteTabsGroupContent}>
                {props.garageListUrl && (
                    <View style={styles.networkBlockRight}>
                        <TouchableOpacity
                            style={styles.networkList}
                            onPress={() => Linking.openURL(props.garageListUrl)}
                        >
                            <Text style={styles.networkListText}>View Garage List</Text>
                        </TouchableOpacity>
                    </View>
                )}

                <View style={styles.networkRegion}>
                    <View style={styles.networkSelection}>
                        <View style={styles.cities}>
                            <CustomSelectDropdown
                                {...cityCommonProps}
                                options={cityOptions}
                                onSelect={value => onChange('city', value)}
                                showIndividualFields={false}
                                quickSuggestionEnabled={false}
                                isMultiSelect={false}
                            />
                        </View>
                        <View style={styles.type}>
                            <CustomSelectDropdown
                                {...typeCommonProps}
                                options={garageOptions}
                                onSelect={value => onChange('type', value)}
                                showIndividualFields={false}
                                quickSuggestionEnabled={false}
                                isMultiSelect={false}
                            />
                        </View>
                        <View style={styles.search}>
                            <Text style={styles.searchLabel}>{searchData.company.label}</Text>
                            <View style={styles.searchInputContainer}>
                                <TextInput
                                    style={styles.searchInput}
                                    placeholder={searchData.company.attributes.placeholder}
                                    value={company}
                                    onChangeText={(text) => onChange(searchData.company.fieldId, text)}
                                />
                                {company ? (
                                    <TouchableOpacity
                                        style={styles.clearSearch}
                                        onPress={() => clear('search')}
                                    >
                                        <Text style={styles.clearIcon}>×</Text>
                                    </TouchableOpacity>
                                ) : null}
                            </View>
                        </View>
                    </View>
                    <View style={styles.ntContainer}>
                        <Text style={styles.disclaimerText}>
                            *Garage list are subject to change as per the discretion of the Insurer.
                        </Text>
                        <TouchableOpacity style={styles.downloadButton} onPress={downloadPdf}>
                            <Text style={styles.downloadText}>Download PDF</Text>
                        </TouchableOpacity>
                    </View>
                    {renderGarageList()}
                    {networks && networks.length > 0 && renderPagination()}
                    {loading && <Loader />}
                </View>
            </View>
        </View>
    );
});

export default GarageDetails;