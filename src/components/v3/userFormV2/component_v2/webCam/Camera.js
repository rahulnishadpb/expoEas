import React, { useRef, useState, useEffect } from "react";
import { View, TouchableOpacity, Text, Dimensions } from "react-native";
import { Camera, useCameraDevice, useCameraPermission } from "react-native-vision-camera";
import { styles } from "./style";

const CONSTRAINTS = {
   audio: false,
   video: { facingMode: "environment" },
};

const CameraComponent = ({
   onCapture = () => null,
   screenshotQuality = 0.95,
   screenshotFormat = "image/png",
   constraints = CONSTRAINTS,
   onClose = () => null,
}) => {
   const cameraRef = useRef(null);
   const [cameraPosition, setCameraPosition] = useState("back");
   const { hasPermission, requestPermission } = useCameraPermission();
   const device = useCameraDevice(cameraPosition);

   useEffect(() => {
      if (hasPermission === false) {
         requestPermission();
      }
   }, [hasPermission, requestPermission]);

   const handleCapture = async () => {
      if (cameraRef.current) {
         try {
            const photo = await cameraRef.current.takePhoto({
               qualityPrioritization: 'quality',
               flash: 'off',
               enableShutterSound: false,
            });
            
            // Convert to format compatible with existing code
            const formattedPhoto = {
               uri: `file://${photo.path}`,
               type: screenshotFormat === "image/jpeg" ? "image/jpeg" : "image/png",
               size: 0, // react-native-vision-camera doesn't provide size immediately
            };
            
            onCapture(formattedPhoto);
         } catch (error) {
            console.error("Error taking picture:", error);
         }
      }
   };

   const flipCamera = () => {
      setCameraPosition(prevPosition => 
         prevPosition === "back" ? "front" : "back"
      );
   };

   if (hasPermission === null || hasPermission === undefined) {
      return <View style={styles.container}><Text>Requesting camera permission...</Text></View>;
   }
   if (hasPermission === false) {
      return <View style={styles.container}><Text>No access to camera</Text></View>;
   }
   if (device == null) {
      return <View style={styles.container}><Text>Loading camera...</Text></View>;
   }

   return (
      <View style={styles.videoMain}>
         <View style={styles.videoMainBody}>
            <View style={styles.videoContainer}>
               <Camera
                  ref={cameraRef}
                  style={styles.camera}
                  device={device}
                  isActive={true}
                  photo={true}
               />
               <View style={styles.videoOverlay} />
            </View>
            <TouchableOpacity 
               style={styles.btnCapture} 
               onPress={handleCapture}
            >
               <View style={styles.captureField} />
            </TouchableOpacity>
            <TouchableOpacity 
               style={styles.btnCaptureClose} 
               onPress={onClose}
            >
               <View style={styles.btnCaptureLine} />
            </TouchableOpacity>
            <TouchableOpacity 
               style={styles.btnFlipCamera} 
               onPress={flipCamera}
            >
               <Text style={styles.btnFlipText}>Flip</Text>
            </TouchableOpacity>
         </View>
      </View>
   );
};

export default CameraComponent;
