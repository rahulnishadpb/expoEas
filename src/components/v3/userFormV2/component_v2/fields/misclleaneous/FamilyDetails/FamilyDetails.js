//@libraries
import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
//@utils
import {
   validateField,
   deepClone,
   isConstraintFulfill_v2,
   isValueExists,
   isObjectEmpty,
} from "../../../../utils/formHelpers";
import {
   FIELD_TYPE,
   SET_TYPE,
   COUNT_ACTION_TYPE,
   GENDER_OPTIONS,
} from "../../../../utils/constants";
//@styles
import { styles } from "./style";

const generateRepeatingField = (childFields, value) => {
   const valLength = Object.keys(value).length - 1;
   let _fields = [];
   for (let i = 0; i < valLength; i++) {
      childFields.forEach((field) => {
         let _fieldId = field.fieldId.replace("{{idx}}", i + 1);
         let fieldHeading = field.fieldHeading ? field.fieldHeading.replace("{{idx}}", i + 1) : "";
         if (value.hasOwnProperty(_fieldId)) {
            _fields.push({
               ...field,
               fieldHeading,
               fieldId: _fieldId,
               value: value[_fieldId],
            });
         }
      });
   }
   return _fields;
};

/**
 * Initializes the checked state of fields based on the provided value.
 *
 * @param {Array} fields - The array of fields to initialize.
 * @param {Array} value - The value used to initialize the checked state.
 * @returns {Array} - The updated array of fields with initialized checked state.
 */
const initializeCheckedState = (fields, value, fieldValues) => {
   let _fields = deepClone(fields);

   /**
    * check constraints of checkBoxGrp fields
    * @todo : need to refactor this code.
    */
   _fields.forEach((field) => {
      if (field.constraints)
         field.isConstraintFulfill = isConstraintFulfill_v2(field, { fieldValues });
      else field.isConstraintFulfill = true;
   });

   return _fields
      .filter((field) => field.isConstraintFulfill)
      .map((field) => {
         const _val =
            value && value.length > 0 ? value.find((item) => item.id === field.id) : undefined;

         if (_val && !field.isRepeatingField) {
            field.checked = true;
            field.childField = field.childField.map((item) => {
               if ([item.fieldId] in _val) item.value = _val[item.fieldId];
               return item;
            });
         }
         if (_val && field.isRepeatingField) {
            field.checked = true;
            field.childField = generateRepeatingField(field.childField, _val);
            return field;
         }
         if (field.isRepeatingField && field.childField?.length > 0) {
            field.childField = field.childField.map((field) => {
               if (field.fieldIdType === "macro") {
                  field.fieldId = field.fieldId.replace("{{idx}}", 1);
                  field.fieldHeading = field.fieldHeading
                     ? field.fieldHeading.replace("{{idx}}", 1)
                     : "";
               }
               return field;
            });
            return field;
         }
         return field;
      })
      .map((field) => {
         field.childField = field.childField.map((_childField) => {
            if (_childField.dependsOn && _childField.dependsOn.length > 0) {
               if (_childField.dependsOnAction === "SET_VALUE") {
                  let value = fieldValues[_childField.dependsOn[0]];
                  if (value && !isObjectEmpty(value)) {
                     // set the opposite gender
                     _childField.value = GENDER_OPTIONS.find((item) => item.id !== value.id);
                     _childField.isOptionSelectionDisable = true;
                  }
               }
            }
            return _childField;
         });
         return field;
      });
};

/**
 * Initializes the member state based on the provided fields and value.
 *
 * @param {Array} fields - The array of fields.
 * @param {Array} value - The value array.
 * @returns {number} The number of members.
 */
const initializeMemberState = (fields, value) => {
   let member = 0;
   fields.forEach((field) => {
      const _val =
         value && value.length > 0 ? value.find((item) => item.id === field.id) : undefined;
      if (_val) {
         if (!field.isRepeatingField) {
            member++;
         } else {
            const childFieldLength = field.childField.length || 1;
            const valLength = Object.keys(_val).length - 1;
            member += Math.ceil(valLength / childFieldLength);
         }
      }
   });
   return member;
};

const FamilyDetails = (props) => {
   const {
      fieldHeading = "",
      fieldDescription = "",
      attributes = {},
      value,
      error,
      onChange = () => null,
      fieldId,
      fieldValues,
      fieldErrors,
      productId,
      isMobile,
      fieldIdx,
      FieldsComponent,
   } = props;

   const { width = "100%", checkBoxGrp, maxMember, minMember } = attributes;

   const { DATE, SELECT, DOB_PICKER, DEFAULT } = FIELD_TYPE;
   const { ADD, SUBTRACT } = COUNT_ACTION_TYPE;
   /**
    * member state to keep track of the number of total members (example : son (2) + daughter (2) + monther + father = 6 )
    * maxMember is the maximum number of members that can be added.
    * minMember is the minimum number of members that should be present.
    * maxRepeat is the number of repeating fields that can be added.
    * minRepeat is the number of repeating fields that should be present if selected.
    */
   const [member, setMember] = useState(() => initializeMemberState(checkBoxGrp, value));

   /**
    * checked state to keep track of the checked & childFields fields
    */
   const [checked, setChecked] = useState(() =>
      initializeCheckedState(checkBoxGrp, value, fieldValues)
   );

   useEffect(() => {
      syncWithCentralState();
   }, [member, checked]);

   useEffect(() => {
      /**
       * Validate the field on change
       */
      if (error && !error.isValid) {
         const updatedChecked = checked.map((item) => {
            if (item.checked && item.childField)
               item.childField = item.childField.map((field) => {
                  const error = validateField(field, field.value);
                  return { ...field, error };
               });
            return item;
         });
         setChecked(updatedChecked);
      }
   }, [error && error.isValid]);

   const syncWithCentralState = () => {
      const _value = [];
      checked.forEach((item) => {
         if (item.checked && item.childField) {
            let obj = { id: item.id };
            item.childField.forEach((field) => {
               if (field.value && (!field.error || field.error.isValid))
                  obj[field.fieldId] = field.value;
               else obj[field.fieldId] = null;
            });
            _value.push(obj);
         }
      });
      /**
       * Sync with central.
       */
      if (_value.length > 0) onChange(_value, fieldId, fieldIdx, error && !error.isValid);
   };

   const _onChange = (name, _checked) => {
      setChecked((prev) =>
         prev.map((item) => (item.name === name ? { ...item, checked: _checked } : item))
      );
      /**
       * keep track for member count
       */
      setMember((prev) => (_checked ? prev + 1 : prev === 0 ? 0 : prev - 1));
   };

   function validateDependentAndDependsOnFields(name, fieldId, value) {
      const activeField = checked.find((item) => item.name === name);
      const checkedClone = deepClone(checked);
      if (activeField && activeField.childField && activeField.childField.length > 0) {
         const activeChildFieldIdx = activeField.childField.findIndex(
            (item) => item.fieldId === fieldId
         );
         if (activeChildFieldIdx === -1) return;
         const { dependsOn, dependentFields } = activeField.childField[activeChildFieldIdx];
         if (dependentFields && dependentFields.length > 0) {
            for (let dependentFieldId of dependentFields) {
               for (let field of checkedClone) {
                  const childFieldIdx = field.childField.findIndex(
                     (item) => item.fieldId === dependentFieldId
                  );

                  if (childFieldIdx === -1) continue;

                  if (
                     field.childField[childFieldIdx].dependentFieldsAction === "SET_VALUE" &&
                     value
                  ) {
                     field.childField[childFieldIdx].value = value;
                     delete field.childField[childFieldIdx].error;
                  } else {
                     field.childField[childFieldIdx].value = "";
                     delete field.childField[childFieldIdx].error;
                  }
               }
            }
         }
         setChecked(checkedClone);
      }
   }

   const childFieldHandler = (childField, name) => {
      const customDateHandler = (value, fieldId, fieldIdx) => {
         const updateChecked = checked.map((item) => {
            if (item.name === name && item.checked === true) {
               if (item.childField)
                  item.childField = item.childField.map((field, idx) => {
                     if (field.fieldId === fieldId) {
                        /**
                         * Validate Field
                         */
                        const error = validateField(field, value);
                        return { ...field, value, error };
                     }
                     return field;
                  });
               return item;
            }
            return item;
         });
         setChecked(updateChecked);
      };

      const customSelectHandler = (e, fieldId, fieldIdx, value, type) => {
         if (type === SET_TYPE.VALUE) {
            const updateChecked = checked.map((item) => {
               if (item.name === name && item.checked === true) {
                  if (item.childField)
                     item.childField = item.childField.map((field, idx) => {
                        if (field.fieldId === fieldId && !field.isOptionSelectionDisable) {
                           /**
                            * Validate Field
                            */
                           const error = validateField(field, value);
                           return { ...field, value, error };
                        }
                        return field;
                     });
                  return item;
               }
               return item;
            });
            setChecked(updateChecked);
            validateDependentAndDependsOnFields(
               name,
               fieldId,
               GENDER_OPTIONS.find((item) => item.id !== value.id) || value.id // return the opposite gender
            );
         }
      };

      const handler = {
         [SELECT]: customSelectHandler,
         [DATE]: customDateHandler,
         [DOB_PICKER]: customDateHandler, //@note : here customDateHandler is used for DOB_PICKER
         [DEFAULT]: () => null,
      };

      return (
         <View style={styles.checkboxlistOption}>
            {childField
               .filter((field) => field && field.fieldType)
               .map((field, idx) => {
                  const { fieldType, fieldSubType } = field;
                  const fieldProps = {
                     ...field,
                     onChange:
                        fieldType && fieldSubType
                           ? handler[fieldType][fieldSubType]
                           : handler[fieldType],
                     fieldIdx: idx,
                     fieldValues,
                     fieldErrors,
                     productId,
                     isMobile,
                  };
                  return FieldsComponent ? <FieldsComponent key={"field_v2" + "-" + field.fieldId} fieldProps={fieldProps} /> : null;
               })}
         </View>
      );
   };

   /**
    * Handles the addition or subtraction of members in the form.
    * @param {string} type - The type of operation to perform. Can be "add" or "subtract".
    * @returns {void}
    */
   const memberHandler = (type, payload) => {
      const { id, childCount = 1 } = payload;
      let updatedChecked;
      if (type === ADD && member < maxMember) {
         updatedChecked = checked.map((item) => {
            if (item.id === id && item.checked && item.isRepeatingField) {
               if (!item.childField) return item;
               const repeatingField = extractRepeatingField(
                  checkBoxGrp,
                  id,
                  item.childField.length / childCount
               );
               item.childField = [...item.childField, ...repeatingField];
            }
            return item;
         });
      } else if (type === SUBTRACT && member > minMember) {
         updatedChecked = checked.map((item) => {
            if (item.id === id && item.checked && item.isRepeatingField) {
               if (!item.childField) return item;
               item.childField = item.childField.slice(0, item.childField.length - childCount);
               /**
                * uncheck the parent field if no child field is present.
                */
               if (item.childField.length === 0) {
                  item.checked = false;
                  /**
                   * reset the child field to initial state
                   */
                  const repeatingField = extractRepeatingField(
                     checkBoxGrp,
                     id,
                     item.childField.length / childCount
                  );
                  item.childField = [...repeatingField];
               }
            }
            return item;
         });
      } else {
         console.error("[FamilyMember...] Invalid type::", type);
      }
      /**
       * update checked state
       */
      if (updatedChecked) {
         setChecked(updatedChecked);
         setMember((prev) => (type === ADD ? prev + 1 : prev - 1));
      }
   };

   const extractRepeatingField = (fields, id, repeatIdx) => {
      const _fields = deepClone(fields);
      for (let item of _fields) {
         if (item.id === id && item.isRepeatingField && item.childField)
            return item.childField.map((field) => {
               if (field.fieldIdType === "macro") {
                  field.fieldId = field.fieldId.replace("{{idx}}", repeatIdx + 1);
                  field.fieldHeading = field.fieldHeading
                     ? field.fieldHeading.replace("{{idx}}", repeatIdx + 1)
                     : "";
               }
               return field;
            });
      }
   };

   return (
      <View style={[styles.customFamilyDetails, { width }]}>
         <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            nestedScrollEnabled={true}
            contentContainerStyle={styles.scrollContent}
         >
            {fieldHeading && (
               <Text style={styles.customFamilyDetailsTitle}>
                  {fieldHeading}
               </Text>
            )}
            {fieldDescription && (
               <Text style={styles.customFamilyDetailsDescription}>{fieldDescription}</Text>
            )}
            <View style={styles.customFamilyDetailsCheckboxlist}>
            {checked?.length > 0 &&
               checked.map((item) => {
                  const {
                     id,
                     label,
                     name,
                     checked: isChecked = false,
                     childField,
                     isRepeatingField,
                     maxRepeat, // maxRepeat is the number of repeating fields that can be added.
                     minRepeat, // minRepeat is the number of repeating fields that should be present if selected.
                     childCount = 1,
                  } = item;

                  const isDisable = member === maxMember && !isChecked;

                  const increDisable = isValueExists(maxRepeat)
                     ? maxRepeat === childField.length / childCount
                     : member === maxMember;
                  const decreDisable = isValueExists(minRepeat)
                     ? minRepeat === childField.length / childCount
                     : member === minMember;

                  return (
                     <View style={styles.customFamilyDetailsCheckbox} key={id}>
                        <View style={[styles.checkboxMd, isDisable && styles.checkboxMdDisabled]}>
                           <TouchableOpacity
                              style={styles.checkboxLabel}
                              onPress={() => !isDisable && _onChange(name, !isChecked)}
                              activeOpacity={0.7}
                              disabled={isDisable}
                           >
                              <View
                                 style={[
                                    styles.checkboxMdBox,
                                    isChecked && styles.checkboxMdBoxChecked,
                                 ]}
                              >
                                 {isChecked && (
                                    <MaterialIcons
                                       name="check"
                                       size={16}
                                       color="#ffffff"
                                       style={styles.checkmarkIcon}
                                    />
                                 )}
                              </View>
                              <Text style={styles.labelText}>{label}</Text>
                           </TouchableOpacity>
                           {isChecked && isRepeatingField && (
                              <View style={styles.increDecre}>
                                 <TouchableOpacity
                                    style={[
                                       styles.increDecreButton,
                                       decreDisable && styles.increDecreButtonDisabled,
                                    ]}
                                    onPress={() => !decreDisable && memberHandler(SUBTRACT, item)}
                                    disabled={decreDisable}
                                    activeOpacity={0.7}
                                 >
                                    <Text style={styles.increDecreButtonText}>−</Text>
                                 </TouchableOpacity>
                                 <Text style={styles.increDecreCount}>
                                    {childField.length / childCount}
                                 </Text>
                                 <TouchableOpacity
                                    style={[
                                       styles.increDecreButton,
                                       increDisable && styles.increDecreButtonDisabled,
                                    ]}
                                    onPress={() => !increDisable && memberHandler(ADD, item)}
                                    disabled={increDisable}
                                    activeOpacity={0.7}
                                 >
                                    <Text style={styles.increDecreButtonText}>+</Text>
                                 </TouchableOpacity>
                              </View>
                           )}
                        </View>
                        {isChecked && childField && childFieldHandler(childField, name)}
                     </View>
                  );
               })}
            </View>
            {error && !error.isValid && <Text style={styles.inputError}>{error?.errorMessage}</Text>}
         </ScrollView>
      </View>
   );
};

export default FamilyDetails;
