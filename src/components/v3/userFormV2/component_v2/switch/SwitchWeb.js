/**
 * @author Rahul Nishad
 * @component SwitchWeb
 */
//@library
import React from "react";
import { View } from "react-native";
//@components
import Prev from "./Prev";
import Next from "./Next";
import { styles } from "./style";

const SwitchWeb = () => {
   return (
      <View style={styles.formNavComponent}>
         <Prev
            imgUrl={"https://cdn.policybazaar.ae/pbuae/images/left-arrow-v2.svg"}
            className={"btn--btn-nave"}
            width={32}
            height={32}
            btnText={""}
         />
         <Next
            imgUrl={"https://cdn.policybazaar.ae/pbuae/images/right-arrow-v2.svg"}
            className={"btn--btn-nave"}
            width={32}
            height={32}
            btnText={""}
         />
      </View>
   );
};

export default SwitchWeb;
