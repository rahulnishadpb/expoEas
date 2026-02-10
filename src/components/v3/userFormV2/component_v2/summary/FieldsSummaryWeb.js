import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import useUserFormStaticContext from "../../hooks/useUserFormStaticContext";
import useUserFormContext from "../../hooks/useUserFormContext";
import { getActiveScreen, getStepWiseSummary, isObject } from "../../utils/formHelpers";

const FieldsSummaryWeb = () => {
   const {
      userFormContextActions: { userForm },
      state,
      state: { steps },
   } = useUserFormContext();
   const { isMobile } = useUserFormStaticContext();
   const activeScreen = getActiveScreen(state) || {};

   if (steps.length == 0 || isMobile) {
      // disable Fields Summary
      return null;
   }

   function getStepStyle(stepNo) {
      if (stepNo === activeScreen.stepNo) {
         return "continue";
      } else if (stepNo < activeScreen.stepNo) {
         return "complete";
      } else {
         return "inactive";
      }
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

   const stepWiseFieldSummary = getStepWiseSummary(state);
   
   return (
      <ScrollView style={styles.stepsDetailsContainer}>
         <View style={styles.carPanelIcons}>
            <View style={styles.dashOneImg}>
               <Image
                  style={styles.imageFluid}
                  source={{ uri: "https://cdn.policybazaar.ae/pbuae/images/dashsecond.svg" }}
                  resizeMode="contain"
               />
            </View>
            <View style={styles.dashTwoImg}>
               <Image
                  style={styles.imageFluid}
                  source={{ uri: "https://cdn.policybazaar.ae/pbuae/images/dashedprime.svg" }}
                  resizeMode="contain"
               />
            </View>
            <View style={styles.carIcoBtm}>
               <Image
                  style={styles.imageFluid}
                  source={{ uri: "https://cdn.policybazaar.ae/pbuae/images/carfootico.svg" }}
                  resizeMode="contain"
               />
            </View>
         </View>
         
         <Text style={styles.heading}>Enter the following details</Text>
         
         <View style={styles.stepFlowOuter}>
            {steps.length > 0 &&
               steps
                  .filter(({ isFieldsSummary }) => isFieldsSummary)
                  .map((step, idx) => {
                     const { stepNo, stepLabel } = step;
                     const stepStatus = getStepStyle(stepNo);
                     
                     return (
                        <View
                           key={stepNo}
                           style={[
                              styles.stepCardCar,
                              stepStatus === "continue" && styles.stepContinue,
                              stepStatus === "complete" && styles.stepComplete,
                              stepStatus === "inactive" && styles.deActive,
                           ]}
                        >
                           <View style={styles.stepCountBox}>
                              <Text style={styles.stepCountText}>{stepNo}</Text>
                           </View>
                           
                           <View style={styles.stepCardData}>
                              <Text style={styles.stepLabelText}>{stepLabel}</Text>
                              
                              <View style={styles.stepCardChips}>
                                 {stepWiseFieldSummary[stepNo]?.map((fieldSummary) => {
                                    let fieldValue = isObject(fieldSummary.value)
                                       ? fieldSummary.value.name
                                       : fieldSummary.value;
                                    
                                    return (
                                       <TouchableOpacity
                                          key={fieldSummary.fieldId}
                                          style={[
                                             styles.chipItem,
                                             !fieldSummary.isActive && styles.chipsDisabled,
                                          ]}
                                          onPress={() => jumpToFieldScreen(fieldSummary)}
                                          disabled={!fieldSummary.isActive}
                                       >
                                          <Text
                                             style={[
                                                styles.chipText,
                                                !fieldSummary.isActive && styles.chipTextDisabled,
                                             ]}
                                          >
                                             {fieldValue}
                                          </Text>
                                       </TouchableOpacity>
                                    );
                                 })}
                              </View>
                           </View>
                        </View>
                     );
                  })}
         </View>
      </ScrollView>
   );
};

const styles = StyleSheet.create({
   stepsDetailsContainer: {
      flex: 1,
      padding: 16,
      backgroundColor: "#fff",
   },
   carPanelIcons: {
      flexDirection: "row",
      justifyContent: "space-around",
      alignItems: "center",
      marginBottom: 20,
      paddingVertical: 10,
   },
   dashOneImg: {
      width: 50,
      height: 50,
   },
   dashTwoImg: {
      width: 50,
      height: 50,
   },
   carIcoBtm: {
      width: 50,
      height: 50,
   },
   imageFluid: {
      width: "100%",
      height: "100%",
   },
   heading: {
      fontSize: 20,
      fontWeight: "bold",
      marginBottom: 20,
      color: "#333",
      textAlign: "left",
   },
   stepFlowOuter: {
      flex: 1,
   },
   stepCardCar: {
      flexDirection: "row",
      padding: 16,
      marginBottom: 16,
      borderRadius: 12,
      backgroundColor: "#fff",
      borderWidth: 2,
      borderColor: "#e0e0e0",
      shadowColor: "#000",
      shadowOffset: {
         width: 0,
         height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
   },
   stepContinue: {
      borderColor: "#4CAF50",
      backgroundColor: "#f1f8f4",
   },
   stepComplete: {
      borderColor: "#2196F3",
      backgroundColor: "#e3f2fd",
   },
   deActive: {
      borderColor: "#ccc",
      backgroundColor: "#f5f5f5",
      opacity: 0.6,
   },
   stepCountBox: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: "#4CAF50",
      justifyContent: "center",
      alignItems: "center",
      marginRight: 16,
   },
   stepCountText: {
      color: "#fff",
      fontSize: 18,
      fontWeight: "bold",
   },
   stepCardData: {
      flex: 1,
      justifyContent: "center",
   },
   stepLabelText: {
      fontSize: 16,
      fontWeight: "600",
      marginBottom: 12,
      color: "#333",
   },
   stepCardChips: {
      flexDirection: "row",
      flexWrap: "wrap",
      marginTop: 4,
   },
   chipItem: {
      backgroundColor: "#e3f2fd",
      paddingHorizontal: 14,
      paddingVertical: 8,
      borderRadius: 20,
      marginRight: 8,
      marginBottom: 8,
      borderWidth: 1,
      borderColor: "#2196F3",
   },
   chipsDisabled: {
      backgroundColor: "#e0e0e0",
      borderColor: "#ccc",
      opacity: 0.5,
   },
   chipText: {
      fontSize: 14,
      color: "#2196F3",
      fontWeight: "500",
   },
   chipTextDisabled: {
      color: "#999",
   },
});

export default FieldsSummaryWeb;

