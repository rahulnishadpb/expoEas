import React, { useState } from "react";
import { View, Text, TouchableOpacity, Image, FlatList } from "react-native";
import { useBor } from "./BorContext";
import Icons from "../../../../utilities/IconsV2";
import styles from "./SignDigitallyStyle.js";

const SignDigitally = () => {
  const { handleSignDigitally, disbaledSignDigitally } = useBor();
  const [showTooltip, setShowTooltip] = useState(false);

  const tooltipItems = [
    "Signature should be done with black ink on white background.",
    "Image type should be JPG, JPEG or PNG.",
  ];

  const renderTooltipItem = ({ item }) => (
    <View style={styles.tooltipListItem}>
      <View style={styles.bullet} />
      <Text style={styles.tooltipText}>{item}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.digitalSign}>
        <TouchableOpacity
          style={[
            styles.digitalSignButton,
            disbaledSignDigitally && styles.digitalSignButtonDisabled,
          ]}
          onPress={handleSignDigitally}
          // disabled={disbaledSignDigitally} //TODO TANVI
          activeOpacity={0.7}
        >
          <Image
            source={Icons.IC_UPLOAD || Icons.IC_DOWNLOAD}
            style={styles.uploadIcon}
            resizeMode="contain"
          />
          <Text
            style={[
              styles.buttonText,
              disbaledSignDigitally && styles.buttonTextDisabled,
            ]}
          >
            Sign Digitally
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.tooltipButton}
          onPress={() => setShowTooltip(!showTooltip)}
          activeOpacity={0.7}
        >
          <Image
            source={Icons.IC_INFORMATION}
            style={styles.infoIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        {showTooltip && (
          <View style={styles.tooltipContainer}>
            <FlatList
              data={tooltipItems}
              renderItem={renderTooltipItem}
              keyExtractor={(item, index) => index.toString()}
              scrollEnabled={false}
            />
          </View>
        )}
      </View>
    </View>
  );
};

export default SignDigitally;
