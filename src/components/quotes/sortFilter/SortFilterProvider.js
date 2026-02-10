import React, { createContext, useContext, useEffect, useState, useRef } from 'react';
import { useSelector, useDispatch, shallowEqual } from 'react-redux';
import StorageUtils from '../../../utilities/StorageUtils';
import StorageKeys from '../../../utilities/keys/StorageKeys';
import { updateEnquiry } from '../../v2/quotesV2/api/quoteApiCall.js';
import { getQuotesList, filterDefaultData, sortDefaultData } from '../../../utilities/QuoteUtils.js';
import { applyFilters, getFilterList, saveFiltersSort, setFiltersData } from '../actions/filterPopupActions.js';
import { setEnquiries } from '../actions/QuoteActions';
import Checkbox from './filterUi/Checkbox';
import Radio from './filterUi/Radio';
import SliderV2 from './filterUi/SliderV2';
import MultiSelectRadio from './filterUi/MultiSelectRadio';
import { COUNTRY_PRODUCT_IDS } from '../../../utilities/Constants.js';
import CarValuePopup from './filterUi/CarValuePopup.js';

const SORT_OPERATION_ID = 2;
const SortFilterContext = createContext({});
export const useSortFilter = () => useContext(SortFilterContext);


function SortFilterProvider( props ) {
  const dispatch = useDispatch();
  
  // Select state using useSelector with shallowEqual to prevent unnecessary rerenders
  const {
    enquiryId,
    enquiries,
    filtersData,
    countryProductId,
    enqFilters,
    sorts,
    quotes: quotesArray,
    refUrl,
  } = useSelector(state => ({
    enquiryId: state.quotesReducer.enquiryId,
    enquiries: state.quotesReducer.enquiries,
    filtersData: state.filterpopupReducer.filtersData,
    countryProductId: state.quotesReducer.countryProductId,
    enqFilters: state.filterpopupReducer.filters,
    sorts: state.filterpopupReducer.sorts,
    quotes: state.quotesReducer.quotes,
    refUrl: state.quotesReducer.refUrl,
  }), shallowEqual);

  const {
    getQuotes,
    closeFilter,
    children,
    filterMasterID,
    filterIndex,
    abortV2Calls,
    initEnquiriesAndQuotes,
    maxSelections,
  } = props;

  // Dispatch actions
  const updateFilterData = (filtersData) => dispatch(setFiltersData(filtersData));
  const updatedFilterSort = (filter, sort) => dispatch(saveFiltersSort(filter, sort));
  const updateEnquiries = (updateData) => dispatch(setEnquiries(updateData));

  const [selectedIndex, setSelectedIndex] = useState(filterIndex || 0);
  const [filterValues, setFilterValues] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState();
  const [globalFilter, setGlobalFilter] = useState(enqFilters);
  const [globalSorts, setGlobalSorts] = useState(sorts)
  const [loading, setLoading] = useState(false);
  const [disableApply, setDisableApply] = useState(false); 
  const [quotes, setQuotes] = useState(null);  
  const [enqObj, setEnqObj] = useState(null);
  const prevEnqFiltersRef = useRef(enqFilters);
 

  useEffect(() => {
    setQuotes(getQuotesList(quotesArray));

    let gettingFilterAtIndex0 = filtersData?.[selectedIndex];
    setSelectedFilter(gettingFilterAtIndex0);
    if (gettingFilterAtIndex0?.values) {
      setFilterValues(gettingFilterAtIndex0?.values);
    } else {
      callFiltersApi(gettingFilterAtIndex0);
    }
    renderFilterSortValue()
  }, []);

  useEffect(() => {
    // Only update if enqFilters actually changed (deep comparison)
    // Prevent infinite loops by comparing JSON stringified values
    const prevFiltersStr = JSON.stringify(prevEnqFiltersRef.current);
    const newFiltersStr = JSON.stringify(enqFilters);
    if (prevFiltersStr !== newFiltersStr) {
      setGlobalFilter(enqFilters);
      prevEnqFiltersRef.current = enqFilters;
    }
  }, [enqFilters]);

  /**
   * @desc setting filterValue state, fetching a filter path if not already
   * @param {object} data
   * @param {Number}  index
   */
  async function displayFilterValue( data, index ) {

    if (data?.values) {
      setFilterValues(data.values);
      setSelectedFilter(data);
      setSelectedIndex(index)

    } else {
      let isValueExist = filtersData?.filter(item => item.filterSortMasterId === data.filterSortMasterId)[0]?.values;
      if (!!isValueExist) {
        setFilterValues(isValueExist);
        setSelectedFilter(data);
        setSelectedIndex(index)
      } else {
        await callFiltersApi(data);
        setSelectedFilter(data);
        setSelectedIndex(index)
      }
    }
  }

  async function callFiltersApi(data) {
    let getFilterVal = await getFilterList(data?.path, countryProductId, enquiryId, data?.params, enquiries?.[0], quotes, refUrl)
    let updatedFilter = filtersData
      ?.map(item => item.filterSortMasterId === data?.filterSortMasterId
        ? { ...item, values: getFilterVal }
        : item
      );
    setFilterValues(getFilterVal);
    updateFilterData(updatedFilter);
  }

  /**
   * @param {object} item
   * @param {Number}  id
   */
  function onChange( item, id ) {
    let updatedGlobalFilter = globalFilter;
    let type = selectedFilter?.fieldType;
    let _sorts;
    let filterExists = false;
    if (type === 'radio') {
      if (selectedFilter?.operationTypeId === SORT_OPERATION_ID) {
        _sorts = [{ filterSortMasterId: item.id, value: '' }]
        setGlobalSorts(_sorts);
      } else {
        updatedGlobalFilter = globalFilter.map(( data ) => {
          if (data.filterSortMasterId === selectedFilter?.filterSortMasterId) {
            filterExists = true;
            return { ...data, values: [item.id.toString()] }
          } else return data;
        });
        if (!filterExists) {
          updatedGlobalFilter.push({
            filterSortMasterId: selectedFilter.filterSortMasterId,
            values: [item.id.toString()],
          });
        }
      }
    } else if (type === 'multiSelectRadio') {
      updatedGlobalFilter = globalFilter.map(( data ) => {
        if (data.filterSortMasterId === selectedFilter.filterSortMasterId) {
          let updatedValues = data.values.map(( value ) => {
            if (value.id === id) {
              return { ...value, values: [item.value.toString()] };
            } else {
              return value;
            }
          });
          return { ...data, values: updatedValues };
        } else {
          return data;
        }
      });
    } else if (type === 'checkbox') {
      updatedGlobalFilter = globalFilter.map(( data ) => {
        if (data.filterSortMasterId === selectedFilter.filterSortMasterId) {
          filterExists = true;
          const itemIndex = data.values.indexOf(item.id.toString());
          if (itemIndex !== -1) {
            // If the item is present, remove it
            return { ...data, values: [...data.values.slice(0, itemIndex), ...data.values.slice(itemIndex + 1)] };
          } else {
            // If the item is not present, check selection limit before adding
            if (maxSelections && maxSelections !== Infinity && data.values.length >= maxSelections) {
              // Selection limit reached, don't add the item
              return data;
            }
            // If the item is not present, add it
            return { ...data, values: [...data.values, item.id.toString()] };
          }
        } else return data;
      }).filter(({ values }) => values?.length > 0);
      if (!filterExists) {
        // Check selection limit for new filter
        if (maxSelections && maxSelections !== Infinity && 1 > maxSelections) {
          // Selection limit reached, don't create new filter
          return;
        }
        updatedGlobalFilter.push({
          filterSortMasterId: selectedFilter.filterSortMasterId,
          values: [item.id.toString()],
        });
      }
    } else if (type === 'slider') {
      updatedGlobalFilter = globalFilter.map((data) => {
        if (data.filterSortMasterId === selectedFilter.filterSortMasterId) {
          filterExists = true;
          let newItem = 0
          if(countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_1 && data?.filterSortMasterId == 5) {
            newItem = item?.filter?.find((filterValue) => filterValue?.filterSortMasterId == 5)?.values?.[0]
          }
          if (!!data.values?.length) {
            // If the item is present, replace it with an updated value
            return { ...data, values: [newItem ? newItem.toString() : item && item.toString()] };
          }
        } else {
          return data;
        }
      });
      if (!filterExists) {
        updatedGlobalFilter.push({
          filterSortMasterId: selectedFilter.filterSortMasterId,
          values: [newItem ? newItem.toString() : item && item.toString()],
        });
      }
    }
    setGlobalFilter(updatedGlobalFilter);
  }

  function updateEnquiryObj(obj) {
    if (!enquiryId) {
      console.error("Enquiry ID is required to update the enquiry.");
      return;
    }
    setEnqObj(obj);
  }
   
  function renderFilterSortValue( screenType = null ) {
    let type = selectedFilter?.fieldType;
    let typeComponent = <></>
    switch (type) {
      case 'checkbox' :
        typeComponent =
          <Checkbox
            filter={selectedFilter}
            value={filterValues}
            onChange={onChange}
            enqFilters={globalFilter}
            viewedOn={screenType}
            maxSelections={maxSelections}
          />
        break;
      case 'radio' :
        typeComponent =
          <Radio
            filter={selectedFilter}
            value={filterValues}
            onChange={onChange}
            enqFilters={globalFilter}
            enqSorts={globalSorts}
            viewedOn={screenType}
          />
        break;
      case 'multiSelectRadio' :
        typeComponent =
          <MultiSelectRadio
            filters={selectedFilter}
            value={filterValues}
            onChange={onChange}
            enqFilters={globalFilter}
            viewedOn={screenType}
          />
        break;
      case 'slider' :
        typeComponent = (selectedFilter?.filterSortMasterId == 5 && countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_1) ?
          <CarValuePopup
            filter={globalFilter}
            updateFilters={onChange}
          /> :
          <SliderV2
            filter={selectedFilter}
            value={filterValues}
            enqFilters={globalFilter}
            onChange={onChange}
            viewedOn={screenType}
            setDisableApply={setDisableApply}
          />
        break;
      default:
        break;
    }
    return typeComponent;

  }

  /**
   * @desc saving filter and sorts value in enquiry, fetched the quotes API accordingly.
   * @param {Boolean} reset
   */
  async function applyFilterAndSort( reset = false, updatedSort, clearFilter ) {
    try {
      setLoading(true)
      StorageUtils.removeDataFromStorage(StorageKeys.SESSION_ID);
      StorageUtils.removeDataFromStorage(StorageKeys.RETRY);
      //abort all v2 calls first
      if (props.abortV2Calls) {
        props.abortV2Calls();
      }
      let _filter = reset ? [] : clearFilter ? globalFilter.filter((f) => f.filterSortMasterId !== clearFilter.filterSortMasterId) : globalFilter;
      let _sorts = reset ? [] : updatedSort ? updatedSort : globalSorts;
      let removeEmptyValueFilter = _filter?.filter(item => item.values?.length !== 0);
      let isUpdateEnquiry = false;
      if (enqObj) {
        let res = await updateEnquiry({ ...enqObj, enquiryId }, refUrl, countryProductId);
        if (res?.data.success) {
          isUpdateEnquiry = true;
        } 
      }
      
      let applyFilter = await applyFilters(enquiryId, removeEmptyValueFilter, _sorts, enquiries?.[0], refUrl);
      if (applyFilter?.success) {
        const filtersValue = reset ? filterDefaultData?.[countryProductId] || [] : _filter;
        const sortsValue = reset ? sortDefaultData?.[countryProductId] || [] : _sorts;
        const updated = enquiries.map(( enquiry ) => {
          return enquiry.enquiryId === enquiryId
            ? {
              ...enquiry,
              filters: reset ? filterDefaultData?.[countryProductId] || [] : removeEmptyValueFilter ,
              sorts: sortsValue,
              isUserFilterApplied:  reset ? enquiry?.isUserFilterApplied : ( removeEmptyValueFilter?.length > 0 || _sorts?.length > 0 )
            }
            : enquiry;
        });

        updateEnquiries(updated);
        updatedFilterSort(filtersValue, sortsValue);
        if (isUpdateEnquiry && initEnquiriesAndQuotes) {
           initEnquiriesAndQuotes({
              enquiryId: props.enquiryId,
              countryProductId: props.countryProductId,
            });
        } else {
          setTimeout(
            () => getQuotes(updated, enquiryId, countryProductId, null, "", false, false, true),
            200
          );
        }
        
      }

      closeFilter();
    } catch (e) {
      console.log("something went wrong while saving filter", e);
      setLoading(false);
    } finally {
    }
  }

  const sortFilter = {
    displayFilterValue,
    applyFilterAndSort,
    renderFilterSortValue,
    selectedIndex,
    loading,
    filtersData,
    enquiryId,
    enquiries,
    closeFilter,
    countryProductId,
    onChange,
    globalSorts,
    globalFilter,
    abortV2Calls,
    disableApply,
    setGlobalSorts,
    updateEnquiryObj,
    initEnquiriesAndQuotes,
  }
  return (
    <SortFilterContext.Provider value={sortFilter}>
      {children}
    </SortFilterContext.Provider>
  )
}

export default SortFilterProvider;
