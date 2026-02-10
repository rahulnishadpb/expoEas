//@library
import React, { useEffect, useState, useRef } from "react";
import { View, Text, TouchableOpacity, TextInput, FlatList, Image, Modal, Dimensions, Pressable, StyleSheet } from "react-native";
import { SvgUri } from "react-native-svg";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import axios from "axios";
//@components
import PopularOptions from "../../options/PopularOptions";
import Loading from "../../loading/Loading";
//@utils
import { LOADER_CLASS, SET_TYPE } from "../../../utils/constants";
import { formatDate, isObject } from "../../../utils/formHelpers";
import {CountryProductIds} from "../../../utils/constants";
import Service from "../../../../../../api/Services";
import { getRequestHeaders } from "../../../../../../api/MobileDeviceService";
import { styles } from "./style";

const OPEN = "open";
const CLOSE = "close";
const { width: screenWidth } = Dimensions.get("window");

const CustomMultiSelect_v2 = (props) => {
   const {
      fieldHeading = "",
      fieldDescription = "",
      label,
      fieldId,
      fieldIdx,
      attributes = {},
      value,
      error,
      fetch,
      fetchOptions,
      options = [],
      fieldValues = {},
      onChange = () => null,
      productId,
      checkboxEnabled = false
   } = props;

   const {
      isMulti = true,
      placeholder,
      required,
      width = "100%",
      isSearchable = false,
      isClearable = false,
      popularDestOptionLimit,
      popularDestheading,
      popularDestSubHeading,
   } = attributes;

   const closeMenuOnSelect = productId == CountryProductIds.TRAVEL_INSURENCE ? false : true;

   const [isLoading, setIsLoading] = useState(false);
   const [menuIsOpen, setMenuIsOpen] = useState(false);
   const [searchText, setSearchText] = useState("");
   const [filteredOptions, setFilteredOptions] = useState(options);
   const [isInputFocused, setIsInputFocused] = useState(false);
   const prevOptionsRef = useRef(options);
   const inputContainerRef = useRef(null);
   const inputRef = useRef(null);
   const [inputLayout, setInputLayout] = useState({ x: 0, y: 0, width: 0, height: 0 });

   useEffect(() => {
      if (fetch && (options ? options.length == 0 : true)) {
         setIsLoading(true);
         _fetchOptions();
      }
      return () => {
         setIsLoading(false);
      };
   }, []);

   /**
    * Filter options based on search text
    */
   const filterOptions = (text) => {
      if (!text) {
         setFilteredOptions(options);
         return;
      }
      const filtered = options.filter(option => {
         if (!option) return false;
         const { name = "" } = option;
         return name.toLowerCase().includes(text.toLowerCase());
      });
      setFilteredOptions(filtered);
   };

   // Only update filteredOptions when options actually change (by comparing option IDs)
   useEffect(() => {
      const prevOptions = prevOptionsRef.current;
      const currentOptions = options;
      
      // Check if options actually changed by comparing lengths and IDs
      const hasChanged = 
         !prevOptions || 
         !currentOptions ||
         prevOptions.length !== currentOptions.length ||
         prevOptions.some((prevOpt, idx) => {
            const currOpt = currentOptions[idx];
            return !currOpt || prevOpt?.id !== currOpt?.id || prevOpt?.name !== currOpt?.name;
         });
      
      if (hasChanged) {
         prevOptionsRef.current = currentOptions;
         // Apply current search filter to new options
         filterOptions(searchText);
      }
   }, [options, searchText]);

   // Filter options when searchText changes
   useEffect(() => {
      filterOptions(searchText);
   }, [searchText]);

   // Synchronize input focus with menu visibility
   useEffect(() => {
      if (isInputFocused && !menuIsOpen) {
         setMenuIsOpen(true);
      }
   }, [isInputFocused]);

   // When menu closes, blur the input
   useEffect(() => {
      if (!menuIsOpen && isInputFocused) {
         setIsInputFocused(false);
      }
   }, [menuIsOpen]);

   /**
    * create url with dependent fieldvalues and fetch option.
    */
   async function _fetchOptions() {
      let { url, param, idKey = "id", valueKey = "name" } = fetchOptions;

      if (param && Array.isArray(param) && param.length > 0) {
         for (const _param of param) {
            const regex = new RegExp(`:${_param}`, "g");
            let value;
            if (isObject(fieldValues[_param])) value = fieldValues[_param][idKey];
            else value = fieldValues[_param];
            if (_param === "dateOfBirth") {
               // handle special case
               value = formatDate(value, "YYYYMMDD");
            }
            url = url.replace(regex, value);
         }
      }

      try {
         let data = await Service.getInstance.get(url, {
            handlerEnabled: true,
            headers: getRequestHeaders(),
         });

         data = data?.map((item) => {
            const obj = {
               ...item,
               id: item[idKey || "id"],
               name: item[valueKey || "name"],
            };
            return obj;
         });

         /**
          * dummy delay for loader visibility
          */
         setTimeout(() => {
            setIsLoading(false);
            onChange(data, fieldId, fieldIdx, SET_TYPE.OPTIONS);
         }, 200);
      } catch (error) {
         setIsLoading(false);
         console.error("[...CustomMultiSelect_v2] _fetchOptions Error: ", error);
      }
   }

   const selectChangeHandler = (_value) => {
      onChange(_value, fieldId, fieldIdx, SET_TYPE.VALUE);
   };

   const optionSelectHandler = (option) => {
      const { idKey = "id" } = fetchOptions;
      /**
       * check to avoid duplication
       */
      if (
         Array.isArray(value) &&
         value.length > 0 &&
         value.findIndex((val) => val[idKey] === option[idKey]) !== -1
      )
         return;

      const _value = Array.isArray(value) ? [...value, option] : [option];
      selectChangeHandler(_value);
   };

   const handleSearchChange = (text) => {
      setSearchText(text);
      setIsInputFocused(true);
      if (!menuIsOpen) {
         setMenuIsOpen(true);
      }
   };

   const dropIconClickHandler = () => {
      if (!menuIsOpen) {
         setMenuIsOpen(true);
      }
      // Focus the TextInput when dropdown icon is clicked
      if (inputRef.current) {
         inputRef.current.focus();
      }
   };

   const handleInputLayout = (event) => {
      if (event && event.nativeEvent && event.nativeEvent.layout) {
         const { layout } = event.nativeEvent;
         // Get absolute position using measure
         inputContainerRef.current?.measure((x, y, width, height, pageX, pageY) => {
            setInputLayout({ 
               x: pageX, 
               y: pageY, 
               width: layout.width, 
               height: layout.height 
            });
         });
      }
   };

   const toggleMenu = () => {
      const newMenuState = !menuIsOpen;
      setMenuIsOpen(newMenuState);
      if (newMenuState) {
         // Measure input position when opening menu
         setTimeout(() => {
            inputContainerRef.current?.measure((x, y, width, height, pageX, pageY) => {
               setInputLayout({ 
                  x: pageX, 
                  y: pageY, 
                  width: width || screenWidth - 32, 
                  height: height 
               });
            });
         }, 100);
         // Don't clear search text - let user continue typing
         // setSearchText("");
         // setFilteredOptions(options);
      } else {
         // Clear search when closing menu
         setSearchText("");
         setFilteredOptions(options);
      }
   };

   const handleOptionSelect = (option) => {
      if (!option) return;
      
      const { idKey = "id" } = fetchOptions || {};
      
      if (isMulti) {
         // Check if already selected
         const isSelected = Array.isArray(value) && 
            value.findIndex((val) => val[idKey] === option[idKey]) !== -1;
         
         let newValue;
         if (isSelected) {
            // Remove from selection
            newValue = value.filter(val => val[idKey] !== option[idKey]);
         } else {
            // Add to selection
            newValue = Array.isArray(value) ? [...value, option] : [option];
         }
         selectChangeHandler(newValue);
         
         // Clear search text after selection
         setSearchText("");
         setFilteredOptions(options);
         
         // Close menu if closeMenuOnSelect is true
         if (closeMenuOnSelect) {
            setMenuIsOpen(false);
         }
      } else {
         // Single select
         selectChangeHandler(option);
         setSearchText("");
         setFilteredOptions(options);
         setMenuIsOpen(false);
      }
   };

   const removeSelectedOption = (optionToRemove) => {
      if (!optionToRemove) return;
      const { idKey = "id" } = fetchOptions || {};
      const newValue = value.filter(option => option && option[idKey] !== optionToRemove[idKey]);
      selectChangeHandler(newValue);
   };

   const isOptionSelected = (option) => {
      if (!option) return false;
      const { idKey = "id" } = fetchOptions || {};
      return Array.isArray(value) && value.findIndex(item => item && item[idKey] === option[idKey]) !== -1;
   };

   // FlatList optimization functions
   const getItemLayout = (data, index) => ({
      length: 56, // Height of each option item
      offset: 56 * index,
      index,
   });

   const keyExtractor = (item) => item?.id?.toString() || Math.random().toString();

   const renderOption = ({ item: option }) => {
      if (!option || !option.id) return null;
      
      const selected = isOptionSelected(option);
      
      return (
         <TouchableOpacity
            style={[
               styles.optionItem,
               // selected && styles.optionItemSelected
            ]}
            onPress={() => handleOptionSelect(option)}
            activeOpacity={0.7}
         >
            <View style={styles.flagContent}>
               {option.img && (
                  option.img.toLowerCase().endsWith('.svg') ? (
                     <SvgUri
                        uri={option.img}
                        width={25}
                        height={25}
                     />
                  ) : (
                     <Image
                        source={{ uri: option.img }}
                        style={styles.optionFlag}
                        resizeMode="contain"
                     />
                  )
               )}
               <Text style={styles.optionName}>{option.name}</Text>
            </View>
            {checkboxEnabled && (
               <View style={[styles.checkbox, selected && styles.checkboxChecked]}>
                  {selected && (
                     <MaterialIcons name="check" size={16} color="#ffffff" />
                  )}
               </View>
            )}
         </TouchableOpacity>
      );
   };

   const ListEmptyComponent = () => (
      <Text style={styles.noOptionsText}>No Country Found</Text>
   );

   return (
      <View style={[styles.customMultiSelect, { width }]}>
         {fieldHeading && (
            <Text style={styles.customMultiSelectTitle}>{fieldHeading}</Text>
         )}
         {fieldDescription && (
            <Text style={styles.customMultiSelectDescription}>{fieldDescription}</Text>
         )}
         
         <View 
            style={styles.customMultiSelectContainer}
            ref={inputContainerRef}
            onLayout={handleInputLayout}
         >
            <View style={[styles.selectButton, menuIsOpen && styles.selectButtonOpen]}>
               <View style={[styles.selectedValuesContainer, error?.errorMessage && styles.errorBorder]}>
                  {Array.isArray(value) && value.length > 0 && (
                     <View style={styles.selectedChipsContainer}>
                        {value
                           .filter(item => item && item.id)
                           .map((item, index) => (
                              <View key={item.id} style={styles.selectedChip}>
                                 {item.img && (
                                    item.img.toLowerCase().endsWith('.svg') ? (
                                       <SvgUri
                                          uri={item.img}
                                          width={20}
                                          height={20}
                                       />
                                    ) : (
                                       <Image
                                          source={{ uri: item.img }}
                                          style={styles.chipFlag}
                                          resizeMode="contain"
                                       />
                                    )
                                 )}
                                 <Text style={styles.chipText} numberOfLines={1}>
                                    {item.name}
                                 </Text>
                                 <TouchableOpacity
                                    style={styles.chipRemoveButton}
                                    onPress={() => removeSelectedOption(item)}
                                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                                 >
                                    <MaterialIcons name="close" size={16} color="#6C7F9B" />
                                 </TouchableOpacity>
                              </View>
                           ))}
                     </View>
                  )}
                  <TextInput
                     ref={inputRef}
                     style={[
                        styles.searchInputField,
                        
                        (isInputFocused || menuIsOpen) && !error?.errorMessage && styles.inputFocused
                     ]}
                     value={searchText}
                     placeholder={Array.isArray(value) && value.length > 0 ? "" : (placeholder || "Enter your destination country(s)")}
                     placeholderTextColor="#6C7F9B"
                     onChangeText={handleSearchChange}
                     onFocus={() => {
                        setIsInputFocused(true);
                        if (!menuIsOpen) {
                           setMenuIsOpen(true);
                        }
                     }}
                     onBlur={() => {
                        // Only blur if menu is not visible (user clicked outside)
                        if (!menuIsOpen) {
                           setIsInputFocused(false);
                        } else {
                           // If menu is still visible, keep input focused
                           setTimeout(() => {
                              if (inputRef.current && menuIsOpen) {
                                 inputRef.current.focus();
                              }
                           }, 50);
                        }
                     }}
                     autoComplete="off"
                  />
               </View>
               <Pressable style={styles.dropIconContainer} onPress={dropIconClickHandler}>
                  <MaterialIcons 
                     name={menuIsOpen ? "keyboard-arrow-up" : "keyboard-arrow-down"} 
                     size={24} 
                     color="#999FAD" 
                  />
               </Pressable>
            </View>

            {error && !error.isValid && (
               <Text style={styles.inputError}>{error?.errorMessage}</Text>
            )}
         </View>

         <Modal
            visible={menuIsOpen}
            transparent={true}
            animationType="none"
            onRequestClose={toggleMenu}
         >
            <View style={styles.modalOverlay} pointerEvents="box-none">
               {/* Backdrop - only captures touches outside input and dropdown */}
               <Pressable 
                  style={StyleSheet.absoluteFill}
                  onPress={(e) => {
                     // Get click coordinates
                     const { pageX, pageY } = e.nativeEvent;
                     
                     // Input area bounds
                     const inputTop = inputLayout.y;
                     const inputBottom = inputLayout.y + inputLayout.height;
                     const inputLeft = inputLayout.x;
                     const inputRight = inputLayout.x + (inputLayout.width || screenWidth - 32);
                     
                     // Dropdown area bounds
                     const dropdownTop = inputLayout.y + inputLayout.height + 4;
                     const dropdownBottom = dropdownTop + 400; // maxHeight
                     const dropdownLeft = inputLayout.x;
                     const dropdownRight = inputLayout.x + (inputLayout.width || screenWidth - 32);
                     
                     // Don't close if clicking on input area or dropdown
                     const isInInputArea = pageY >= inputTop && pageY <= inputBottom && 
                                          pageX >= inputLeft && pageX <= inputRight;
                     const isInDropdownArea = pageY >= dropdownTop && pageY <= dropdownBottom && 
                                            pageX >= dropdownLeft && pageX <= dropdownRight;
                     
                     if (!isInInputArea && !isInDropdownArea) {
                        toggleMenu();
                     }
                  }}
               />
               {/* Dropdown content */}
               <View 
                  style={[
                     styles.modalContent,
                     { 
                        top: inputLayout.y + inputLayout.height + 4,
                        left: inputLayout.x,
                        width: inputLayout.width || screenWidth - 32
                     }
                  ]} 
                  onStartShouldSetResponder={() => true}
                  pointerEvents="auto"
               >
                  <FlatList
                     style={styles.optionsContainer}
                     data={filteredOptions.filter(option => option && option.id)}
                     renderItem={renderOption}
                     keyExtractor={keyExtractor}
                     getItemLayout={getItemLayout}
                     ListEmptyComponent={ListEmptyComponent}
                     showsVerticalScrollIndicator={false}
                     initialNumToRender={10}
                     maxToRenderPerBatch={10}
                     windowSize={5}
                     removeClippedSubviews={true}
                     updateCellsBatchingPeriod={50}
                  />
               </View>
            </View>
         </Modal>

         {isLoading ? (
            <Loading className={LOADER_CLASS.LOADER_DOTS_CONTAINER} />
         ) : (
            <PopularOptions
               options={options}
               onSelect={optionSelectHandler}
               limit={popularDestOptionLimit}
               heading={popularDestheading}
               subHeading={popularDestSubHeading}
               value={value}
            />
         )}
      </View>
   );
};

export default CustomMultiSelect_v2;
