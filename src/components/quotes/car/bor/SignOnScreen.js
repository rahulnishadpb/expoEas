import React, { useEffect, useRef, useState } from "react";
import { View, Text, TouchableOpacity, Image, Dimensions } from "react-native";
import { useSelector } from "react-redux";
import SignatureCapture from "react-native-signature-capture";
import { useBor } from "./BorContext";
import Icons from "../../../../utilities/IconsV2";
import styles from "./SignOnScreenStyle.js";
import { findEnquiry } from "../../../../utilities/QuoteUtils.js";

const SignOnScreen = (props) => {
  const [isCanvasEmpty, setIsCanvasEmpty] = useState(true);
  const [canvasWidth, setCanvasWidth] = useState(Dimensions.get("window").width - 40);
  const { uploadCroppedImg, handleBack } = props;
  const sigPad = useRef(null);

  const { enquiryId, enquiries } = useSelector((state) => state.quotesReducer);
  const { BorFile, uploadDocument, handleScreens, handleBorPopup } = useBor();

  const enquiry = findEnquiry(enquiries, enquiryId) || {};

  useEffect(() => {
    // Handle screen size changes
    const subscription = Dimensions.addEventListener("change", ({ window }) => {
      const maxWidth = 900;
      const newWidth = Math.min(window.width - 40, maxWidth);
      setCanvasWidth(newWidth);
    });

    return () => subscription?.remove();
  }, []);

  useEffect(() => {
    // Load existing signature if BorFile exists
    if (BorFile && sigPad.current) {
      // In React Native, if BorFile is an image object, we can load it
      // SignatureCapture doesn't support loading from file directly, so we might need to handle differently
      // For now, we'll just mark as not empty if BorFile exists
      if (BorFile.uri || BorFile.path) {
        setIsCanvasEmpty(false);
      }
    }
  }, [BorFile]);

  const onEnd = () => {
    if (sigPad.current) {
      const isEmpty = sigPad.current.isEmpty();
      setIsCanvasEmpty(isEmpty);
    }
  };

  const onClear = () => {
    if (sigPad.current) {
      sigPad.current.resetImage();
      setIsCanvasEmpty(true);
    }
  };

  const convertBase64ToFileObj = (base64Url) => {
    // Convert base64 to file object format for React Native
    const match = base64Url?.match(/^data:image\/([a-zA-Z]+);base64,/);
    const extension = match?.[1] || "png";
    const mime = match?.[0] || "image/png";

    return {
      uri: base64Url,
      type: mime,
      name: `digital_signature.${extension}`,
      filename: `digital_signature.${extension}`,
    };
  };

  // Use a ref to track if we're saving (when user clicks SAVE button)
  const isSavingRef = useRef(false);

  const handleSignatureSave = (result) => {
    // This is called from onSaveEvent when saveImage() is triggered
    // The result contains both encoded (base64) and pathName (file path)
    // For React Native FormData, we need to use pathName (file path), not base64
    if (isSavingRef.current && result?.pathName) {
      const { pathName, encoded } = result;
      
      // Extract filename from pathName or use default
      const pathArray = pathName.split('/');
      const filename = pathArray.length > 0 
        ? pathArray[pathArray.length - 1] 
        : `digital_signature_${new Date().getTime()}.png`;

      // Convert to file object with proper format for React Native FormData
      // FormData expects uri (file path), type, and name properties
      const fileObj = {
        uri: pathName, // Use the file path, not base64 data URI
        name: filename,
        filename: filename,
        type: 'image/png',
      };
      console.log("fileObj", fileObj);

      if (uploadCroppedImg) {
        uploadCroppedImg(true, fileObj, "file");
      } else {
        uploadDocument(fileObj, false); // false (compression img or not)
      }

      // Reset the saving flag
      isSavingRef.current = false;
    } else if (isSavingRef.current && !result?.pathName) {
      // If pathName is not available, log error and reset flag
      console.error("Signature save failed: pathName not found in result", result);
      isSavingRef.current = false;
    } else {
      // Just update the empty state if not saving
      setIsCanvasEmpty(false);
    }
  };

  const onSave = () => {
    if (!sigPad.current || isCanvasEmpty) {
      return;
    }

    try {
      // Set flag to indicate we're saving
      isSavingRef.current = true;
      // saveImage() triggers onSaveEvent callback, it doesn't return a value
      sigPad.current.saveImage();
    } catch (error) {
      console.error("Error saving signature:", error);
      isSavingRef.current = false;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => {
            handleBack ? handleBack() : handleScreens("MOVE_TO_SIGN_OPTIONS");
          }}
          activeOpacity={0.7}
        >
          <Text style={styles.headerButtonText}>Sign on Screen</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.body}>
        <View style={styles.bodyInner}>
          <View style={styles.clearSection}>
            <TouchableOpacity
              style={styles.clearButton}
              onPress={onClear}
              activeOpacity={0.7}
            >
              <Image
                source={Icons.IC_ROTATE || Icons.IC_CROSS}
                style={styles.clearIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
          <View style={styles.drawSection}>
            <SignatureCapture
              ref={sigPad}
              onDragEvent={(res) => {
                setIsCanvasEmpty(!res.dragged);
              }}
              onSaveEvent={handleSignatureSave}
              style={styles.signatureCanvas}
              showNativeButtons={false}
              showTitleLabel={false}
              viewMode="portrait"
              minStrokeWidth={1}
              maxStrokeWidth={3}
              strokeColor="#000000"
              backgroundColor="#FFFFFF"
            />
          </View>
          <View style={styles.infoSection}>
            <Text style={styles.requiredSign}>
              Signature required: <Text style={styles.requiredSignStrong}>
                {enquiry?.name}
              </Text>
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.button, styles.buttonCancel]}
          onPress={() => (handleBack ? handleBack() : handleBorPopup())}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonCancelText}>CANCEL</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.button,
            styles.buttonSave,
            isCanvasEmpty && styles.buttonDisabled,
          ]}
          onPress={onSave}
          disabled={isCanvasEmpty}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.buttonSaveText,
              isCanvasEmpty && styles.buttonSaveTextDisabled,
            ]}
          >
            SAVE
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SignOnScreen;
