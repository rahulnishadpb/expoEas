import React, { useEffect, useRef, useState, useMemo } from 'react';
import {
  Modal,
  View,
  TouchableOpacity,
  Text,
  Image,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { Camera, useCameraDevice } from 'react-native-vision-camera';
import RNFS from '@dr.pogodin/react-native-fs';
import ImagePicker from 'react-native-image-crop-picker';
import { useSelector } from 'react-redux';
import createStyles from './style';

const CameraModel = ({ visible, onClose, onCapture }) => {
  const [hasPermission, setHasPermission] = useState(false);
  const [capturedPhoto, setCapturedPhoto] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const cameraRef = useRef(null);
  const device = useCameraDevice('back');
  const styles = useMemo(() => createStyles(), []);

  useEffect(() => {
    const checkPermissions = async () => {
      const status = await Camera.getCameraPermissionStatus();
      if (status === 'granted') {
        setHasPermission(true);
      } else {
        const request = await Camera.requestCameraPermission();
        setHasPermission(request === 'granted');
      }
    };
    checkPermissions();
  }, []);

  const takePhoto = async () => {
    if (!cameraRef.current) return;
    try {
      const photo = await cameraRef.current.takePhoto();
      setCapturedPhoto(`file://${photo.path}`);
      openCropper(`file://${photo.path}`);
    } catch (error) {
      console.log('Error capturing photo', error);
    }
  };

  const retake = () => {
    setCapturedPhoto(null);
  };

  const openCropper = async (photoUri) => {
    if (!photoUri) return;
    
    try {
      setIsProcessing(true);
      const imagePath = photoUri.replace('file://', '');
      
      const croppedImage = await ImagePicker.openCropper({
        path: imagePath,
        width: 300,
        height: 400,
        cropping: true,
        freeStyleCropEnabled: true,
        rotateButtonsEnabled: true,
      });

      // After cropping, automatically upload the image
      await handleImageUpload(croppedImage.path);
    } catch (error) {
      console.log('Error in cropping:', error);
      // If user cancels cropping, just show the original photo
      setCapturedPhoto(photoUri);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleImageUpload = async (imagePath) => {
    try {
      const stats = await RNFS.stat(imagePath);
      const name = imagePath.split('/').pop();
      const type = 'image/jpeg';

      const fileObj = {
        fileCopyUri: null,
        size: Number(stats.size),
        name,
        type,
        uri: `file://${imagePath}`,
      };

      onCapture([fileObj]);
      setCapturedPhoto(null);
      onClose();
    } catch (error) {
      console.error('Error uploading image:', error);
    }
  };

  if (!device || !hasPermission) return null;

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.container}>
        {capturedPhoto ? (
          <>
            {isProcessing ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={styles.activityIndicatorColor} />
                <Text style={styles.loadingText}>Processing image...</Text>
              </View>
            ) : (
              <>
                <Image 
                  source={{ uri: capturedPhoto }} 
                  style={styles.fullImage}
                />
                <View style={styles.previewControls}>
                  <TouchableOpacity onPress={retake}>
                    <Text style={styles.actionText}>Retake</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => openCropper(capturedPhoto)}>
                    <Text style={styles.actionText}>Edit</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </>
        ) : (
          <>
            <Camera
              ref={cameraRef}
              style={styles.cameraStyle}
              device={device}
              isActive={true}
              photo={true}
            />
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Text style={styles.closeIcon}>←</Text>
            </TouchableOpacity>

            <View style={styles.captureContainer}>
              <TouchableOpacity onPress={takePhoto} style={styles.shutterOuter}>
                <View style={styles.shutterInner} />
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>
    </Modal>
  );
};

export default CameraModel;