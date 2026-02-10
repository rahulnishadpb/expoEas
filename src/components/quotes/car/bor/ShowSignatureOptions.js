import React, { useState } from "react";
import { View, Text, TouchableOpacity, Image, Platform } from "react-native";
import ImageCropPicker from "react-native-image-crop-picker";
import { useBor } from "./BorContext";
import Icons from "../../../../utilities/IconsV2";
import styles from "./ShowSignatureOptionsStyle";

const ShowSignatureOptions = (props) => {
  const { signOptions, setFileData } = props;

  const {
    handleScreens,
    prevSignature,
    handleSignatureFlow,
    uploadDocument,
    uploadError,
    signFlow,
  } = useBor();

  const [fileError, setFileError] = useState({ error: false, errorMessage: "" });

  /**
   * validateFile function validate the file extensions and seterror.
   * @param {object} file - file object with name, path, mime
   * @return {*} - returns  boolean value based on condition.
   */
  const validateFile = (file) => {
    const allowedExtensions = ["jpg", "jpeg", "png"];
    const fileExtension = file.name
      ? file.name.split(".").pop().toLowerCase()
      : file.path
      ? file.path.split(".").pop().toLowerCase()
      : "";
    
    if (!allowedExtensions.includes(fileExtension)) {
      setFileError({
        error: true,
        errorMessage: "Image type should be JPG, JPEG or PNG.",
      });
      setTimeout(() => {
        setFileError({ error: false, errorMessage: "" });
      }, 5000);
      return false;
    }
    setFileError({ error: false, errorMessage: "" });
    return true;
  };

  /**
   * handleUploadFile function check validation of file and setFile to state and move to next page.
   * @param {object} file - file object from image picker
   * @param {string} type - 'camera' or 'upload'
   */
  const handleUploadFile = async (type) => {
    try {
      let image;
      
      if (type === "camera") {
        image = await ImageCropPicker.openCamera({
          width: 300,
          height: 400,
          cropping: true,
          includeBase64: false,
          mediaType: "photo",
        });
      } else {
        // Upload from gallery
        image = await ImageCropPicker.openPicker({
          width: 300,
          height: 400,
          cropping: true,
          includeBase64: false,
          mediaType: "photo",
        });
      }

      if (!image) {
        return;
      }

      // Convert image picker response to file object format
      const pathArray = image.path.split("/");
      const fileName =
        image.filename ||
        (pathArray.length > 0 ? pathArray[pathArray.length - 1] : `signature_${new Date().getTime()}.jpg`);
      
      const uri = Platform.OS === "ios" && image.sourceURL
        ? image.sourceURL.replace("file://", "")
        : image.path;

      const fileObj = {
        name: fileName,
        filename: fileName,
        path: image.path,
        uri: uri,
        type: image.mime || "image/jpeg",
        size: image.size || 0,
      };

      const isValid = validateFile(fileObj);
      if (isValid) {
        setFileData(fileObj);
        handleSignatureFlow("MOVE TO CAMERA");
        handleScreens("MOVE_TO_CROP_PAGE");
      }
    } catch (error) {
      if (error.message !== "User cancelled image picker") {
        console.error("Image picker error:", error);
        setFileError({
          error: true,
          errorMessage: "Failed to select image. Please try again.",
        });
        setTimeout(() => {
          setFileError({ error: false, errorMessage: "" });
        }, 5000);
      }
    }
  };

  const handleOptionPress = (key, page) => {
    if (key === "signatureCanvas") {
      handleSignatureFlow(page);
      handleScreens(page);
    } else if (key === "camera") {
      handleUploadFile("camera");
    } else if (key === "upload") {
      handleUploadFile("upload");
    }
  };

  return (
    <View style={styles.container}>
      {prevSignature && (
        <View style={styles.prevUploadedSection}>
          <Text style={styles.prevUploadedText}>Use Your Last Signature</Text>
          <View style={styles.prevUploadedFlex}>
            <View style={styles.prevUploadedImage}>
              <Image
                source={{ uri: prevSignature }}
                style={styles.signatureImage}
                resizeMode="contain"
              />
            </View>
            <TouchableOpacity
              style={styles.nextButton}
              onPress={() => {
                handleSignatureFlow("PREVIOUSLY_UPLOADED");
                handleScreens("MOVE_TO_OTP");
              }}
              activeOpacity={0.7}
            >
              <Text style={styles.nextButtonText}>NEXT</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Sign digitally</Text>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => {
            handleScreens("MOVE_TO_FIRST_PAGE");
          }}
          activeOpacity={0.7}
        >
          <Image
            source={Icons.IC_CLOSEBLACK || Icons.IC_CROSS}
            style={styles.closeIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
      <View style={styles.body}>
        {signOptions.length > 0 && (
          <View style={styles.signOptions}>
            {signOptions.map(({ key, icon, label, page }, index) => (
              <TouchableOpacity
                style={styles.signOptionItem}
                key={`menu-${key}`}
                onPress={() => handleOptionPress(key, page)}
                activeOpacity={0.7}
              >
                <Image
                  source={icon}
                  style={styles.menuIcon}
                  resizeMode="contain"
                />
                <Text style={styles.signOptionText}>{label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>
      {/* showing error in case uploading failed */}
      {(uploadError || fileError.error) && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>
            {uploadError || fileError.errorMessage}
          </Text>
        </View>
      )}
    </View>
  );
};

export default ShowSignatureOptions;
