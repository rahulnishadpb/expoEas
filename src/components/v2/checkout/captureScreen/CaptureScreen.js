import React, {useRef, useState, useEffect} from 'react';
import {View, Image, TouchableOpacity, Dimensions} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Camera, useCameraDevices} from 'react-native-vision-camera';
import SignatureCapture from 'react-native-signature-capture';
import ImagePicker from 'react-native-image-crop-picker';
import ButtonWithStaticIcon from '../../../../common/v2/button/Buttons';
import SignatureVerificationScreen from './SignatureVerificationScreen';
import IntialHeader from '../../header/IntialHeader';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import createStyles from './style';
import {useSelector} from 'react-redux';
import {useMemo} from 'react';
import Icons from '../../../../utilities/IconsV2';
import StorageUtils from '../../../../utilities/StorageUtils';

const CaptureScreen = ({route, ...props}) => {
  const style = useMemo(() => createStyles(), []);
  const [photoUri, setPhotoUri] = useState(null);
  const [signatureData, setSignatureData] = useState(null);
  const [isSignDrag, setIsSignDrag] = useState(false);
  const [isCameraMode, setIsCameraMode] = useState(true);
  const [countryProductId, setCountryProductId] = useState(null);

  const [isVerifySignScreen, setIsVerifySignScreen] = useState(false);
  const [previewSize, setPreviewSize] = useState({width: 0, height: 0});
  const [flashMode, setFlashMode] = useState('off');
  const [imageData, setImageData] = useState(null);
  const cameraRef = useRef(null);
  const signatureRef = useRef(null);
  const navigation = useNavigation();

  const isFocused = useIsFocused();
  const devices = useCameraDevices();
  const device = devices.back;
  const supportsFlash = device?.hasFlash || false;

  // mode type - camera (-2),signature(-1),upload(0)

  useEffect(() => {
    const calculatePreviewSize = async () => {
      if (cameraRef.current) {
        const cameraInfo = await cameraRef.current.getCameraInfo();
        const {availableCaptureSizes} = cameraInfo;
        const previewWidth = Dimensions.get('window').width;
        const previewHeight =
          previewWidth / availableCaptureSizes[0].aspectRatio;
        setPreviewSize({width: previewWidth, height: previewHeight});
      }
    };

    calculatePreviewSize();
  }, []);
  useEffect(() => {
    let mode = route?.params?.mode;
    let isVerifySignScreen = route?.params?.isVerifySignScreen;
    let photoUri = route?.params?.photoUri;
    let imageData = route?.params?.image;
    setImageData(imageData);
    const handleUploadFromGallery = () => {
      if (isVerifySignScreen && photoUri) {
        setPhotoUri(photoUri);
        setIsVerifySignScreen(isVerifySignScreen);
      }
    };

    if (mode !== null) {
      switch (mode) {
        case 1:
          setIsCameraMode(true);
          break;
        case 2:
          handleUploadFromGallery();
          break;
        case -1:
          handleUploadFromGallery();
          break;
        case 0:
          setIsCameraMode(false);

          break;

        default:
          break;
      }
    }
  }, [route?.params?.mode]);

  useEffect(() => {
    if (isFocused) {
      const countryProductId = StorageUtils.getCountryProductId()
      setCountryProductId(countryProductId);
    }
  }, [isFocused]);

  const handleCapturePhoto = async () => {
    if (cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePhoto({
          photoCodec: 'jpeg',
          qualityPrioritization: 'speed',
          flash: true,

          quality: 90,
          skipMetadata: true,
        });
        const croppedPhoto = await ImagePicker.openCropper({
          path: photo.path,
          width: 300,
          height: 300,
          cropping: true,
          cropperCircleOverlay: false,
          includeBase64: true,
        });
        // setPhotoUri(photo.path);
        setPhotoUri(croppedPhoto.path);
        console.log(photo, '>>>>>>>>');
        setImageData(croppedPhoto);
        if (croppedPhoto.path) {
          setIsVerifySignScreen(true);
        }
      } catch (error) {
        console.log(error);
      }
    }
  };

  const handleSaveSignature = async () => {
    if (signatureRef.current) {
      try {
        const result = await signatureRef.current.saveImage();
        handleSignatureSaved(result);
      } catch (error) {
        console.log(error);
      }
    }
  };
  const handleResetSignature = () => {
    if (signatureRef.current) {
      signatureRef.current.resetImage();
      setIsSignDrag(false);
    }
  };
  const handleSignatureSaved = result => {
    console.log(result, 'result');
    if (result?.encoded) {
      setSignatureData(result);
      setIsVerifySignScreen(true);
    }
  };
  const handleGoBack = () => {
    if (
      !isVerifySignScreen ||
      route?.params?.mode == 2 ||
      route?.params?.mode == -1
    ) {
      navigation.goBack();
    } else {
      setIsVerifySignScreen(false);
      setSignatureData(null);
      setPhotoUri(null);
      setIsSignDrag(false);
    }
  };
  const handleToggleFlash = () => {
    if (cameraRef.current) {
      setFlashMode(flashMode == 'on' ? 'off' : 'on');
    }
  };

  return (
    <SafeAreaView style={{flex: 1}}>
      <View style={style.header}>
        <IntialHeader
          onBackHandler={() => {
            handleGoBack();
          }}
          adjacentTitle={
            isVerifySignScreen
              ? 'Verify Signature'
              : isCameraMode
              ? 'Camera'
              : 'Signature Pad'
          }
        />
      </View>
      {isVerifySignScreen && countryProductId ? (
        <SignatureVerificationScreen
          photoUri={photoUri}
          signatureData={signatureData}
          handleGoBack={handleGoBack}
          imageData={imageData}
          countryProductId={countryProductId}
          from={route?.params?.from}
          mode={route?.params?.mode}
          v2Quotes={route?.params?.v2Quotes}
          enquiries={route?.params?.enquiries}
          refererurl={route?.params?.refererurl}
          enquiryId={route?.params?.enquiryId}
        />
      ) : (
        <>
          {route.params.mode != 2 && (
            <View style={style.container}>
              {isCameraMode && (
                <View
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    top: '2%',
                    left: 10,
                    borderColor: 'white',
                    borderWidth: 1,
                    height: 40,
                    width: 40,
                    borderRadius: 100,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <TouchableOpacity onPress={handleToggleFlash}>
                    <Image
                      style={{height: 30, width: 30}}
                      source={
                        flashMode == 'on' ? Icons.IC_FLASH : Icons.IC_FLASH_OFF
                      }
                    />
                  </TouchableOpacity>
                </View>
              )}
              <View style={style.container}>
                {device != null && isCameraMode ? (
                  <View style={style.cameraContainer}>
                    <Camera
                      ref={cameraRef}
                      torch={supportsFlash ? flashMode : 'off'}
                      style={style.camera}
                      device={device}
                      isActive={true}
                      photo={true}
                      autoFocus="continuous"
                    />
                  </View>
                ) : (
                  <View style={style.signatureContainer}>
                    <SignatureCapture
                      style={style.signature}
                      ref={signatureRef}
                      showNativeButtons={false}
                      onDragEvent={res => {
                        setIsSignDrag(res.dragged);
                      }}
                      showTitleLabel={false}
                      onSaveEvent={handleSignatureSaved}
                    />
                  </View>
                )}
              </View>

              <View style={style.buttonMainContainer}>
                <View style={style.buttonContainer}>
                  {isCameraMode && (
                    <View
                      style={{
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <TouchableOpacity
                        style={{
                          width: 80,
                          height: 80,
                          borderRadius: 40,
                          backgroundColor: 'black',
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}
                        onPress={handleCapturePhoto}>
                        <View
                          style={{
                            width: 64,
                            height: 64,
                            borderRadius: 32,
                            backgroundColor: 'white',
                            justifyContent: 'center',
                            alignItems: 'center',
                          }}>
                          <View
                            style={{
                              width: 44,
                              height: 44,
                              borderRadius: 32,
                              backgroundColor: 'red',
                            }}
                          />
                        </View>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
                <View>
                  {!isCameraMode && (
                    <View
                      style={{
                        flexDirection: 'row',
                        flexWrap: 'wrap',
                        justifyContent: 'space-evenly',
                      }}>
                      <View style={{width: '40%'}}>
                        <ButtonWithStaticIcon
                          icon={Icons.IC_RESET}
                          title="Reset"
                          onPress={handleResetSignature}
                        />
                      </View>
                      <View style={{width: '40%'}}>
                        <ButtonWithStaticIcon
                          icon={Icons.IC_SAVE}
                          title="Save"
                          disabled={!isSignDrag}
                          onPress={handleSaveSignature}
                        />
                      </View>
                    </View>
                  )}
                </View>
              </View>
            </View>
          )}
        </>
      )}
    </SafeAreaView>
  );
};

export default CaptureScreen;
