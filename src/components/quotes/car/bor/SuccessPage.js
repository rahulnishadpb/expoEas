import React from "react";
import { View, Text, TouchableOpacity, Image, ActivityIndicator } from "react-native";
import { useBor } from "./BorContext";
import Icons from "../../../../utilities/IconsV2";
import styles from "./SuccessPageStyle.js";

const SuccessPage = (props) => {
  const { proceedButton, handleRemoveSignature, handleDownloadBor, borDocUrl } =
    useBor();

  return (
    <View style={styles.container}>
      <View style={styles.signatureUpload}>
        <Image
          source={Icons.IC_CHECKMARK_CIRCLE || Icons.IC_CHECK}
          style={styles.successIcon}
          resizeMode="contain"
        />
        <Text style={styles.signatureUploadText}>
          Signature Upload successfully
        </Text>
      </View>
      <View style={styles.footer}>
        {borDocUrl ? (
          <TouchableOpacity
            style={styles.transparentButton}
            onPress={handleDownloadBor}
            activeOpacity={0.7}
          >
            <Image
              source={Icons.IC_DOWNLOAD || Icons.IC_DOWNLOAD2}
              style={styles.buttonIcon}
              resizeMode="contain"
            />
            <Text style={styles.transparentButtonText}>Download BOR</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.processingContainer}>
            <Text style={styles.processingText}>BOR is Processing</Text>
            <View style={styles.dotsAnimation}>
              <ActivityIndicator size="small" color="#007AFF" />
            </View>
          </View>
        )}
        {borDocUrl && (
          <TouchableOpacity
            style={styles.transparentButton}
            onPress={handleRemoveSignature}
            activeOpacity={0.7}
          >
            <Image
              source={Icons.IC_CLOSE_CIRCLE || Icons.IC_CROSS}
              style={styles.buttonIcon}
              resizeMode="contain"
            />
            <Text style={styles.transparentButtonText}>Remove Signature</Text>
          </TouchableOpacity>
        )}
        <View style={styles.proceedButtonContainer}>
          <TouchableOpacity
            style={styles.proceedButton}
            onPress={proceedButton}
            activeOpacity={0.7}
          >
            <Text style={styles.proceedButtonText}>Done</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default SuccessPage;
