//@library
import React, { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, Modal, FlatList, Animated } from "react-native";
import { SvgUri } from "react-native-svg";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
//@utils
import { getCountryList } from "../../../../services/common.service";
//@components

const callCodeRegex = {
   971: {
      errorMessage: "Please enter a valid phone number",
      pattern: "(5){1}(0|2|4|5|6|8){1}[0-9]{7}$",
      maxLength: 9,
   },
   default: {
      pattern: "^[0-9]{5,13}$",
      errorMessage: "Please enter a valid mobile number",
      maxLength: 13,
   },
};

const toogleType = {
   EDIT_ALT_MOB: "editAltMob",
   EDIT_CALL_CODE: "editCallCode",
   CLOSE: "close",
};

const callCodeInitialState = {
   callingCode: 971,
   id: 53,
   img: "https://cdn.policybazaar.ae/nationaties/ae.svg",
   name: "United Arab Emirates (UAE)(971)",
   pbCountryId: 375,
};

const altMobInitialState = (value) => {
   const _value = value.toString().split("-");
   if (_value.length == 2) {
      return _value[1];
   } else return _value[0];
};

const CustomAltMobile_v2 = ({
   label,
   fieldId,
   fieldIdx,
   attributes = {},
   dependsOn,
   value = "",
   error,
   name = "",
   fieldValues = {},
   fieldErrors = {},
   onChange = () => null,
}) => {
   if (fieldErrors.mobileNumber && !fieldErrors.mobileNumber.isValid) {
      return null;
   }

   const [callCode, setCallCode] = useState(callCodeInitialState);
   const [altMobNumber, setAltMobNumber] = useState(() => altMobInitialState(value)); // ('string')
   const [toggle, setToggle] = useState("");
   const [callCodes, setCallCodes] = useState([]); // callingCodeList
   const [isLoading, setIsLoading] = useState(true);
   const [fadeAnim] = useState(new Animated.Value(0));

   const { EDIT_ALT_MOB, EDIT_CALL_CODE, CLOSE } = toogleType;

   useEffect(() => {
      if (callCodes.length > 0) return;
      setIsLoading(true);
      getCountryList()
         .then((res) => {
            if (res?.length > 0) {
               const { _callcode, _altMobNumber } = extractValue(res);
               setCallCodes(res);
               setAltMobNumber(_altMobNumber);
               setCallCode(_callcode);
            }
            setIsLoading(false);
         })
         .catch((error) => {
            setIsLoading(false);
            console.error("[...getCountryList]", error);
         });
      return () => {
         setIsLoading(false);
      };
   }, []);

   // Animate when toggle changes
   useEffect(() => {
      if (toggle === EDIT_ALT_MOB || toggle === EDIT_CALL_CODE) {
         Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
         }).start();
      } else {
         fadeAnim.setValue(0);
      }
   }, [toggle]);

   const altMobChangeHandler = (text) => {
      const { callingCode } = callCode;
      //validate input change with respective to the callCode Regex.
      const validate = callCodeRegex[callingCode] || callCodeRegex["default"];
      if (text.length <= validate.maxLength) {
         const value = text.replace(/[a-zA-Z\\-]/g, "");
         setAltMobNumber(value);
      }
   };

   const callCodeChangeHandler = (value) => {
      setCallCode(value);
      toogleHandler(EDIT_ALT_MOB);
      setAltMobNumber("");
   };

   const toogleHandler = (type) => {
      switch (type) {
         case EDIT_ALT_MOB:
         case EDIT_CALL_CODE: {
            setToggle(type);
            break;
         }
         case CLOSE: {
            setToggle("");
            break;
         }
         default: {
         }
      }
   };

   const _onChange = (value) => {
      onChange(value, fieldId, fieldIdx);
   };

   const resetState = () => {
      const { _callcode, _altMobNumber } = extractValue(callCodes);
      setAltMobNumber(_altMobNumber);
      setCallCode(_callcode);
      toogleHandler(CLOSE);
   };

   const extractValue = (callCodes = []) => {
      let _value = value.toString().split("-");
      let _altMobNumber = altMobNumber;
      let _callcode = callCodeInitialState;
      if (_value.length == 2) {
         _callcode = callCodes.find((callCode) => callCode.pbCountryId == _value[0]);
         _altMobNumber = _value[1].toString();
      } else {
         _altMobNumber = _value[0].toString();
      }
      return { _callcode, _altMobNumber };
   };

   return (
      <View style={styles.container}>
         <View style={styles.containerInner}>
            <SvgUri
               uri="https://cdn.policybazaar.ae/email_images/whatsapp-logo-sm.svg"
               width={13}
               height={13}
            />
            <Text style={styles.callText}>
               Get updates on WhatsApp{" "}
               <Text style={styles.callNumber}>{`+${callCode.callingCode} ${altMobNumber}`}</Text>
            </Text>
            <TouchableOpacity
               onPress={() => toogleHandler(EDIT_ALT_MOB)}
               style={styles.editButton}
            >
               <Text style={styles.editButtonText}>Edit</Text>
            </TouchableOpacity>
            {toggle === EDIT_ALT_MOB && (
               <EditAltMob
                  onChange={_onChange}
                  attributes={attributes}
                  altMobNumber={altMobNumber}
                  callCode={callCode}
                  altMobChangeHandler={altMobChangeHandler}
                  resetState={resetState}
                  toogleHandler={toogleHandler}
                  fadeAnim={fadeAnim}
               />
            )}
            {toggle === EDIT_CALL_CODE && (
               <EditCallCode
                  toogleHandler={toogleHandler}
                  setCallCode={setCallCode}
                  callCodeChangeHandler={callCodeChangeHandler}
                  callCodes={callCodes}
                  fadeAnim={fadeAnim}
               />
            )}
         </View>
      </View>
   );
};

export default CustomAltMobile_v2;

const EditAltMob = ({
   onChange,
   attributes = {},
   altMobNumber = "",
   callCode = {},
   altMobChangeHandler = () => null,
   resetState = () => null,
   toogleHandler = () => null,
   fadeAnim,
}) => {
   const [error, setError] = useState("");

   const { EDIT_CALL_CODE, CLOSE } = toogleType;
   const { callingCode, img, name, pbCountryId, id } = callCode;
   const {
      type = "text",
      disabled = false,
      maxlength = 15,
      pattern,
      placeholder = "Mobile Number",
      required = true,
      readOnly = false,
      autoFocus = false,
   } = attributes;

   const validate = () => {
      const { maxLength, pattern, errorMessage } =
         callCodeRegex[callingCode] || callCodeRegex["default"];
      let regex = new RegExp(pattern);
      if (altMobNumber.length <= maxLength && regex.test(altMobNumber)) {
         const value = `${pbCountryId}-${altMobNumber}`; // example 375-555555555
         setError("");
         onChange(value);
         toogleHandler(CLOSE);
      } else {
         setError(errorMessage);
      }
   };

   return (
      <Animated.View
         style={[
            styles.editContainer,
            {
               opacity: fadeAnim,
               transform: [
                  {
                     translateY: fadeAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [20, 0],
                     }),
                  },
               ],
            },
         ]}
      >
         <View style={styles.inputFields}>
            <TouchableOpacity
               style={styles.showFlag}
               onPress={() => toogleHandler(EDIT_CALL_CODE)}
            >
               <Image source={{ uri: img }} style={styles.flagImage} resizeMode="contain" />
               <View style={styles.arrowDown} />
            </TouchableOpacity>
            <Text style={styles.showCodeCountry}>+{callingCode} -</Text>
            <TextInput
               style={styles.input}
               value={altMobNumber}
               maxLength={maxlength}
               editable={!disabled && !readOnly}
               placeholder={placeholder}
               onChangeText={altMobChangeHandler}
               autoFocus={autoFocus}
               keyboardType="numeric"
            />
         </View>
         {error ? (
            <Text style={styles.errorText}>{error || "Something went wrong !!!"}</Text>
         ) : null}
         <View style={styles.buttonFooter}>
            <TouchableOpacity
               style={[styles.button, styles.buttonTransparent]}
               onPress={resetState}
            >
               <Text style={styles.buttonTextTransparent}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
               style={[styles.button, styles.buttonPrime]}
               onPress={validate}
            >
               <Text style={styles.buttonTextPrime}>Update</Text>
            </TouchableOpacity>
         </View>
      </Animated.View>
   );
};

const EditCallCode = ({
   toogleHandler = () => null,
   callCodeChangeHandler = () => null,
   callCodes = [],
   fadeAnim,
}) => {
   const [search, setSearch] = useState("");

   const { CLOSE } = toogleType;

   const inputChangeHandler = (text) => {
      setSearch(text);
   };

   const filterCallCode = (callCode) => {
      if (!callCode) return true;
      return (
         callCode.name?.toLowerCase().startsWith(search.toLowerCase()) ||
         callCode.callingCode?.toString().toLowerCase().startsWith(search.toLowerCase())
      );
   };

   const filteredCallCodes = callCodes.filter(filterCallCode);

   const renderCountryItem = ({ item }) => {
      const { id, callingCode, img, name } = item;
      if (!id) return null;
      return (
         <TouchableOpacity
            style={styles.countryFlagItem}
            onPress={() => callCodeChangeHandler(item)}
         >
            <Text style={styles.countryFlagName}>{name}</Text>
            <Text style={styles.countryFlagCodes}>{callingCode}</Text>
         </TouchableOpacity>
      );
   };

   return (
      <Animated.View
         style={[
            styles.flagPopup,
            {
               opacity: fadeAnim,
               transform: [
                  {
                     translateY: fadeAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [20, 0],
                     }),
                  },
               ],
            },
         ]}
      >
         <View style={styles.flagCloseContainer}>
            <Text style={styles.flagTitle}>Choose Country Code</Text>
            <TouchableOpacity
               onPress={() => toogleHandler(CLOSE)}
               activeOpacity={0.7}
            >
               <MaterialIcons name="close" size={16} color="#4A5568" />
            </TouchableOpacity>

         </View>
         <View style={styles.flagSearch}>
            <Image
               source={{ uri: "https://cdn.policybazaar.ae/pbuae/images/icon-search-v2.svg" }}
               style={styles.searchIcon}
               resizeMode="contain"
            />
            <TextInput
               style={styles.searchInput}
               value={search}
               placeholder="Search Country"
               placeholderTextColor="#006edc80"
               onChangeText={inputChangeHandler}
            />
         </View>
         <FlatList
            data={filteredCallCodes}
            renderItem={renderCountryItem}
            keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
            style={styles.countryFlagList}
            contentContainerStyle={styles.countryFlagListContent}
            nestedScrollEnabled={true}
         />
      </Animated.View>
   );
};

const styles = StyleSheet.create({
   container: {
      width: '100%',
      marginTop: -90,
      // marginLeft: -10,
   },
   containerInner: {
      width: '100%',
      flexDirection: "row",
      alignItems: "center",
      position: "relative",
      justifyContent: 'center',
      flexWrap: "wrap",
   },
   whatsappIcon: {
      width: 13,
      height: 13,
   },
   callText: {
      fontSize: 12,
      lineHeight: 12,
      color: "#4A5568",
      fontWeight: "normal",
      paddingHorizontal: 5,
   },
   callNumber: {
      fontSize: 12,
      lineHeight: 12,
      color: "#4A5568",
      fontWeight: "normal",
   },
   editButton: {
      backgroundColor: "transparent",
      borderWidth: 0,
      padding: 0,
   },
   editButtonText: {
      fontSize: 12,
      lineHeight: 12,
      color: "#226be7ff",
      fontWeight: "500",
   },
   editContainer: {
      position: "absolute",
      bottom: 23,
      left: 0,
      width: "100%",
      backgroundColor: "#ffffff",
      padding: 14,
      paddingTop: 20,
      borderRadius: 5,
      minWidth: 289,
      zIndex: 2,
      shadowColor: "#000",
      shadowOffset: {
         width: 0,
         height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 8,
      elevation: 8,
   },
   editClose: {
      position: "absolute",
      top: 10,
      right: 10,
      padding: 0,
      backgroundColor: "transparent",
      zIndex: 3,
   },
   inputFields: {
      flexDirection: "row",
      alignItems: "center",
      borderWidth: 1,
      borderColor: "#67809e4d",
      borderRadius: 3,
      padding: 10,
      marginBottom: 10,
   },
   showFlag: {
      flexDirection: "row",
      alignItems: "center",
      marginRight: 10,
   },
   flagImage: {
      width: 25,
      height: 25,
   },
   arrowDown: {
      width: 7,
      height: 7,
      borderBottomWidth: 1.5,
      borderLeftWidth: 1.5,
      borderColor: "#006edc",
      transform: [{ rotate: "-45deg" }],
      marginLeft: 10,
   },
   showCodeCountry: {
      fontSize: 14,
      lineHeight: 14,
      color: "#006edc",
      width: 62,
      textAlign: "center",
   },
   input: {
      backgroundColor: "transparent",
      borderWidth: 0,
      color: "#1a365d",
      flex: 1,
      fontSize: 14,
   },
   errorText: {
      color: "#ff0000",
      fontSize: 12,
      marginBottom: 10,
   },
   buttonFooter: {
      flexDirection: "row",
      justifyContent: "flex-end",
      width: "100%",
   },
   button: {
      fontSize: 12,
      lineHeight: 12,
      fontWeight: "500",
      paddingVertical: 8,
      paddingHorizontal: 15,
      borderRadius: 3,
      borderWidth: 0,
      marginLeft: 10,
   },
   buttonPrime: {
      backgroundColor: "#0563f6",
   },
   buttonTextPrime: {
      color: "#ffffff",
      fontSize: 12,
      fontWeight: "500",
   },
   buttonTransparent: {
      backgroundColor: "transparent",
   },
   buttonTextTransparent: {
      color: "#708090",
      fontSize: 12,
      fontWeight: "500",
   },
   flagPopup: {
      position: "absolute",
      bottom: 24,
      width: "100%",
      backgroundColor: "#ffffff",
      paddingTop: 20,
      paddingBottom: 20,
      paddingHorizontal: 15,
      borderRadius: 5,
      minWidth: 289,
      zIndex: 2,
      shadowColor: "#000",
      shadowOffset: {
         width: 0,
         height: 2,
      },
      shadowOpacity: 0.29,
      shadowRadius: 16,
      elevation: 8,
   },
   flagCloseContainer: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 10,
      paddingHorizontal: 10,
   },
   flagTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: "#1a365d",
      textAlign: "center",
   },
   flagSearch: {
      borderWidth: 0.5,
      borderColor: "#d4e4f7",
      borderRadius: 3,
      padding: 8,
      width: "100%",
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 10,
   },
   searchIcon: {
      width: 13,
      height: 13,
      marginRight: 10,
   },
   searchInput: {
      fontSize: 13,
      lineHeight: 13,
      fontWeight: "400",
      color: "#253858",
      borderWidth: 0,
      backgroundColor: "#ffffff",
      paddingVertical: 3,
      paddingHorizontal: 15,
      flex: 1,
   },
   countryFlagList: {
      minHeight: 119,
      maxHeight: 119,
   },
   countryFlagListContent: {
      paddingHorizontal: 5,
   },
   countryFlagItem: {
      width: "100%",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: 5,
      borderBottomWidth: 0.5,
      borderBottomColor: "rgba(0, 0, 0, 0.2)",
   },
   countryFlagName: {
      fontSize: 12,
      fontWeight: "500",
      lineHeight: 12,
      color: "#006edc",
      flex: 1,
   },
   countryFlagCodes: {
      fontSize: 12,
      fontWeight: "500",
      lineHeight: 12,
      color: "#006edc",
   },
});
