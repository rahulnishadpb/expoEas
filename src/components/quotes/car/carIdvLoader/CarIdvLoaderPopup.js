import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import CustomImage from "../../../../common/v2/fields/customImage/CustomImage";
import Icons from "../../../../utilities/IconsV2";
import { styles } from "./CarIdvLoaderPopupStyle.js";

const CarIdvLoaderPopup = (props) => {
  const closePopup = () => {
    if (props.closePopup) {
      props.closePopup(false);
    }
  };

  if (!props.showLoaderPopup) {
    return null;
  }

  return (
    <View style={styles.loaderToolbox}>
      <View style={styles.loaderImgbox}>
        <CustomImage 
          source={Icons.IC_HAND}
          style={styles.handIcon}
        />
      </View>
      <View style={styles.loaderContent}>
        <Text style={styles.loaderText}>
          Please wait for all quotes to load
        </Text>
        <TouchableOpacity 
          style={styles.btnOkay}
          onPress={closePopup}
          activeOpacity={0.7}
        >
          <Text style={styles.btnOkayText}>Okay</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CarIdvLoaderPopup;
