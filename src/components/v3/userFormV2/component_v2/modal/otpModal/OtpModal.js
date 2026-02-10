import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Image, TextInput, Modal, ActivityIndicator } from "react-native";
import useUserFormContext from "../../../hooks/useUserFormContext";
import { isValueExists, nextScreen } from "../../../utils/formHelpers";
import { reducer } from "../../../reducer/userFormReducer";
import { styles } from "./style";
import { useNavigation } from "@react-navigation/native";

//@note : temp whitelist number 556768879

const OtpModal = () => {
   const {
      state = {},
      userFormContextActions: { userForm },
   } = useUserFormContext();

   const {
      otpPopup,
      otpPopup: { otp, message, isOpen, inValidOtp },
      fieldValues,
      isLoading,
   } = state;

   const [isFocused, setIsFocused] = useState(false);

   const navigation = useNavigation();

   if (!otpPopup || !otpPopup.isOpen) return null;

   const inputChangeHandler = (value) => {
      const regex = /^[0-9]+$/;
      if (value.length <= 4 && regex.test(value)) {
         userForm.setOtpPopup({
            ...otpPopup,
            otp: value,
            inValidOtp: false,
            message: "",
         });
      }

      /**
       * re-visit this condition
       */
      if (value == "" && otp > value) {
         userForm.setOtpPopup({ ...otpPopup, otp: value, inValidOtp: false, message: "" });
      }
   };

   const verifyOtp = () => {
      if (isLoading || !otp || otp.length < 4) return;

      if (isValueExists(otp) && otp.length === 4) {
         nextScreen(state, userForm, navigation);
      }
   };

   const resendOtp = () => {
      if (isLoading) return;
      const latestState = reducer(state, {
         type: "setOtpPopup",
         payload: {
            value: { ...otpPopup, otp: "", inValidOtp: false, message: "OTP resent successfully" },
         },
      });
      nextScreen(latestState, userForm, navigation);
      userForm.setOtpPopup({
         ...otpPopup,
         otp: "",
         inValidOtp: false,
         message: "OTP resent successfully",
      });
   };

   return (
      <Modal
         visible={true}
         transparent={true}
         animationType="fade"
         onRequestClose={() => userForm.setOtpPopup({ ...otpPopup, isOpen: false })}
      >
         <View style={styles.otpModal}>
            <View style={styles.otpModalClose} />
            <View style={styles.otpModalBody}>
               <Image
                  source={{ uri: "https://cdn.policybazaar.ae/pbuae/images/mobile_otp.svg" }}
                  style={styles.iconBigMobile}
                  resizeMode="contain"
               />
               
               <Text style={styles.otpText}>OTP verification</Text>
               <Text style={styles.otpInfo}>Please enter 4 digit OTP Sent on</Text>
               
               <View style={styles.otpNumberBlock}>
                  <View style={styles.otpNumberEx}>
                     <Image
                        source={{ uri: "https://cdn.policybazaar.ae/pbuae/images/mobile_otp_small.svg" }}
                        style={styles.iconSmallMobile}
                        resizeMode="contain"
                     />
                     <Text style={styles.otpNumberText}>+971 {fieldValues.mobileNumber}</Text>
                  </View>
               </View>

               <View style={[
                  styles.floatingOtpInput,
                  inValidOtp && styles.borderTopError
               ]}>
                  <TextInput
                     style={styles.otpInput}
                     value={otp}
                     onChangeText={inputChangeHandler}
                     placeholder=""
                     keyboardType="numeric"
                     maxLength={4}
                     onFocus={() => setIsFocused(true)}
                     onBlur={() => setIsFocused(false)}
                  />
                  <Text style={[
                     styles.enterOtp,
                     (isFocused || otp) && styles.enterOtpFocused
                  ]}>
                     Enter OTP
                  </Text>
                  {message && !isLoading && (
                     <Text style={[
                        styles.otpMessages,
                        inValidOtp && styles.invalidOtp
                     ]}>
                        {message}
                     </Text>
                  )}
                  {isLoading && (
                     <View style={styles.loadingContainer}>
                        <ActivityIndicator size="small" color="#00BA44" />
                        <Text style={styles.otpMessages}>Loading...</Text>
                     </View>
                  )}
               </View>
               
               <View style={styles.otpResend}>
                  <Text style={styles.otpResendText}>Didn't get verification code?</Text>
                  <TouchableOpacity 
                     onPress={resendOtp} 
                     disabled={isLoading}
                     style={styles.resendButton}
                  >
                     <Text style={styles.resendButtonText}>RESEND CODE</Text>
                  </TouchableOpacity>
               </View>
               
               <TouchableOpacity
                  style={[
                     styles.btnOtpVerify,
                     (isLoading || !otp || otp.length < 4) && styles.btnOtpVerifyDisabled
                  ]}
                  onPress={verifyOtp}
                  disabled={isLoading || !otp || otp.length < 4}
               >
                  <Text style={styles.btnOtpVerifyText}>Verify OTP</Text>
               </TouchableOpacity>
            </View>
         </View>
      </Modal>
   );
};

export default OtpModal;
