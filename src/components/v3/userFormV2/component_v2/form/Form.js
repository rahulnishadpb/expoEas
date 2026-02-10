/**
 * @author Rahul Nishad
 * @component Form
 */
import React from "react";
import { View, Text, ScrollView, Keyboard, KeyboardAvoidingView, Platform } from "react-native";
//@custom_hooks
import useUserFormContext from "../../hooks/useUserFormContext";
//@utils
import { getActiveScreen } from "../../utils/formHelpers";
import { LOADER_CLASS, SWITCH_JOURNEY } from "../../utils/constants";
//@components
import Switch from "../switch/Switch";
import Loading from "../loading/Loading";
// import Summary from "../summary/Summary";
import SelectField from "../selectField/SelectField";
import Proceed from "../proceed/Proceed";
import FieldsSummary from "../summary/FieldsSummary";
import ProgressBar from "../progressBar/ProgressBar";
import SwitchJry from "../switchJry/SwitchJry";
import TrustIndicators from "../trustIndicators/car/TrustIndicators";
//@styles
import { styles } from "./style";
import ParseHTML from "../../common/parseHtml/car/ParseHTML";
import QuestionHeader from "../../../../v2/header/QuestionHeader";
import { useNavigation } from "@react-navigation/native";

const Form = () => {
   const { state = {} } = useUserFormContext();
   const navigator = useNavigation();
   const {
      activeScreenIdx,
      activeFormIdx,
      isLoading,
      formError,
      isFieldsSummaryDisabled,
      productId,
   } = state;
   const activeScreen = getActiveScreen(state);
   const is = {
      ["FIRST_SCREEN"]: activeScreenIdx === 0 && activeFormIdx === 0,
   };

   const onBackPressHandler = () => {
      navigator.goBack();
   };

   // Helper function to check if string contains HTML tags
   const containsHtml = (str) => {
      if (!str) return false;
      const htmlRegex = /<\/?[a-z][\s\S]*>/i;
      return htmlRegex.test(str);
   };

   

   return (
      <KeyboardAvoidingView 
         style={{ flex: 1 }} 
         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
         keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
         {
            isLoading && (
               <Loading className={LOADER_CLASS.LOADER_FORM} />
            ) /* loading for whole form */
         }
         <ScrollView 
            style={styles.fullCardRight} 
            onScroll={() => { Keyboard.dismiss()}}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ flexGrow: 1 }}
         >
         {!is.FIRST_SCREEN ? <Switch /> : <QuestionHeader onBackHandler={() => {
            onBackPressHandler();
         }} />}
         <ProgressBar />
         

         <View style={styles.fieldsBox}>


            <View style={styles.fieldsWrapperSection}>
               <View style={is.FIRST_SCREEN ? styles.fieldsWrapperSectionBox : {}}>

                  <View style={styles.fieldsWrapper}>
                     {activeScreen.screenHeading && (
                        <View style={{ marginTop: 16, marginBottom: 25 }}>
                           {containsHtml(activeScreen.screenHeading) ? (
                              <ParseHTML
                                 htmlContent={activeScreen.screenHeading}
                              />
                           ) : (
                              <Text style={{ fontSize: 20, color: '#253858', fontWeight: '700', textAlign: 'center' }}>
                                 {activeScreen.screenHeading}
                              </Text>
                           )}
                        </View>
                     )}
                     {
                        !is.FIRST_SCREEN && !isFieldsSummaryDisabled && (
                           <FieldsSummary />
                        )
                     }
                     {activeScreen.fields.map((field, idx) => {
                        if (field.isConstraintFulfill === false) return null;
                        return <SelectField field={field} idx={idx} key={field.fieldId} />; // note: key**** is must
                     })}
                     {activeScreen.isProceedBtn && <Proceed type={is.FIRST_SCREEN && 'carScreen1'} />}
                  </View>
               </View>
               {formError && <Text style={styles.screenError}>{formError}</Text>}
               {is.FIRST_SCREEN && <TrustIndicators />}
            </View>
         </View>
         </ScrollView>
      </KeyboardAvoidingView>
   );
};

export default Form;
