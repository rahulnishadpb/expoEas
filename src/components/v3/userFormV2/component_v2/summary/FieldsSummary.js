import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import useUserFormContext from "../../hooks/useUserFormContext";
import useUserFormStaticContext from "../../hooks/useUserFormStaticContext";
import { getActiveScreen, isObject, getStepWiseSummary } from "../../utils/formHelpers";
import { styles } from "./style";

const FieldsSummary = () => {
   const {
      userFormContextActions: { userForm },
      state,
      state: { steps },
   } = useUserFormContext();

   const { isMobile } = useUserFormStaticContext();
   const activeScreen = getActiveScreen(state) || {};
   const [toogleMore, setToogleMore] = useState(false);

   if (steps.length == 0 || !activeScreen.stepNo || !isMobile) {
      // disable Fields Summary
      return null;
   }

   /**
    * @note : forward jump prohibited
    */
   const jumpToFieldScreen = (field) => {
      const { screenidx, formidx, isActive } = field;
      if (isActive) {
         userForm.setForm(formidx);
         userForm.setScreen(screenidx);
      }
   };

   const toogleMoreHandler = () => {
      setToogleMore((prevState) => !prevState);
   };

   const stepWiseFieldSummary = getStepWiseSummary(state);

   return (
      <>
         {Object.keys(stepWiseFieldSummary).length > 0 && steps.length > 0 ? (
            <View style={styles.fieldSummary}>
               <View style={styles.fieldSummaryCard}>
                  {steps.length > 0 &&
                     steps
                        .filter(({ isFieldsSummary }) => isFieldsSummary)
                        .map(({ stepNo = 0, stepLabel = "" }, idx) => {
                           if (!toogleMore && idx > 0) return null;
                           return (
                              <View style={styles.fieldSummaryWrapper} key={stepNo}>
                                 {stepWiseFieldSummary[stepNo] &&
                                 stepWiseFieldSummary[stepNo].length > 0 ? (
                                    <>
                                       <View style={styles.preSeparator}>
                                          <Text style={styles.preSeparatorText}>
                                             {stepLabel || "Summary"}
                                          </Text>
                                       </View>
                                       <View style={styles.fieldSummaryBox}>
                                          {stepWiseFieldSummary[stepNo]?.map((fieldSummary) => {
                                             let fieldValue = isObject(fieldSummary.value)
                                                ? fieldSummary.value.name
                                                : fieldSummary.value;
                                             return (
                                                <TouchableOpacity
                                                   style={[
                                                      styles.fieldSummaryItems,
                                                      fieldSummary.isActive && styles.activeField
                                                   ]}
                                                   onPress={() => jumpToFieldScreen(fieldSummary)}
                                                   key={fieldSummary.fieldId}
                                                >
                                                   <Text style={styles.fieldValue}>{fieldValue}</Text>
                                                </TouchableOpacity>
                                             );
                                          })}
                                       </View>
                                    </>
                                 ) : null}
                              </View>
                           );
                        })}
               </View>
               {isMobile && Object.keys(stepWiseFieldSummary).length > 1 && (
                  <View style={styles.fieldSummaryBottom}>
                     <TouchableOpacity 
                        style={styles.btnBgBorder} 
                        onPress={toogleMoreHandler}
                     >
                        <Text style={styles.btnText}>
                           {toogleMore ? "See less" : "See more"}
                        </Text>
                     </TouchableOpacity>
                  </View>
               )}
            </View>
         ) : null}
      </>
   );
};

export default FieldsSummary;
