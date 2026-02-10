import React, { useState, useEffect } from "react";
import { View, Image, ActivityIndicator } from "react-native";
import { useSelector } from "react-redux";
import ImageCropPicker from "react-native-image-crop-picker";
import { getSignedUrl } from "../../../../v2/quotesV2/api/quoteApiCall";
import getColors from "../../../../../utilities/Color";
import styles from "./CropImageStyle";

function CropImage({
  file,
  onSuccess,
  previouslyUploadedImage,
  isBorSignatureExist,
  enquiryId,
  setPdfUrl,
}) {
  const [imageUri, setImageUri] = useState(null);
  const [previousSignature, setPreviousSignature] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const refUrl = useSelector((state) => state.quotesReducer.refUrl);
  const Colors = getColors();

  useEffect(() => {
    if (file) {
      // Handle PDF files - React Native doesn't support PDF display directly
      // You might need to use a PDF viewer library or handle differently
      if (file.type === "application/pdf" || file.path?.endsWith(".pdf")) {
        if (setPdfUrl) {
          setPdfUrl(file.uri || file.path);
        }
        setImageUri(null);
      } else {
        if (setPdfUrl) {
          setPdfUrl(null);
        }
       
        // In React Native, file objects from ImageCropPicker already have uri/path
        // No need for FileReader
        const uri = file.uri || file.path;
        if (uri) {
          setImageUri(uri);
          // Since ImageCropPicker already handles cropping, we can directly use the cropped image
          handleCroppedImage(file);
        }
      }
    } else {
      if (previouslyUploadedImage?.url) {
        let param = { url: previouslyUploadedImage?.url, enquiryId: enquiryId };
        getSignedUrl(param, refUrl)
          .then((res) => {
            console.log("rescrop", res);
            if (res?.status === 200) setPreviousSignature(res?.data?.ttlDocUrl);
          })
          .catch((error) => {
            console.error("Error getting signed URL:", error);
          });
      }
    }
  }, [file]);

  const handleCroppedImage = async (imageFile) => {
    try {
      setIsProcessing(true);
      
      // Convert image file to the format expected by onSuccess
      // ImageCropPicker already provides cropped image, so we format it appropriately
      const croppedFile = {
        uri: imageFile.uri || imageFile.path,
        type: imageFile.mime || "image/jpeg",
        name: imageFile.filename || `signature_${new Date().getTime()}.jpg`,
        size: imageFile.size || 0,
        path: imageFile.path,
      };

      // Call onSuccess with the cropped image
      onSuccess({ croppedImg: croppedFile });
    } catch (error) {
      console.error("Error processing cropped image:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  // If previous signature exists and should be displayed
  if (isBorSignatureExist && previousSignature) {
    return (
      <View style={styles.container}>
        <Image
          source={{ uri: previousSignature }}
          style={styles.fullImage}
          resizeMode="contain"
        />
      </View>
    );
  }

  // If no image source, show loading or nothing
  if (!imageUri) {
    return isProcessing ? (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={Colors.BLUE10 || "#007AFF"} />
      </View>
    ) : null;
  }

  // Display the cropped image
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: imageUri }}
        style={styles.croppedImage}
        resizeMode="contain"
      />
      {isProcessing && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={Colors.BLUE10 || "#007AFF"} />
        </View>
      )}
    </View>
  );
}

export default React.memo(CropImage);
