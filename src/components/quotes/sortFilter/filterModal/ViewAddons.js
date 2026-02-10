import React, { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import debounce from 'lodash/debounce';
import { submitAddOnsAPI } from "../../actions/filterPopupActions";
import { setAddOns, setEnquiries } from "../../actions/QuoteActions";
import { findEnquiry } from "../../../../utilities/QuoteUtils.js";
import StorageUtils from "../../../../utilities/StorageUtils";
import StorageKeys from "../../../../utilities/keys/StorageKeys";
import AddonList from "../../addons/AddonList.js";

/**
 * Component for showing addons (golbal addons) as checkbox in right.
 *
 * @component
 * @addonItem
 * return (
 *   checkbox ()
 * )
 */
const ViewAddons = (props) => {
  const dispatch = useDispatch();
  const enquiries = useSelector(state => state.quotesReducer.enquiries);
  
  const isTermJourney = props.countryProductId === 5 || props.countryProductId === 6 || props.countryProductId === 14;
  const isCarJourney = props.countryProductId === 1;
  const isHealthV2Journey = props.countryProductId === 3;

  const [selectedAddons, setSelectedAddons] = useState(new Map());
  const [selectedOption, setSelectedOption] = useState({value:[]});

  useEffect(()=>{
    getSelectedAddons()
  },[enquiries]);

  useEffect(() => {
    initAddons();
  }, [selectedOption]);

  const getSelectedAddons = () => {
    const {enquiryId} = props;
    const enquiry = enquiries && enquiries.find((enquiry) => {
        return enquiry.enquiryId === enquiryId;
      });
      console.log("enquiryAddons", enquiry?.addOns);
    setSelectedOption({value:enquiry?.addOns})
    // selectedOption={{value: enquiry.addOns}}
  }


  // setAddons to state selectedAddons which is stored in enquiryApi (key = addOns)
  const initAddons = () => {
    // const { selectedOption } = props;
    if (selectedOption?.value && Array.isArray(selectedOption.value)
    ) {
      const selectedValue = new Map(selectedAddons);
      selectedValue.clear();
      for (let i = 0; i < selectedOption.value.length; i++) {
        selectedValue.set(
          selectedOption.value[i].addOnId,
          !selectedValue.get(selectedOption.value[i].addOnId)
        );
      }
      setSelectedAddons(selectedValue);
    }
  };

  /**
   * updatedAddons  calls the addonApi , enquiry and quotesApi and setthe updateddata
   * @param  {object} currentAddons
   */
  // use debounce ,as checkbox click not working properly coz of multiple api running in background
  const updateAddons = (currentAddons) => {

    const { getQuotes, countryProductId, enquiryId, enquiries } = props;
    const enquiry = findEnquiry(enquiries, enquiryId);
    const selectionObj = {};
    let addOns = [];
    if (currentAddons) {
      for (const key of currentAddons.keys()) {
        //if key is present in enquiry then we will  take the addonvalue from there.
        // we will push the rest addon as it is
        const addonExist = enquiry?.addOns?.filter((item) => item?.addOnId == key && item?.cover)
        if(addonExist?.length && isTermJourney){
          addOns.push({ 
                      term: addonExist?.[0]?.term || null,
                      cover: addonExist?.[0]?.cover || null,
                      addOnId: addonExist?.[0]?.addOnId || null
                    } )
        } else {
          addOns.push({
            addOnId: key,
          });
        }
      }
    }
    selectionObj.addOns = addOns;
    if (props.setLoadingStatus) {
      props.setLoadingStatus(true);
    }
     //Remove session id if any filter changes
     if (StorageUtils.getDataFromStorage(StorageKeys.SESSION_ID)) {
      StorageUtils.removeDataFromStorage(StorageKeys.SESSION_ID);
    }       
    //abort all v2 calls first
    if (props.abortV2Calls) {
      props.abortV2Calls();
    }
    submitAddOnsAPI(enquiryId, selectionObj)
      .then(() => {
        if (props.setLoadingStatus) {
          props.setLoadingStatus(false);
        }
        console.log("selectionObj", selectionObj);
        const updated = enquiries.map((enquiry) => {
          return enquiry.enquiryId === enquiryId
            ? { ...enquiry, addOns: selectionObj.addOns }
            : enquiries;
        });
        console.log("Selupdated", updated);
        // updating addons in enquiry and addons state in store.
        dispatch(setEnquiries(updated));
        dispatch(setAddOns(selectionObj.addOns));

        if (props.startTimer && (isCarJourney || isHealthV2Journey)) {
          props.startTimer();
        }
        if (getQuotes) {
          getQuotes(enquiries, enquiryId, countryProductId);
        }
      })
      .catch(() => {
        if (props.setLoadingStatus) {
          props.setLoadingStatus(false);
        }
      });
  };

  const debouncedUpdateAddons = useCallback(debounce(updateAddons, 1000), [enquiries]);

  /**
   * Called when checkbox item is pressed,
   * @param  {itemID}  addon id
   */
  const onPressItem = (event, itemID) => {
    let _selectedAddons = updateSelection(itemID);
    debouncedUpdateAddons(_selectedAddons);
  };

  const clearAddons = () => {
    setSelectedAddons(new Map())
    //while clearing all addons we dont need delay.
    updateAddons();
  }

  /**
   * update after addons is selected or removed,
   * @param  {id} id addon id
   * @param  {selectedAddons} selectedAddons state
   */
  const updateSelection = (id) => {
    let selectedOption = new Map(selectedAddons);
    if (selectedOption.has(id)) {
      selectedOption.delete(id, !selectedOption.get(id));
    } else {
      selectedOption.set(id, !selectedOption.get(id));
    }
    setSelectedAddons(selectedOption);
    return selectedOption;
  };

  return (
    <>
      <AddonList
        onChange={onPressItem}
        addons={props.addOns}
        selectedOption={selectedAddons}
        toggleDropdown = {props?.toggleDropdown?props.toggleDropdown : null}
        clearAll={clearAddons}
        title={isTermJourney ? 'Select Rider(s)':'Select Add-ons'}
      />
    </>
  );
};

export default ViewAddons;
