/**
 * @author Rahul Nishad
 * @component Screen
 */
//@library
import React, { useEffect } from "react";
import { View, Text } from "react-native";
//@custom_hooks
// import useUserFormStaticContext from "./reducer/useUserFormStaticContext";
import useUserFormContext from "../../hooks/useUserFormContext";
import { useCustomEventListener } from "../../../hooks/useCustomEvent";
// import { useCustomEventListener } from "../../hooks/useCustomEvent";
// import useIsomorphicLayoutEffect from "../../hooks/useIsomorphicLayoutEffect";
//@utils
import { resetLeadDetails, isEnquiryCached, isLeadId, storeMuidInCache } from "../../utils/formHelpers";
import { CountryProductIds, JOURNEY_SOURCE, STORAGE_CHANGE } from "../../utils/constants";
import { queryStringToObject } from "../../../utils/utils";
//@components
// import ScreenBanner from "../screenBanner/ScreenBanner";
// import Form from "../form/Form";
import CarForm from "./carForm/CarForm";
import TravelForm from "./travelForm/TravelForm";
import HomeInsuranceForm from "./homeInsurance/HomeInsuranceForm";
import HealthInsuranceForm from "./healthInsuranceForm/HealthInsuranceForm";
import TermInsuranceForm from "./termInsuranceForm/TermInsuranceForm";
import InvestmentForm from "./investmentForm/InvestmentForm";
import { pekoAndNiSourceIds } from "../../../services/ThirdPartyConstants";
import { styles } from "./travelForm/style";
import HomeVisitThankYou from "./homeVisitThankYou/HomeVisitThankYou";

const {
   CAR_INSURANCE,
   TRAVEL_INSURENCE,
   CREDIT_CARDS,
   PERSONAL_LOANS,
   CAR_LOANS,
   BANK_ACCOUNTS,
   INTERNATIONAL_MORTRAGES_LOANS,
   TERM_INSURANCE,
   INVESTMENT,
   HOME_INSURANCE,
   HEALTH_INSURANCE,
   CRITICAL_ILLNESS,
   TW_INSURANCE,
   GROUP_HEALTH,
   SME_INSURANCE,
   GROUP_LIFE,
   YACHT_INSURANCE,
   MARINE_INSURANCE,
   FIRE_ALLIED_PERILS,
   BUSINESS_INTERRUPTION_INSURANCE,
   D_AND_O,
   MEDICAL_MALPRACTICE,
   COMMERCIAL_GENERAL_LIABILITY,
   CYBER_RISK_INSURANCE,
   WORKMEN_COMPENSATION,
   PROFESSIONAL_INDEMNITY,
   COMMERCIAL_CRIME_INSURANCE,
   PRODUCT_LIABILITY,
   CONSTRUCTION_ALL_RISK,
   ERECTION_ALL_RISK,
   MACHINERY_BREAKDOWN,
   CONTRACTORS_PLANT_MACHINERY,
   EVENT_INSURANCE,
   MOTOR_FLEET_INSURANCE,
   TRADE_CREDIT_INSURANCE,
   PUBLIC_LIABILITY,
   INCOME_PROTECTION
} = CountryProductIds;

const Screen = () => {
   const {
      state = {},
      userFormContextActions: { userForm },
   } = useUserFormContext();

   /**
    * Listen for journeySource Custom Event
    */
   useCustomEventListener(JOURNEY_SOURCE, (event) => {
      const { detail } = event;
      if (detail) {
         userForm.setLeadSource(detail.source);
      }
   });

   /**
    * @usecase : to handle the cachedEnquiryId case
    * listen "storageChange" Custom Event to trigger retrieveCacheData action.
    */
   useCustomEventListener(STORAGE_CHANGE, (event) => {
      if (event.detail?.isModified && event.detail?.triggerBy == "USER_CACHED") {
         userForm.retrieveCacheData();
      }
   });

   const { activeScreenIdx, activeFormIdx, isFieldsSummaryDisabled, productId, queryParams } = state;
   const isFirstScreen = activeScreenIdx === 0 && activeFormIdx === 0;

   useEffect(() => {
      const sourceId = parseInt(queryParams?.sourceId);
      const isNetworkOrPeko = pekoAndNiSourceIds.includes(sourceId);
      const resetMobileNumber = false; // React Native doesn't have sessionStorage
      const search = ""; // React Native doesn't have window.location
      const { muid, uid} = queryStringToObject(search) || {};
      /**
       * stop loading on mount
       */
      userForm.setLoading(false);

      if (!isEnquiryCached() && !isLeadId() && !isNetworkOrPeko && !resetMobileNumber) {
         /**
          * @usecase : resetLeadDetails in mount phase of userForm , except in cachedEnquiry & leadId case.
          */
         resetLeadDetails();
      }
    
      /**
       * Cache the `muid` value as 'mobileNumber' if both `muid` and `uid` are present
       */
      if (muid && uid) {
         storeMuidInCache(muid);
      }

      /**
       * Retrieve Field Cached value from storage on mount
       */
      userForm.retrieveCacheData();

      return () => {
         /**
          * handle sideEffect of recentSearches causing mount and unmount of userForm_v2.
          */
         if (!isEnquiryCached() && !isLeadId() && !isNetworkOrPeko && !resetMobileNumber) {
            resetLeadDetails();
         }
         userForm.setLoading(false);
      };
   }, []);

   /**
    * Important
    */

   if (!productId) return <Text style={styles.errorText}>Something Went Wrong ....</Text>;
   if(state.homeVisitThankYouScreen.isVisible) return <HomeVisitThankYou/>

   switch (parseInt(productId)) {
      case CAR_INSURANCE:
         return <CarForm />;
      case TRAVEL_INSURENCE:
         return <TravelForm />;
      case TERM_INSURANCE:
         return <TermInsuranceForm />;
      case INCOME_PROTECTION:
      case INVESTMENT:
         return <InvestmentForm />;
      case HOME_INSURANCE:
         return <HomeInsuranceForm />;
      case HEALTH_INSURANCE:
         return <HealthInsuranceForm />;
      default:
         return <Text style={styles.errorText}>Something Went Wrong ....</Text>;
   }
};

export default Screen;
