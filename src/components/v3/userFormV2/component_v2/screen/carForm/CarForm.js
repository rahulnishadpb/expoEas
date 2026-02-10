import React from "react";
import { View } from "react-native";
//@custom_hooks
import useUserFormStaticContext from "../../../hooks/useUserFormStaticContext";
import useUserFormContext from "../../../hooks/useUserFormContext";
//@components
import Form from "../../form/Form";
import FieldsSummaryWeb from "../../summary/FieldsSummaryWeb";
import Offer from "./Offer";
//@utils
import { PLAN_TYPE } from "../../../utils/constants";
import { isObject } from "../../../utils/formHelpers";
import { styles } from "./style";

const CarForm = () => {
   const { isMarketingPage, isCar } = useUserFormStaticContext();
   const {
      state: {
         activeScreenIdx,
         activeFormIdx,
         isFieldsSummaryDisabled,
         fieldValues = {},
         isOffer = {},
         isSingleForm
      },
   } = useUserFormContext();
   const isFirstScreen = activeScreenIdx === 0 && activeFormIdx === 0;
   
   const is = {
      offer:
         isOffer.isActive &&
         activeFormIdx >= isOffer.start?.formIdx &&
         activeScreenIdx >= isOffer.start?.screenIdx,
      thirdPartyPlan: isObject(fieldValues.planType)
         ? fieldValues.planType.id === PLAN_TYPE.THRID_PARTY
         : fieldValues.planType === PLAN_TYPE.THRID_PARTY,
   };

   return (
      <View style={styles.container}>
         <View style={[
            styles.screenContainer,
            (isMarketingPage && !isSingleForm) && styles.marketingPage
         ]}>
            {/* {isFieldsSummaryDisabled && !isFirstScreen && <ScreenBanner />} */}
            {!isFirstScreen && !isFieldsSummaryDisabled && <FieldsSummaryWeb />}
            <Form />
         </View>
         {is.offer && is.thirdPartyPlan ? <Offer /> : null}
      </View>
   );
};

export default CarForm;
