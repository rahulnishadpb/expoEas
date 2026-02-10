//@libraries
import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, Dimensions } from "react-native";
//@utils
import { deepClone, validateField } from "../../../../utils/formHelpers";
import { COUNT_ACTION_TYPE } from "../../../../utils/constants";
//@styles
import { styles } from "./style";

const { width: screenWidth } = Dimensions.get("window");
const isMobile = screenWidth < 768;

/**
 * Initialize State
 * @param {object} field
 * @param {array | undefined | null} value
 * @returns
 */
const initializeState = (field, value) => {
   const repeatField = deepClone(field);
   let fieldId = repeatField.fieldId;
   let fieldHeading = repeatField.fieldHeading || "";
   if (Array.isArray(value) && value.length > 0) {
      return value.map((_field, idx) => {
         if (repeatField.fieldIdType === "macro") {
            fieldId = repeatField.fieldId.replace("{{idx}}", idx + 1);
            fieldHeading = repeatField.fieldHeading?.replace("{{idx}}", idx + 1);
         }
         return { ...repeatField, fieldId, fieldHeading, value: _field ? _field[fieldId] : null };
      });
   }

   if (repeatField.fieldIdType === "macro") {
      fieldId = fieldId.replace("{{idx}}", 1);
      fieldHeading = repeatField.fieldHeading?.replace("{{idx}}", 1);
   }
   return [{ ...repeatField, fieldHeading, fieldId }];
};

const MemberDetails = (props) => {
   const {
      fieldHeading = "",
      fieldId,
      fieldIdx,
      attributes = {},
      value,
      error,
      onChange = () => null,
      productId,
      isMobile: isMobileProp,
      validations,
      FieldsComponent,
   } = props;

   const {
      width = "100%",
      repeatingField,
      repeatingFieldHeading,
      maxMember,
      minMember,
   } = attributes;

   const [member, setMember] = useState(() => initializeState(repeatingField, value));
   const { ADD, SUBTRACT } = COUNT_ACTION_TYPE;

   useEffect(() => {
      /**
       * Sync with central state on mount and when dependency changes
       *
       */
      const _value = member.map((field) => {
         if (field.value && (!field.error || field.error.isValid))
            return { [field.fieldId]: field.value };
         else return null;
      });
      onChange(_value, fieldId, fieldIdx, error && !error.isValid);
   }, [member]);

   useEffect(() => {
      /**
       * Validate the field on change
       */
      if (error && !error.isValid) {
         const updatedMember = member.map((field) => {
            const _error = validateField(field, field.value);
            return { ...field, error: _error };
         });
         setMember(updatedMember);
      }
   }, [error && error.isValid]);

   /**
    * Handles the addition or subtraction of members in the form.
    * @param {string} type - The type of operation to perform. Can be "add" or "subtract".
    * @returns {void}
    */
   const memberHandler = (type) => {
      /**
       * Restrict the addition or subtraction of members based on the min and max member count.
       */
      if (type === ADD && member.length < maxMember && (!error || error.isValid))
         setMember((prevMember) => {
            let fieldId = repeatingField.fieldId;
            let fieldHeading = repeatingField.fieldHeading || "";
            if (repeatingField.fieldIdType === "macro") {
               fieldId = fieldId.replace("{{idx}}", member.length + 1);
               fieldHeading = fieldHeading?.replace("{{idx}}", member.length + 1);
            }
            return [...prevMember, { ...repeatingField, fieldId, fieldHeading }];
         });
      else if (type === SUBTRACT && member.length > minMember) {
         if (member.length > 0) {
            setMember((prevMember) => {
               return prevMember.slice(0, prevMember.length - 1);
            });
         }
      }
   };

   /**
    * Handles the custom date value for a member field.
    *
    * @param {string} value - The new value for the date field.
    * @param {string} _fieldId - The ID of the field being updated.
    * @param {number} _fieldIdx - The index of the field being updated.
    * @returns {void}
    */
   const customDateHandler = (value, _fieldId, _fieldIdx) => {
      const updatedMember = member.map((field, idx) => {
         if (idx === _fieldIdx && field.fieldId === _fieldId) {
            const error = validateField(field, value);
            return { ...field, value, error };
         }
         return field;
      });
      setMember(updatedMember);
   };

   /**
    * repeating field handler
    * @returns {React.JSX.Element}
    */
   const repeatingFieldHandler = (field, fieldIdx) => {
      const fieldProps = {
         ...field,
         fieldIdx,
         productId,
         isMobile: isMobileProp || isMobile,
         onChange: customDateHandler,
      };

      return FieldsComponent ? (
         <FieldsComponent
            key={"field_v2" + "-" + fieldProps.fieldId}
            field={field}
            fieldProps={fieldProps}
         />
      ) : null;
   };

   const isSubtractDisabled = member.length === minMember;
   const isAddDisabled = (error && !error.isValid) || member.length === maxMember;
   const isMembersField = fieldId === "members";

   return (
      <View style={[styles.container, { width }]}>
         <View style={styles.topSection}>
            <Text style={styles.title}>{fieldHeading}</Text>
            <View style={styles.incrementDecrement}>
               <TouchableOpacity
                  style={[
                     styles.incrementDecrementButton,
                     isSubtractDisabled && styles.incrementDecrementButtonDisabled,
                  ]}
                  onPress={() => memberHandler(SUBTRACT)}
                  disabled={isSubtractDisabled}
                  activeOpacity={0.7}
               >
                  <Text style={styles.incrementDecrementButtonText}>-</Text>
               </TouchableOpacity>
               <Text style={styles.incrementDecrementCount}>{member.length}</Text>
               <TouchableOpacity
                  style={[
                     styles.incrementDecrementButton,
                     isAddDisabled && styles.incrementDecrementButtonDisabled,
                  ]}
                  onPress={() => memberHandler(ADD)}
                  disabled={isAddDisabled}
                  activeOpacity={0.7}
               >
                  <Text style={styles.incrementDecrementButtonText}>+</Text>
               </TouchableOpacity>
            </View>
         </View>
         <View style={styles.section}>
            {member.map((field, idx) => (
               <View key={idx} style={styles.field}>
                  {/* {(repeatingFieldHeading || field.fieldHeading) && (
                     <Text style={styles.fieldLabel}>
                        {repeatingFieldHeading 
                           ? `${repeatingFieldHeading} ${idx + 1}` 
                           : field.fieldHeading}
                     </Text>
                  )} */}
                  <View style={[
                     styles.fieldRight,
                     isMembersField && styles.fieldRightFullWidth
                  ]}>
                     {repeatingFieldHandler(field, idx)}
                  </View>
               </View>
            ))}
         </View>
         {error && !error.isValid && (
            <Text style={styles.inputError}>{error?.errorMessage}</Text>
         )}
      </View>
   );
};

export default MemberDetails;
