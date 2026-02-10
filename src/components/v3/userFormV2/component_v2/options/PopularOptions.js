//@library
import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { SvgUri } from "react-native-svg";
//@css
import { styles } from "./style";
//@ref : travel jry 7

const PopularOptions = ({
   options,
   onSelect = () => null,
   limit,
   idKey = "id",
   valueKey = "name",
   heading,
   subHeading,
   value,
}) => {
   if (!options || options.length === 0) return null;

   const _options = limit ? options.slice(0, limit) : options;

   return (
      <>
         <View style={styles.sectionSearchHistory}>
            {heading && (
               <View style={styles.searchHistoryText}>
                  <Text style={styles.headingText}>
                     {heading} {subHeading && <Text style={styles.subHeadingText}>{subHeading}</Text>}
                  </Text>
               </View>
            )}
            <View style={styles.searchHistoryCard}>
               {_options.map((option, idx) => {
                  if (!option || !option?.[valueKey] || !option.locationImg) return null;
                  const isSelected =
                     value && Array.isArray(value) && value.length > 0
                        ? value.findIndex((item) => item && item[idKey] === option[idKey]) !== -1
                        : value && value[idKey] === option[idKey];
                  return (
                     <TouchableOpacity
                        style={[styles.searchCardItem, isSelected && styles.selectedItem]}
                        key={(option && option[idKey]) || idx}
                        onPress={() => onSelect(option)}
                        activeOpacity={0.8}
                     >
                        <View style={[styles.countryFlags, isSelected && styles.countryFlagsSelected]}>
                           {option.locationImg?.toLowerCase().endsWith('.svg') ? (
                              <SvgUri
                                 uri={option.locationImg}
                                 width={60}
                                 height={60}
                              />
                           ) : (
                              <Image 
                                 source={{ uri: option.locationImg }} 
                                 style={[styles.flagImage, isSelected && styles.flagImageSelected]}
                                 resizeMode="contain"
                              />
                           )}
                        </View>
                        <Text 
                           style={[styles.countryFlagsName, isSelected && styles.countryFlagsNameSelected]}
                           numberOfLines={2}
                           ellipsizeMode="tail"
                        >
                           {option[valueKey]}
                        </Text>
                     </TouchableOpacity>
                  );
               })}
            </View>
         </View>
      </>
   );
};

export default PopularOptions;
