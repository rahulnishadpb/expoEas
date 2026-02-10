import React, { useEffect } from "react";
import { TouchableOpacity, Text } from "react-native";
import { styles } from "./style";
import useUserFormContext from "../../hooks/useUserFormContext";

const SwitchJry = ({ switchJourneyTo, rootClass = "" }) => {
   const { label = "", url = "" } = switchJourneyTo;
   const {
      userFormContextActions: { userForm },
      state: { isLoading } = {},
   } = useUserFormContext();

   function handleClick() {
      userForm.setLoading(true);
      if (!url) return;
      // In React Native, we can't use window.open
      // You might want to implement navigation or linking
      setTimeout(() => {
         console.log("Opening URL:", url);
         // You can use Linking.openURL(url) here if needed
      }, 100);
   }

   useEffect(() => {
      return () => {
         if (isLoading) userForm.setLoading(false);
      };
   }, []);

   if (!label) return null;

   return (
      <TouchableOpacity 
         onPress={handleClick} 
         style={[styles.btnSwitchJry, rootClass]}
      >
         <Text style={styles.btnText}>{label}</Text>
      </TouchableOpacity>
   );
};

export default SwitchJry;
