/**
 * @author Rahul Nishad
 * @component Prev
 */
//@library
import React from "react";
import { TouchableOpacity, Text, View } from "react-native";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
//@custom_hooks
import useUserFormContext from "../../hooks/useUserFormContext";
import { styles } from "./style";

const Prev = ({
   btnText = "Back",
}) => {
   const {
      state: { isLoading } = {},
      userFormContextActions: { userForm },
   } = useUserFormContext();

   const backClickHandler = () => {
      userForm.decrementScreen();
   };

   return (
      <TouchableOpacity 
         style={[styles.btnBack]} 
         disabled={isLoading} 
         onPress={backClickHandler}
      >
         <MaterialIcons name="arrow-back" size={26} color="#0065ff" />
         <Text style={styles.btnText}>{btnText}</Text>
      </TouchableOpacity>
   );
};

export default Prev;
