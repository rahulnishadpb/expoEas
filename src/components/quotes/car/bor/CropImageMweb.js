import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import CropImage from "./cropImage/CropImage";
import { useBor } from "./BorContext";
import styles from "./CropImageMwebStyle";

const CropImageMweb = (props) => {
  const { enquiryId, onSuccess, enquiries } = props;
  const {
    BorFile,
    handleScreens,
    handleBorPopup,
    uploadDocument,
    croppedImgInfo,
  } = useBor();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => handleScreens("MOVE_TO_SIGN_OPTIONS")}
          activeOpacity={0.7}
        >
          <Text style={styles.headerButtonText}>Upload Signature</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.body}>
        <View style={styles.bodyInner}>
          <View style={styles.clearSection}>
            <Text style={styles.cropText}>Crop your signature</Text>
          </View>
          <View style={styles.drawSection}>
            <CropImage
              file={BorFile}
              onSuccess={onSuccess}
              enquiryId={enquiryId}
              isBorSignatureExist={false}
            />
          </View>
          <View style={styles.infoSection}>
            <Text style={styles.requiredSign}>
              Signature required: <Text style={styles.requiredSignStrong}>{enquiries?.cache?.name}</Text>
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.button, styles.buttonCancel]}
          onPress={handleBorPopup}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonCancelText}>CANCEL</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.buttonNext]}
          onPress={() => uploadDocument(croppedImgInfo.croppedImg, true)}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonNextText}>NEXT</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CropImageMweb;
