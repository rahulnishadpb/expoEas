//@library
import React, { useEffect, useState, useCallback, memo, useMemo } from "react";
import { View, Text, TextInput, Image, ScrollView, Pressable, Dimensions, TouchableOpacity, Animated, Platform, Keyboard, TouchableWithoutFeedback, Easing, Modal } from "react-native";
import { SvgUri } from "react-native-svg";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
//@components
import Loading from "../../../component_v2/loading/Loading";
import PopularOptions from "../../options/PopularOptions";
//@utils
import { LOADER_CLASS, KEY, SET_TYPE } from "../../../utils/constants";
import { formatDate, isObject } from "../../../utils/formHelpers";
import { styles } from "./style";
import Service from "../../../../../../api/Services";
import { getRequestHeaders } from "../../../../../../api/MobileDeviceService";
import URLUtils from "../../../../../../utilities/URLUtils";
import AppNav from "../../../../../../config/AppNav";
import { useNavigation } from "@react-navigation/native";

//@immutable_variable
const TRIGGER_BY = {
   OPTION: "option",
   INPUT_FIELD: "inputField",
};

const initialState = (value, labelKey) => {
   return value ? value[labelKey] : "";
};

const INITIAL_LIMIT = 8;
const { width: screenWidth } = Dimensions.get("window");

const CustomSelect_v2 = (props) => {
   const {
      fieldHeading = "",
      fieldDescription = "",
      label,
      fieldId,
      fieldIdx,
      isOptionSelectionDisable = false,
      attributes = {},
      value = undefined,
      error,
      fetch,
      fetchOptions,
      options = [],
      labelKey = "name",
      valueKey = "id",
      fieldValues = {},
      onChange = () => null,
      info = "",
      isMobile,
   } = props;

   const navigator = useNavigation();

   const {
      placeholder,
      required,
      isSelectBtnStyleDisable = false,
      width = "100%",
      isSearchFieldDisable = false,
      isPopularOptions = false,
      optionLimit = INITIAL_LIMIT,
      noOptionsMessage = "No options available.",
      searchIcon = "",
      disabled = false
   } = attributes;

   const { OPTION, INPUT_FIELD } = TRIGGER_BY;
   const { SELECT_LOADER, LOADER_DOTS_CONTAINER } = LOADER_CLASS;

   const [inputValue, setInputValue] = useState(() => initialState(value, labelKey));
   const [isLoading, setIsLoading] = useState(false);
   const [limit, setLimit] = useState(optionLimit);
   const [isTooltipVisible, setIsTooltipVisible] = useState(false);
   const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0, arrowLeft: 0 });
   const [isInputFocused, setIsInputFocused] = useState(false);
   const [isComponentVisible, setIsComponentVisible] = useState(false);
   const [inputLayout, setInputLayout] = useState(null);
   const [infoIconRef, setInfoIconRef] = useState(null);
   const [skipCloseOnBlur, setSkipCloseOnBlur] = useState(false);

   const initialValue = inputValue || (value && isObject(value) ? value[labelKey] : "");
   const labelPosition = useMemo(() => new Animated.Value(initialValue ? 1 : 0), [initialValue]);
   const labelScale = useMemo(() => new Animated.Value(initialValue ? 1 : 0), [initialValue]);

   const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0 });

   useEffect(() => {
      if (fetch && (options ? options.length === 0 : true)) {
         setIsLoading(true);
         _fetchOptions();
      }
   }, []);

   useEffect(() => {
      const shouldFloat = isInputFocused || isComponentVisible || inputValue;
      Animated.parallel([
         Animated.timing(labelPosition, {
            toValue: shouldFloat ? 1 : 0,
            duration: 180,
            easing: Easing.bezier(0.25, 0.1, 0.25, 1),
            useNativeDriver: true,
         }),
         Animated.timing(labelScale, {
            toValue: shouldFloat ? 1 : 0,
            duration: 180,
            easing: Easing.bezier(0.25, 0.1, 0.25, 1),
            useNativeDriver: true,
         }),
      ]).start();
   }, [isInputFocused, isComponentVisible, inputValue]);

   // Keep keyboard focused when dropdown (Modal) opens
   async function _fetchOptions() {
      let { url, param, idKey = "id", valueKey } = fetchOptions;

      if (param && Array.isArray(param) && param.length > 0) {
         for (const _param of param) {
            const regex = new RegExp(`:${_param}`, "g");
            let value;
            if (isObject(fieldValues[_param])) value = fieldValues[_param][idKey];
            else value = fieldValues[_param];
            if (_param === "dateOfBirth") {
               value = formatDate(value, "YYYYMMDD");
            }
            url = url.replace(regex, value);
         }
      }

      const headers = { ...getRequestHeaders() };
      try {
         let data = await Service.getInstance.get(url, {
            handlerEnabled: true,
            headers,
         });

         data = data?.map((item) => {
            const obj = {
               ...item,
               id: item[idKey || "id"],
               name: item[valueKey || "name"],
            };
            return obj;
         });

         setIsLoading(false);
         onChange(undefined, fieldId, fieldIdx, data, SET_TYPE.OPTIONS);
      } catch (error) {
         console.error("[...CustomSelect_v2]_fetchOptions Error: ", error);
         setIsLoading(false);
      }
   }

   const optionClickHandler = (option) => {
      if (!option) return;

      if (option.next) {
         switch (option.next.type || "") {
            case "REDIRECT":
               if (option.next?.config?.url) {
                  URLUtils.validateDeepLinkingRedirection(navigator, AppNav, option.next?.config?.url);
                  return;
               }
               console.error("Invalid next config");
               break;
            default:
               console.error("Invalid next type");
         }
      }
      setInputValue(option[labelKey]);
      onChange(undefined, fieldId, fieldIdx, option, SET_TYPE.VALUE);
      closeDropdownAndBlur();
   };

   const measureDropdownPosition = (layoutOverride) => {
      const layout = layoutOverride || inputLayout;
      if (!layout) return;

      const { x = 0, y = 0, width = 0, height = 0 } = layout;
      const screenHeight = Dimensions.get("window").height;
      const DROPDOWN_HEIGHT = 250;

      const belowTopWindow = y + height + 4;
      const showAbove = belowTopWindow + DROPDOWN_HEIGHT > screenHeight;

      setDropdownPosition({
         top: showAbove ? y - DROPDOWN_HEIGHT - 4 : y + height + 4,
         left: x,
         width,
      });
   };

   const dropImgClickHandler = () => {
      if (!isComponentVisible) 
         optionsVisibilityHandler(true);
      else
         optionsVisibilityHandler(false);
   };

   const closeDropdownAndBlur = () => {
      setIsComponentVisible(false);
      setIsInputFocused(false);
      Keyboard.dismiss();
   };

   const dismissKeyboardKeepDropdown = () => {
      setSkipCloseOnBlur(true);
      setIsInputFocused(false);
      Keyboard.dismiss();
   };

   const optionsVisibilityHandler = (isShow) => {
      setIsComponentVisible(isShow);
   };

   const measureTooltipPosition = () => {
      if (!infoIconRef) return;
      
      infoIconRef.measureInWindow((x, y, width, height) => {
         const iconCenterX = x + width / 2;
         const TOOLTIP_WIDTH = 300;
         const TOOLTIP_VERTICAL_OFFSET = 8;
         const MIN_TOP_MARGIN = 50; // Ensure tooltip doesn't overlap with status bar/navigation
         
         // Calculate horizontal position (try to center below icon, but keep within screen bounds)
         const tooltipLeft = Math.max(10, Math.min(iconCenterX - TOOLTIP_WIDTH / 2, screenWidth - TOOLTIP_WIDTH - 10));
         
         // Calculate vertical position (ensure it's visible on screen)
         const tooltipTop = Math.max(MIN_TOP_MARGIN, y + height + TOOLTIP_VERTICAL_OFFSET);
         
         // Calculate arrow position relative to tooltip's left edge
         // Arrow should point to icon center
         const arrowLeft = iconCenterX - tooltipLeft;
         
         setTooltipPosition({
            top: tooltipTop,
            left: tooltipLeft,
            arrowLeft: arrowLeft,
         });
      });
   };

   return (
      <View style={[styles.container, isSelectBtnStyleDisable && styles.pb25]}>
         {fieldHeading && (
            <View style={[styles.selectTitle, info && styles.selectTitleInfo]}>
               <Text style={[styles.selectTitleText, { width: info ? '90%' : '100%' }]}>
                  {fieldHeading}
                  {attributes.required && attributes.showRequiredStar && (
                     <Text style={[styles.requiredStar, error?.errorMessage && styles.errStar]}>*</Text>
                  )}
               </Text>
               {info && (
                  <>
                     <TouchableOpacity
                        style={styles.infoIconButton}
                        ref={setInfoIconRef}
                        onPress={() => {
                           measureTooltipPosition();
                           setIsTooltipVisible(true);
                        }}
                        activeOpacity={0.7}
                     >
                        <View style={styles.infoIconContainer}>
                           <Text style={styles.iconI}>i</Text>
                        </View>
                     </TouchableOpacity>
                     {isTooltipVisible && (
                        <Modal
                           transparent={true}
                           visible={isTooltipVisible}
                           animationType="fade"
                           onRequestClose={() => setIsTooltipVisible(false)}
                        >
                           <Pressable
                              style={styles.tooltipBackdrop}
                              onPress={() => setIsTooltipVisible(false)}
                           >
                              <View
                                 style={[
                                    styles.tooltipContent,
                                    {
                                       top: tooltipPosition.top,
                                       left: tooltipPosition.left,
                                    }
                                 ]}
                                 onStartShouldSetResponder={() => true}
                              >
                                 <View style={[styles.tooltipArrow, { left: tooltipPosition.arrowLeft - 6 }]} />
                                 <Text style={styles.tooltipText}>{info}</Text>
                              </View>
                           </Pressable>
                        </Modal>
                     )}
                  </>
               )}
            </View>
         )}
         {fieldDescription && (
            <Text style={styles.customSelectDescription}>{fieldDescription}</Text>
         )}
         {!isSearchFieldDisable && (
            <View style={[styles.customSelect, styles.w100]}>
               <View
                  style={[styles.inputContainer,
                     error?.errorMessage && styles.errorBorder,
                        (isInputFocused || isComponentVisible) && !error?.errorMessage && styles.inputFocused
                  ]}
                  onLayout={(e) => {
                     setInputLayout(e.nativeEvent.layout);
                     measureDropdownPosition(e.nativeEvent.layout);
                  }}
               >
                  {label && (
                     <Animated.Text
                        style={[
                           styles.floatingLabel,
                           {
                              left: 15,
                              top: Platform.OS === 'ios' ? 18 : 16,
                              fontSize: 13,
                              color: error?.errorMessage ? "#ff0000" : "#666",
                              transform: [
                                 {
                                    translateY: labelPosition.interpolate({
                                       inputRange: [0, 1],
                                       outputRange: [0, Platform.OS === 'ios' ? -26 : -26],
                                    }),
                                 },
                                 {
                                    scale: labelScale.interpolate({
                                       inputRange: [0, 1],
                                       outputRange: [1, 0.92],
                                    }),
                                 },
                              ],
                           },
                        ]}
                     >
                        {label || "Select"}
                     </Animated.Text>
                  )}
                  <TextInput
                     style={[
                        styles.csSearchInput,
                        
                     ]}
                     value={inputValue}
                     maxLength={80}
                     onChangeText={(text) => {
                        setIsInputFocused(true);
                        if (!isComponentVisible) {
                           optionsVisibilityHandler(true);
                        }
                        if (isObject(value) && inputValue === value?.[labelKey]) {
                           setInputValue("");
                           const syntheticEvent = { target: { value: "" }, preventDefault: () => { } };
                           onChange(syntheticEvent, fieldId, fieldIdx, "", SET_TYPE.VALUE);
                        } else {
                           setInputValue(text);
                        }
                     }}
                     onFocus={() => {
                        setIsInputFocused(true);
                        optionsVisibilityHandler(true);
                     }}
                     onBlur={() => {
                        if (skipCloseOnBlur) {
                           setSkipCloseOnBlur(false);
                           setIsInputFocused(false);
                           return;
                        }
                        setIsInputFocused(false);
                     }}
                     editable={!disabled}
                     autoComplete="off"
                  />
                  <TouchableWithoutFeedback onPress={dropImgClickHandler}>
                     <View style={styles.dropImgIco} pointerEvents="box-only">
                        <MaterialIcons
                           name={isComponentVisible ? "keyboard-arrow-up" : "keyboard-arrow-down"}
                           size={20}
                           color="#666"
                        />
                     </View>
                  </TouchableWithoutFeedback>
               </View>
               {error && !error.isValid && (
                  <Text style={styles.inputError}>{error?.errorMessage}</Text>
               )}
               {isSelectBtnStyleDisable && isLoading && (
                  <Loading className={LOADER_DOTS_CONTAINER} />
               )}
                        {isComponentVisible && options?.length > 0 && !isSearchFieldDisable && (
            <View
               style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, zIndex: 9999 }}
               pointerEvents="box-none"
            >
               <Pressable
                  style={styles.modalBackdrop}
                  onPress={closeDropdownAndBlur}
               >
                  <View
                     style={[
                        styles.modalDropdownContainer,
                        {
                           top: dropdownPosition.top,
                           left: dropdownPosition.left,
                           width: dropdownPosition.width || screenWidth - 32
                        }
                     ]}
                  >
                     <Options
                        optionLimit={optionLimit}
                        dropDownStyle
                        options={options}
                        inputValue={inputValue}
                        optionClickHandler={optionClickHandler}
                        valueKey={valueKey}
                        limit={limit}
                        fetch={fetch}
                        value={value}
                        isMobile={isMobile}
                        isOptionSelectionDisable={isOptionSelectionDisable}
                        onScrollDismissKeyboard={dismissKeyboardKeepDropdown}
                     />
                  </View>
               </Pressable>
            </View>
         )}
            </View>
         )}

         {!fetch && !isLoading && options.length === 0 && (
            <Text style={styles.customSelectNoOpt}>{noOptionsMessage}</Text>
         )}
         {!isSelectBtnStyleDisable && (
            <View style={[styles.optionContainer, styles.w100, isSearchFieldDisable && styles.mt0]}>
               {isLoading ? (
                  <Loading className={LOADER_DOTS_CONTAINER} />
               ) : (
                  <Options
                     optionLimit={optionLimit}
                     selectButtonStyle
                     options={options}
                     inputValue={inputValue}
                     optionClickHandler={optionClickHandler}
                     valueKey={valueKey}
                     limit={limit}
                     fetch={fetch}
                     value={value}
                     isMobile={isMobile}
                     isOptionSelectionDisable={isOptionSelectionDisable}
                     onScrollDismissKeyboard={dismissKeyboardKeepDropdown}
                  />
               )}
               {options.length > limit && (
                  <View style={styles.expendSection}>
                     <Pressable onPress={() => setLimit(options.length)}>
                        <Text style={styles.btnBtnExpend}>Show More</Text>
                     </Pressable>
                  </View>
               )}
               {isSearchFieldDisable &&
                  error &&
                  !error.isValid && (
                     <Text style={styles.inputError}>{error?.errorMessage}</Text>
                  )}
            </View>
         )}
         {isPopularOptions ? (
            isLoading ? (
               <Loading className={LOADER_DOTS_CONTAINER} />
            ) : (
               <PopularOptions
                  options={options}
                  onSelect={optionClickHandler}
                  limit={attributes.popularDestOptionLimit}
                  heading={attributes.popularDestheading}
                  subHeading={attributes.popularDestSubHeading}
                  value={value}
               />
            )
         ) : null}
      </View>
   );
};

export default CustomSelect_v2;

export const Options = function Options(props) {
   const {
      optionLimit,
      selectButtonStyle = false,
      dropDownStyle = false,
      options = [],
      inputValue,
      value,
      optionClickHandler = () => null,
      valueKey,
      limit,
      fetch,
      isMobile,
      isOptionSelectionDisable,
      onScrollDismissKeyboard,
   } = props;
   const sortedOptions = useMemo(() => {
      // Avoid work when select style handles few options
      if (selectButtonStyle && options.length <= optionLimit) return options;

      const searchValue = (inputValue || "").toLowerCase();
      if (!searchValue) return options;

      const startsWith = [];
      const rest = [];

      options.forEach((option) => {
         const name = (option.name || "").toLowerCase();
         if (name.startsWith(searchValue)) startsWith.push(option);
         else rest.push(option);
      });

      return startsWith.concat(rest);
   }, [inputValue, optionLimit, options, selectButtonStyle]);

   const _options = selectButtonStyle && options.length <= optionLimit ? options : sortedOptions;

   const keyExtractor = (item, index) =>
      item?.[valueKey] ? `${item[valueKey]}-${index}` : `option-${index}`;

   const renderDropdownOption = (option, idx) => {
      if (!option) return null;

      return (
         <Pressable
            key={keyExtractor(option, idx)}
            style={[styles.itemsOptions, option.img && styles.dropImg]}
            onPress={() => optionClickHandler(option)}
            accessible={true}
            accessibilityRole="button"
         >
            {option.img && (
               option.img.toLowerCase().endsWith('.svg') ? (
                  <SvgUri
                     uri={option.img}
                     width={24}
                     height={16}
                  />
               ) : (
                  <Image
                     source={{ uri: option.img }}
                     style={styles.itemOptionsImg}
                     resizeMode="contain"
                  />
               )
            )}
            <Text style={styles.optionName}>
               {option.name}
            </Text>
         </Pressable>
      );
   };

   return (
      <>
         {dropDownStyle && (
            <View style={styles.optionsOuter}>
               <ScrollView
                  style={styles.scrollBar}
                  keyboardDismissMode="on-drag"
                  keyboardShouldPersistTaps="always"
                  showsVerticalScrollIndicator={false}
                  nestedScrollEnabled
                  onScroll={() => {
                     onScrollDismissKeyboard?.();
                     Keyboard.dismiss();
                  }}
               >
                  {_options.map((option, idx) => renderDropdownOption(option, idx))}
               </ScrollView>
            </View>
         )}
         {selectButtonStyle && (
            <SelectButtonStyle
               _options={_options}
               limit={limit}
               optionClickHandler={optionClickHandler}
               valueKey={valueKey}
               value={value}
               isMobile={isMobile}
               isOptionSelectionDisable={isOptionSelectionDisable}
            />
         )}
      </>
   );
};

// Memoized option item component for better performance
const OptionItem = memo(({ option, idx, isActive, isDisabled, onPress, isMobile, valueKey }) => {
   return (
      <Pressable
         style={[
            styles.csListing,
            isActive && styles.csListingActive,
            option.img && styles.selectImg,
            isDisabled && styles.csListingDisabled,
         ]}
         onPress={onPress}
         disabled={isDisabled}
         accessible={true}
         accessibilityRole="button"
         accessibilityLabel={option.info || option.name}
      >
         {option.img && (
            option.img.toLowerCase().endsWith('.svg') ? (
               <View style={styles.iconCenter}>
                  <View style={[styles.iconScaleSvg, idx === 3 && styles.csListingThirdItem]}>
                     <SvgUri
                        uri={option.img}
                        width={40}
                        height={40}
                     />
                  </View>
               </View>
            ) : (
               <View style={styles.iconScaleImage}>
                  <Image
                     source={{ uri: option.img }}
                     style={styles.itemOptionsImg}
                     resizeMode="contain"
                  />
               </View>
            )
         )}
         <View style={{ width: option.img ? '75%' : '100%', alignItems: option.img ? 'flex-start' : 'center' }}>
            <Text style={[styles.spanName, isActive && styles.spanNameActive]}>
               {option.name}
            </Text>
            {option.description && !isMobile && (
               <Text style={styles.spanDescription}>{option.description}</Text>
            )}
         </View>
      </Pressable>
   );
});

const SelectButtonStyle = memo(({
   _options,
   limit,
   optionClickHandler,
   valueKey,
   value,
   isMobile,
   isOptionSelectionDisable,
}) => {
   const handlePress = useCallback((option, isDisabled) => {
      if (!isDisabled) {
         optionClickHandler(option);
      }
   }, [optionClickHandler]);

   return (
      <ScrollView
         style={styles.csOptionSection}
         nestedScrollEnabled
         keyboardDismissMode="on-drag"
         keyboardShouldPersistTaps="handled"
      >
         <View style={styles.csOptionSectionInner}>
            {_options.map((option, idx) => {
               if (idx >= limit) return null;
               const isActive = option?.[valueKey] === value?.[valueKey];
               const isDisabled = !isActive && isOptionSelectionDisable;

               return (
                  <OptionItem
                     key={`${option[valueKey]}-${idx}`}
                     option={option}
                     idx={idx}
                     isActive={isActive}
                     isDisabled={isDisabled}
                     onPress={() => handlePress(option, isDisabled)}
                     isMobile={isMobile}
                     valueKey={valueKey}
                  />
               );
            })}
         </View>
      </ScrollView>
   );
});