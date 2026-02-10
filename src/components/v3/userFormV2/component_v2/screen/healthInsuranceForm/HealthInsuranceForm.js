import React from "react";
import { View, Text, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
//@custom_hooks
import useUserFormContext from "./../../../hooks/useUserFormContext";
import useUserFormStaticContext from "../../../hooks/useUserFormStaticContext";
//@utils
import { getActiveScreen } from "../../../utils/formHelpers";
import { LOADER_CLASS } from "./../../../utils/constants";
//@components
import Switch from "./../../switch/Switch";
import Loading from "./../../loading/Loading";
import SelectField from "./../../selectField/SelectField";
import Proceed from "./../../proceed/Proceed";
import ProgressBar from "./../../progressBar/ProgressBar";
import { styles } from "./style";
import ParseHTML from "../../../common/parseHtml/ParseHTML";
import QuestionHeader from "../../../../../v2/header/QuestionHeader";
import { useNavigation } from "@react-navigation/native";
import TrustIndicators from "../../trustIndicators/health/TrustIndicators";

const HealthInsuranceForm = () => {
   const {
      state = {},
      userFormContextActions: { userForm },
   } = useUserFormContext();

   const { isMarketingPage, isHealth, isHomeVisit } = useUserFormStaticContext();

   const { activeScreenIdx, activeFormIdx, isLoading, formError, features } = state;
   const activeScreen = getActiveScreen(state);
   const isFirstScreen = activeScreenIdx === 0 && activeFormIdx === 0;

   const navigation = useNavigation();

   return (
      <KeyboardAvoidingView 
         style={{ flex: 1 }} 
         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
         keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
         <ScrollView 
            style={styles.container} 
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ flexGrow: 1 }}
         >
         {!isFirstScreen ? <Switch /> : <QuestionHeader onBackHandler={() => navigation.goBack()}/>}
         <ProgressBar />
         {isLoading && (
            <Loading className={LOADER_CLASS.LOADER_FORM} />
         )}
         <View style={[styles.cardField, isFirstScreen && styles.cardBox]}>
            {activeScreen.screenHeading && (
               <View style={!isFirstScreen ? {marginBottom: 20} : {marginBottom: 0}}>
                  <ParseHTML
                  htmlContent={activeScreen.screenHeading}
               />
               </View>
            )}
            <View style={styles.fieldsWrapper}>
               {activeScreen.fields.map((field, idx, fields) => {
                  if (field.isConstraintFulfill === false) return null;
                  return <SelectField field={field} idx={idx} key={field.fieldId} />;
               })}
            </View>
            {activeScreen.isProceedBtn && (
               <Proceed
                  key={activeFormIdx}
                  type={isFirstScreen && 'healthScreen1'}
               />
            )}
         </View>
         {formError && <Text style={styles.screenError}>{formError}</Text>}
         {isFirstScreen && <TrustIndicators />}
         </ScrollView>
      </KeyboardAvoidingView>
   );
};

export default HealthInsuranceForm;
