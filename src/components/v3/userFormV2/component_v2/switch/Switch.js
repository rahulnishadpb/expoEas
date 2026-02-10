import React from "react";
import { View } from "react-native";
import useUserFormStaticContext from "../../hooks/useUserFormStaticContext";
import Next from "./Next";
import Prev from "./Prev";
import SwitchWeb from "./SwitchWeb";
import { styles } from "./style";

const Switch = () => {
   return (
      <>
         <SwitchMob /> 
      </>
   );
};

function SwitchMob() {
   return (
      <View style={styles.navgationSection}>
         <Prev />
         <Next />
      </View>
   );
}

export default Switch;
