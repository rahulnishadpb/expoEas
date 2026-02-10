import React from "react";
import { View, Text, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
//@custom_hooks
import useUserFormContext from "../../../hooks/useUserFormContext";
//@utils
import { getActiveScreen } from "../../../utils/formHelpers";
import { LOADER_CLASS } from "../../../utils/constants";
//@components
import Proceed from "../../proceed/Proceed";
import SelectField from "../../selectField/SelectField";
import Loading from "../../loading/Loading";
import Switch from "../../switch/Switch";
import ScreenBanner from "../../screenBanner/ScreenBanner";
import { styles } from "./style";
import ParseHTML from "../../../common/parseHtml/term/ParseHTML";
import { useNavigation } from "@react-navigation/native";
import QuestionHeader from "../../../../../v2/header/QuestionHeader";
import TrustIndicators from "../../trustIndicators/investment/TrustIndicators";

const InvestmentForm = () => {
   const {
      state = {},
      userFormContextActions: { userForm },
   } = useUserFormContext();

   const { activeScreenIdx, activeFormIdx, isLoading, formError } = state;
   const activeScreen = getActiveScreen(state);
   const isFirstScreen = activeScreenIdx === 0 && activeFormIdx === 0;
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
            style={styles.container} 
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ flexGrow: 1 }}
         >
         {!isFirstScreen && <ScreenBanner />}
         <View style={styles.cardRight}>
            {!isFirstScreen ? <Switch /> : <QuestionHeader onBackHandler={onBackHandler}/>}
            {isLoading && (
               <Loading className={LOADER_CLASS.LOADER_FORM} />
            )}
            <View style={[styles.fieldContainer, isFirstScreen && styles.cardBox]}>
               {activeScreen.screenHeading && (
                  <ParseHTML
                     htmlContent={activeScreen.screenHeading}
                  />
               )}
               <View style={styles.fieldsWrapper}>
                  {activeScreen.fields.map((field, idx, fields) => {
                     if (field.isConstraintFulfill === false) return null;
                     return <SelectField field={field} idx={idx} key={field.fieldId} />;
                  })}
               </View>
               {activeScreen.isProceedBtn && <Proceed />}
            </View>
            {formError && <Text style={styles.screenError}>{formError}</Text>}
            {isFirstScreen && <TrustIndicators />}
         </View>
         </ScrollView>
      </KeyboardAvoidingView>
   );
};

export default InvestmentForm;
