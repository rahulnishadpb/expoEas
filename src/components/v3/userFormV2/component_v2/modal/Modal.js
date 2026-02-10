/**
 * 
 */
import React from "react";
import { View } from "react-native";
//@custom_hooks
import useUserFormContext from "../../hooks/useUserFormContext";
//@hoc

// Note: Lazy loading would need to be handled differently in React Native
// For now, we'll import directly
import OtpModal from "./otpModal/OtpModal";

const Modal = () => {
   const {
      state = {},
      userFormContextActions: { userForm },
   } = useUserFormContext();

   const { otpPopup } = state;

   if (otpPopup && otpPopup.isOpen) return <OtpModal />;

   return null;
};

export default Modal;
