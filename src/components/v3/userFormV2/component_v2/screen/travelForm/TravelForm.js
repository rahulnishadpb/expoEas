/**
 * @author Rahul Nishad
 * @component Form
 */
import React from "react";
import { View, Text, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
//@custom_hooks
import useUserFormContext from "../../../hooks/useUserFormContext";
//@utils
import { getActiveScreen } from "../../../utils/formHelpers";
import { LOADER_CLASS } from "../../../utils/constants";
//@components
import Switch from "../../switch/Switch";
import Loading from "../../loading/Loading";
// import Summary from "../summary/Summary";
import SelectField from "../../selectField/SelectField";
import Proceed from "../../proceed/Proceed";
// import FieldsSummary from "../summary/FieldsSummary";
import ProgressBar from "../../progressBar/ProgressBar";
import { styles } from "./style";
import QuestionHeader from "../../../../../v2/header/QuestionHeader";
import { useNavigation } from "@react-navigation/native";
import ParseHTML from "../../../common/parseHtml/ParseHTML";
import TrustIndicators from "../../trustIndicators/travel/TrustIndicators";

const TravelForm = () => {
   const {
      state = {},
      userFormContextActions: { userForm },
   } = useUserFormContext();

   const { activeScreenIdx, activeFormIdx, isLoading, formError } = state;
   const activeScreen = getActiveScreen(state);
   const isFirstScreen = activeScreenIdx === 0 && activeFormIdx === 0;

   const screenStyle = isFirstScreen ? styles.travelCardFull : styles.travelFormikContainer;

   const navigation = useNavigation();

   const onBackHandler = () => {
      navigation.goBack();
   };

   return (
      <KeyboardAvoidingView 
         style={{ flex: 1 }} 
         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
         keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
         <ScrollView 
            style={screenStyle}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ flexGrow: 1 }}
         >
         {!isFirstScreen ? <Switch /> : <QuestionHeader onBackHandler={onBackHandler}/>}
         <ProgressBar />
         {
            isLoading && (
               <Loading className={LOADER_CLASS.LOADER_FORM} />
            ) /* loading for whole form */
         }
         <View style={[styles.travelCardField, isFirstScreen && styles.cardBox]}>
            <View style={{marginBottom: 20}}>
            {activeScreen?.screenHeading && (
               <ParseHTML
                  htmlContent={activeScreen?.screenHeading}
               />
            )}
            </View>
            <View style={styles.fieldsWrapper}>
               {activeScreen.fields.map((field, idx) => {
                  if (field.isConstraintFulfill === false) return null;
                  return <SelectField field={field} idx={idx} key={field.fieldId} />; // note: key**** is must
               })}
               {activeScreen.isProceedBtn && <Proceed />}
            </View>
            {formError && <Text style={styles.screenError}>{formError}</Text>}
         </View>
         {isFirstScreen && <TrustIndicators />}
         </ScrollView>
      </KeyboardAvoidingView>
   );
};

export default TravelForm;
