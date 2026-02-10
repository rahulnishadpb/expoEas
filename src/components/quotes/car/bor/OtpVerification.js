import React, { useState, useRef, useEffect } from "react";
import { View, Text, TouchableOpacity, Image, TextInput, Keyboard } from "react-native";
import { useSelector } from "react-redux";
import {
  sendOTPCode,
  verifyOTPCode,
  getEnquiries,
  updateEnquiry,
} from "../../../v2/quotesV2/api/quoteApiCall.js";
import Loader from "../../../../common/v2/loader/Loader.js";
import { useBor } from "./BorContext";
import styles from "./OtpVerificationStyle.js";

const OTP_TIMER = 30;
const BOR_TYPE = "BOR_CONSENT";
const ENQUIRY_POSTAPICALL_DELAYED_BY = 9000;

// Simple UUID generator for React Native (crypto.randomUUID() not always available)
const generateUUID = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

const OtpVerification = (props) => {
  const { refUrl, countryProductId, enquiryId } = useSelector((state) => state.quotesReducer);
  const { otpLength = 4, setBorVerifiedDoc } = props;
  const enquiries = useSelector((state) => state.quotesReducer.enquiries?.[0] || {});

  const [otpValues, setOtpValues] = useState(
    Array(otpLength)
      .fill({})
      .map(() => {
        return {
          id: generateUUID(),
          value: "",
          error: false,
        };
      })
  );
  const [timer, setTimer] = useState(30);
  const [timerInterval, setTimerInterval] = useState(null);
  const [isLoading, setisLoading] = useState(false);
  const [otpApiData, setotpApiData] = useState(null);
  const [verifyData, setVerifyData] = useState(null);
  const [isVerified, setisVerified] = useState(false);

  const inputRefs = useRef([]);
  const {
    BorFile,
    fieldData,
    handleScreens,
    handleBorPopup,
    prevSignature,
    signFlow,
    croppedImgInfo,
    handleRemoveBackgroundSignature,
    BorVerifiedSuccesfully,
  } = useBor();

  //sendOtp Api called once popup open.
  useEffect(() => {
    sendOTP();
  }, []);

  useEffect(() => {
    if (timer <= 0 && timerInterval) {
      clearInterval(timerInterval);
      setTimer(OTP_TIMER);
      setTimerInterval(null);
    }
  }, [timer]);

  /**
   *  resendotp Api is called ,created interval of 30 sec  on success response of (sendOTPCode) api call,
   *  which is cleared once timer reaches 0,
   */
  const sendOTP = async () => {
    // Api will be called only if timer reaches to 30
    if (otpValues?.length) {
      setOtpValues(
        Array(otpLength)
          .fill({})
          .map(() => {
            return {
              id: generateUUID(),
              value: "",
              error: false,
            };
          })
      );
    }
    if (timer < OTP_TIMER && timer > 0) return;
    const otpData = {};
    try {
      let reqParam = {
        enquiryId,
        sendOtpToEmail: 1,
        sendOtpToMobile: 1,
        type: BOR_TYPE,
      };
      otpApiData?.intervalId && clearInterval(otpApiData.intervalId);
      setisLoading(true);
      const res = await sendOTPCode(reqParam, refUrl);
      if (res.success) {
        otpData.errorStatus = res.success;
        otpData.Msg = res.message;
        let timerIntervalId = setInterval(() => setTimer((prev) => prev - 1), 1000);
        setTimerInterval(timerIntervalId);
      }
    } catch (err) {
      otpData.errorStatus = !err.response?.isError;
      otpData.Msg =
        err && err.response && err.response && err.response.message;
    } finally {
      setisLoading(false);
      setotpApiData(otpData);
      otpData.intervalId = setTimeout(() => setotpApiData(null), 5000);
    }
  };

  /**
   * validate value, update state and focus next input.
   */
  const handleChange = (text, index) => {
    // Validate value - only numbers allowed
    if (text !== "" && !/[0-9]/.test(text)) return;

    // Update otpValues
    const updatedValues = otpValues.map((otp, idx) => {
      if (idx !== index) {
        return otp;
      }
      // Reset error if value is provided
      return { ...otp, value: text, error: text === "" };
    });

    setOtpValues(updatedValues);

    // Auto-focus next input if value entered
    if (text && index < otpValues.length - 1) {
      const nextInput = inputRefs.current[index + 1];
      if (nextInput) {
        nextInput.focus();
      }
    }
  };

  /**
   * onKeyPress function handle specific key press.
   */
  const onKeyPress = (e, index) => {
    const key = e.nativeEvent.key;
    switch (key) {
      case "Backspace":
        if (index > 0 && !otpValues[index].value) {
          focusInput(index - 1);
        }
        break;
      default:
        break;
    }
  };

  /**
   * focusing inputs using index
   */
  const focusInput = (index) => {
    if (index < 0) {
      index = otpValues.length - 1;
    } else if (index > otpValues.length - 1) {
      index = (index % otpValues.length) - 1;
    }
    const prevInput = inputRefs?.current[index];
    if (prevInput) {
      prevInput.focus();
    }
  };

  /**
   * getEnqParam return param for enquiry Put call
   */
  const getEnqParam = () => {
    let param = {};
    fieldData?.length &&
      fieldData.forEach((data) => {
        if (data.fieldId === "policyNumber") param.policyNumber1 = data.value;
        else if (data.fieldId === "chassisNumber") {
          param.chassisNumber = data.value;
        }
      });
    param.enquiryId = enquiryId;
    param.countryProductId = countryProductId;
    param.borPreviousInsurer = true;
    return param;
  };

  // calling Enquiry Post url to get BORletterURL.
  async function callEnquiryPostApi() {
    return await getEnquiries({ enquiryIds: [enquiryId] }, refUrl, countryProductId).then((response) => {
      console.log("response-->", response?.data?.[0]?.borLetterUrls);
      if (response?.data) {
        BorVerifiedSuccesfully(response?.data);
        setBorVerifiedDoc(response.data?.[0]?.borLetterUrls);
      }
    });
  }

  /**
   * calling enquiry Api (PUT call) on success response of verify
   */
  const callEnquiryPutApi = async (enquiryParam) => {
    return await updateEnquiry(enquiryParam, refUrl, countryProductId);
  };

  /**
   * validate otp values and verify otp and userSelection Api called once otp is verfied.
   */
  const verifyOTP = async () => {
    let values = [];
    setOtpValues(
      otpValues.map((otp) => {
        if (otp.value) values.push(otp.value);
        return { ...otp, error: !otp.value };
      })
    );

    if (values.length < otpValues.length) return;
    let isOtpVerified = {};
    let isVerified = false;
    verifyData?.intervalId && clearInterval(verifyData.intervalId);
    try {
      let reqParam = {
        enquiryId,
        otp: Number(values.join("")),
        type: BOR_TYPE,
      };
      setisLoading(true);
      //calling otp verication Api (userSelection api )
      const res = await verifyOTPCode(reqParam, refUrl);
      if (res.success) {
          isOtpVerified.error = res?.success;
          isOtpVerified.message = res?.message;
          isVerified = true;
          //not calling removeSignatureBackground if flow is previouslyUploaded or isSignCanvas
          if (!(signFlow.previouslyUploaded || signFlow.isSignCanvas)) {
            handleRemoveBackgroundSignature();
          }
          let updatingFieldsinEnquiry = await callEnquiryPutApi(getEnqParam());
          if (updatingFieldsinEnquiry?.success) callEnquiryPostApi();
        } else {
          isOtpVerified.error = res?.success;
          isOtpVerified.message = res?.message;
      }
    } catch (err) {
      isOtpVerified.error = err.response?.data?.success;
      isOtpVerified.message = err.response?.data?.message;
    } finally {
      setisLoading(false);
      setisVerified(isVerified);
      setVerifyData(isOtpVerified);
      isOtpVerified.intervalId = setTimeout(() => {
        setVerifyData(null);
      }, 3000);
    }
  };

  // Handle image based on their origin
  let imageUri = "";
  console.log("croppedImage", croppedImgInfo?.croppedImg);
  if (signFlow.camera || signFlow.upload) {
    // In React Native, croppedImgInfo.croppedImg should have uri property
    imageUri = croppedImgInfo?.croppedImg?.uri || croppedImgInfo?.croppedImg?.path || "";
  } else if (signFlow.previouslyUploaded) {
    imageUri = prevSignature;
  } else {
    imageUri = BorFile?.url || BorFile?.uri || "";
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() =>
            signFlow.previouslyUploaded
              ? handleScreens("MOVE_TO_SIGN_OPTIONS")
              : handleScreens("MOVE_TO_SIGN/CROP_PAGE")
          }
          activeOpacity={0.7}
        >
          <Text style={styles.headerButtonText}>Verify Signature</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.main}>
        <View style={styles.otpSection}>
          <View style={styles.dashedBorder}>
            {imageUri ? (
              <Image
                source={{ uri: imageUri }}
                style={styles.signatureImage}
                resizeMode="contain"
              />
            ) : null}
          </View>

          {isLoading && <Loader />}
          <Text style={styles.otpLabel}>
            Enter Verification Code Sent on {enquiries?.mobileNumber}
          </Text>
          <View style={styles.otpSectionInputs}>
            <View style={styles.otpInputsFields}>
              {otpValues.map((otp, index) => {
                return (
                  <View style={styles.otpInputsItem} key={otp.id}>
                    <TextInput
                      style={[
                        styles.otpInput,
                        otp.error && styles.otpInputError,
                      ]}
                      value={otp.value}
                      ref={(ref) => (inputRefs.current[index] = ref)}
                      onKeyPress={(e) => onKeyPress(e, index)}
                      keyboardType="number-pad"
                      maxLength={1}
                      onChangeText={(text) => handleChange(text, index)}
                      autoFocus={index === 0}
                      selectTextOnFocus
                    />
                  </View>
                );
              })}
            </View>
          </View>
          <View style={styles.verificationSection}>
            <Text style={styles.verificationText}>Didn't get verification code?</Text>
            <TouchableOpacity
              style={styles.resendButton}
              onPress={sendOTP}
              activeOpacity={0.7}
            >
              <Text style={styles.resendButtonText}>RESEND CODE</Text>
            </TouchableOpacity>
            {otpApiData && (
              <View
                style={[
                  styles.messageContainer,
                  otpApiData.errorStatus
                    ? styles.messageSuccess
                    : styles.messageError,
                ]}
              >
                <Text
                  style={[
                    styles.messageText,
                    otpApiData.errorStatus
                      ? styles.messageTextSuccess
                      : styles.messageTextError,
                  ]}
                >
                  {otpApiData.Msg}
                </Text>
              </View>
            )}
            {verifyData && (
              <View
                style={[
                  styles.messageContainer,
                  verifyData.error
                    ? styles.messageSuccess
                    : styles.messageError,
                ]}
              >
                <Text
                  style={[
                    styles.messageText,
                    verifyData.error
                      ? styles.messageTextSuccess
                      : styles.messageTextError,
                  ]}
                >
                  {verifyData.message}
                </Text>
              </View>
            )}
          </View>
          <Text style={styles.signNote}>
            *I understand and agree that this represents my signature
          </Text>
          <View style={styles.expiresTimer}>
            {timer < OTP_TIMER && (
              <Text style={styles.timerText}>Expires in {timer} sec</Text>
            )}
          </View>
        </View>
        {isVerified ? (
          <View style={styles.footer}>
            <TouchableOpacity
              style={[styles.button, styles.buttonDone]}
              onPress={() => handleScreens("MOVE_TO_SUCCESS")}
              activeOpacity={0.7}
            >
              <Text style={styles.buttonDoneText}>Done</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.footer}>
            <TouchableOpacity
              style={[styles.button, styles.buttonCancel]}
              onPress={handleBorPopup}
              activeOpacity={0.7}
            >
              <Text style={styles.buttonCancelText}>CANCEL</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.buttonVerify]}
              onPress={verifyOTP}
              activeOpacity={0.7}
            >
              <Text style={styles.buttonVerifyText}>VERIFY</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

export default OtpVerification;
