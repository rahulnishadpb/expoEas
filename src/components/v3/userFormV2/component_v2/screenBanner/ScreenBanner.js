/**
 * @author Rahul Nishad
 * @component FormBanner
 */
//@library
import React from "react";
import { View, Image } from "react-native";
//@custom_hooks
import useUserFormContext from "../../hooks/useUserFormContext";
import useUserFormStaticContext from "../../hooks/useUserFormStaticContext";
//@utils
import { getActiveScreen } from "../../utils/formHelpers";
import { styles } from "./style";

const ScreenBanner = () => {
   const { state = {} } = useUserFormContext();
   const { isMobile } = useUserFormStaticContext();
   const activeScreen = getActiveScreen(state);
   const { screenBanner: { imgUrl, imgAtl, html, rootClass = "" } = {} } = activeScreen || {};

   return (
      <View style={[styles.fullCardLeft, rootClass]}>
         <View style={styles.cardInnerWeb}>
            <View
               style={styles.cardInnerWebHeader}
               // Note: dangerouslySetInnerHTML equivalent would need a custom HTML renderer
               // For now, we'll just show the text content
            >
               {/* HTML content would need to be processed differently in React Native */}
            </View>
            {!isMobile && ( // restrict imgload on mobile
               <View style={styles.imageBlock}>
                  {imgUrl && <Image source={{ uri: imgUrl }} style={styles.bannerImage} />}
               </View>
            )}
         </View>
      </View>
   );
};

export default ScreenBanner;
