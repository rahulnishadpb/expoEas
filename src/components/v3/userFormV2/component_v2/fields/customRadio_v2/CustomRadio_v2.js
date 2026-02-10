import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { styles } from "./style";

const CustomRadio_v2 = ({
   fieldHeading = "",
   fieldDescription="",
   radioGrp = options || [],
   fieldId,
   fieldIdx,
   attributes = {},
   value = "",
   error,
   type = "radio", // move to attributes in field json
   onChange,
}) => {
   const { name = "", required = false, width = "100%", customClass="" } = attributes;
   
   const _onChange = (selectedValue) => {
      onChange(parseInt(selectedValue), fieldId, fieldIdx);
   };

   return (
      <View style={styles.radioSectionMain}>
         {fieldHeading && <Text style={styles.radioUiTitle}>{fieldHeading}</Text>}
         {fieldDescription && <Text style={styles.radioUiTitleSub}>{fieldDescription}</Text>}
         <View style={styles.customeRadioWrapper}>
            {radioGrp.length > 0 &&
               radioGrp.map((radio) => {
                  let { id, label, name, value: _value, img, description } = radio;
                  const isSelected = value !== "" && value == _value;
                  
                  return (
                     <TouchableOpacity 
                        key={id}
                        style={styles.labelRadioItems}
                        onPress={() => _onChange(_value)}
                     >
                        <View style={[styles.customeRadioBlock, customClass]}>
                           <View style={[styles.radioCircleUi, isSelected && styles.radioCircleSelected]} />
                           {img && <Image source={{ uri: img }} style={styles.radioImage} />}
                           <Text style={styles.labelSpanBlock}>{label}</Text>
                           {description && <Text style={styles.descriptionText}>{description}</Text>}
                        </View>
                     </TouchableOpacity>
                  );
               })}
            {error && !error.isValid && (
               <Text style={styles.radioError}>{error?.errorMessage}</Text>
            )}
         </View>
      </View>
   );
};

export default CustomRadio_v2;
