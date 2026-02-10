import {
  View,
  Text,
  TouchableWithoutFeedback,
  Image,
  Keyboard,
  TouchableOpacity,
  Platform,
} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import OtpBox from '../../../../common/v2/otpBox/OtpBoxType3';
import {
  generateMafSignature,
  generateQuotation,
  removeSignatureBackground,
  resendUserOtp,
  uploadDocuments,
  verifyUserOtp,
} from './api/captureScreenApiCall';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {checkoutEnquiry} from '../api/checkoutApiCall';
import Configs from '../../../../api/Configs';
import {fetchEnquiries} from '../../../../../Actions';
import {Enquiries_Url} from '../../../../utilities/Url';
import createStyles from './style';
import Strings from '../../../../utilities/Strings';
import ButtonsCheckout from '../../../../common/v2/button/ButtonsCheckout';
import StorageKeys from '../../../../utilities/keys/StorageKeys';
import Loader from '../../../../common/v2/loader/Loader';
import RouteKeys from '../../../../utilities/keys/RouteKeys';
import StorageUtils from '../../../../utilities/StorageUtils';
const SignatureVerificationScreen = ({
  countryProductId = 1,
  photoUri,
  signatureData,
  enquiries,
  v2Quotes,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const navigation = useNavigation();
  const [urlId, setUrlId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const states = useSelector(states => states.checkout);
  const globalState = useSelector(states => states.APIWrapperReducer);
  const [otp, setOtp] = useState('');
  const [isOtpSuccess, setIsOtpSuccess] = useState(false);
  const [isOtpError, setIsOtpError] = useState(false);
  const [isCodeResendOtp, setIsCodeResendOtp] = useState(false);
  const [image, setImage] = useState(null);
  const [uploadDocumentsResponse, setUploadDocumentsResponse] = useState({});
  const [
    removeSignatureBackgroundResponse,
    setRemoveSignatureBackgroundResponse,
  ] = useState({});
  const isFocused = useIsFocused();
  const dispatch = useDispatch();

  useEffect(() => {
    if (isFocused) {
      let refererurl = states['refererurl'];
      let enquiryId = states['enquiryId'];
      if (props.refererurl && props.enquiryId) {
        refererurl = props.refererurl;
        enquiryId = props.enquiryId;
      }

      // let enquiries = states['enquiries'];
      if (refererurl && enquiryId && enquiries) {
        StorageUtils.saveDataToStorage(StorageKeys.ENQUIRY_ID, enquiryId)
      }
    }
  }, [isFocused]);

  useEffect(() => {
    if (isFocused) {
      let refererurl = states['refererurl'];
      let enquiryId = states['enquiryId'];
      //  let enquiries = states['enquiries'];
      if (refererurl && enquiryId && enquiries) {
        resendOtpHandler(null);
        props.mode != -1 && uploadDocumentsHandler();
      }
    }
  }, [isFocused, states['refererurl'], states['enquiryId'], states['enquiries']]);

  const handleCancelSignature = () => {
    navigation.goBack();
  };

  const dismissKeyboard = () => {
    Keyboard.dismiss();
  };

  const uploadDocumentsHandler = async () => {
    if (signatureData) {
      let imageData = signatureData;

      let images = [];
      let isAllowedExtensionError = false;
      let isFileSizeError = false;
      const allowedExtensions = /(\.jpg|\.jpeg|\.png)$/i;

      const {encoded, pathName} = imageData;

      let fileSize = (encoded.length * 0.75) / 1024 / 1024;
      const isAllowedExtensions = allowedExtensions.exec(pathName);
      const is5MbFileSize = fileSize <= 5;
      if (!isAllowedExtensions) {
        isAllowedExtensionError = true;
      }
      if (!is5MbFileSize) {
        isFileSizeError = true;
      }
      if (isAllowedExtensions && is5MbFileSize) {
        let originalName = pathName.split('/').pop() || '';
        if (!originalName) {
          originalName = `${capitalize(
            this.documentType,
          )}_${new Date().getTime()}.jpg`;
        }

        images.push({
          filename: originalName,
          name: originalName,
          filetype: 'image/png', // Assuming it's a PNG file based on the given example
          uri: pathName,
          id: 0,
          size: fileSize,
          path: pathName,
        });
      }
      setImage(images[0]);

      let formData = new FormData();
      formData.append('file', {
        uri: images[0].uri,
        type: images[0].filetype,
        name: images[0].filename,
      });

      formData.append('enquiryId', states['enquiryId']);
      formData.append('documentId', '53');

      if (!isAllowedExtensionError && !isFileSizeError && images.length) {
        uploadDocuments(formData, states['refererurl'], states['enquiryId'])
          .then(res => {
            if (res.docId) {
              enquiryHandler(res.docId);
              setUploadDocumentsResponse({...res});
            }
            // return res;
          })
          .catch(err => {
            console.log(err, 'err');
            return err;
          });
      }
    } else {
      let imageData = props.imageData;
      let images = [];
      let isAllowedExtensionError = false;
      let isFileSizeError = false;
      const allowedExtensions = /(\.jpg|\.jpeg|\.png|\.pdf|\.heic)$/i;

      const {size, filename, path, mime, sourceURL} = imageData;
      let fileSize = size / 1024 / 1024;
      const isAllowedExtensions = allowedExtensions.exec(path || filename);
      const is5MbFileSize = fileSize <= 5;
      if (!isAllowedExtensions) {
        isAllowedExtensionError = true;
      }
      if (!is5MbFileSize) {
        isFileSizeError = true;
      }
      if (isAllowedExtensions && is5MbFileSize) {
        const pathArray = path.split('/');
        const originalName =
          filename || (path && pathArray.length > 0)
            ? pathArray[pathArray.length - 1]
            : `Document_${new Date().getTime()}.jpg`;
        const uri =
          Platform.OS === 'ios' && sourceURL
            ? sourceURL.replace('file://', '')
            : path;
        images.push({
          filename: originalName,
          name: originalName,
          filetype: mime,
          uri: Platform.OS === 'android' ? `file://${uri}` : uri,
          id: parseInt(0, 10),
          size: size,
          path: path,
        });
      }
      setImage(images[0]);
      let formData = new FormData();

      formData.append('file', {
        uri: images[0].uri,
        type: images[0].filetype,
        name: images[0].filename,
      });
      formData.append('enquiryId', states['enquiryId']);
      formData.append('documentId', '53');

      if (!isAllowedExtensionError && !isFileSizeError && images.length) {
        uploadDocuments(formData, states['refererurl'], states['enquiryId'])
          .then(res => {
            if (res.docId) {
              enquiryHandler(res.docId);
              setUploadDocumentsResponse({...res});
            }
          })
          .catch(err => {
            return err;
          });
      }
    }

    // this.selectFile(images, isAllowedExtensionError, isFileSizeError);
  };
  const verifyUserOtpHandler = () => {
    // Implement your signature verification logic here using the entered OTP (otp)
    let body = null;
    let refererurl = states['refererurl'];
    let enquiryId = states['enquiryId'];
    // let enquiries = states['enquiries'];
    // let v2Quotes = states['v2Quotes'];

    if (enquiryId && otp && refererurl) {
      body = {
        enquiryId,
        otp: +otp,
        type: 'DIGITAL_SIGNATURE',
      };
    }
    if (body) {
      setIsLoading(true);
      verifyUserOtp({...body}, refererurl)
        .then(res => {
          setIsLoading(false);
          console.log(res, enquiries, 'enquiries', v2Quotes);
          if (res.success) {
            setIsOtpSuccess(true);
            setIsOtpError(false);

            props.mode == 0 || props.mode == -1
              ? generateSignatureHandler()
              : removeSignatureBackgroundHandler();
          } else {
            setIsOtpSuccess(false);
            setIsOtpError(true);
          }
        })
        .catch(err => {
          console.log(err);
          setIsOtpSuccess(false);
          setIsOtpError(true);
        });
    }
  };
  const getOtpValueHandler = value => {
    setOtp(value);
  };
  const resendOtpHandler = value => {
    setIsCodeResendOtp(false);
    let enquiryId = states['enquiryId'];
    let refererUrl = states['refererurl'];
    let body = null;
    if (enquiryId && refererUrl) {
      body = {
        enquiryId: enquiryId,
        sendOtpToEmail: 0,
        sendOtpToMobile: 1,
        type: 'DIGITAL_SIGNATURE',
      };
      if (props.from == 'bore') {
        body = {
          enquiryId: enquiryId,
          sendOtpToEmail: 1,
          sendOtpToMobile: 1,
          type: 'BOR_CONSENT',
        };
      }
    }
    if (body) {
      setIsLoading(true);
      resendUserOtp(body, states['refererurl'])
        .then(res => {
          setIsLoading(false);
          console.log(res);
          if (value == 'RESEND CODE') {
            setIsCodeResendOtp(true);
          }
        })
        .catch(err => {
          setIsCodeResendOtp(false);

          console.log(err);
        });
    }
  };
  const enquiryHandler = docId => {
    let refererurl = states['refererurl'];
    let nextJsonUrl = {
      method: 'PUT',
      url: `${Configs.BASE_URL}/user/enquiry`,
    };
    let nextJsonUrlBody = null;

    if (docId || uploadDocumentsResponse.docId) {
      nextJsonUrlBody = {
        digitalSignatureUrls: [
          {
            fileName: 'digital_signature',
            url: docId || uploadDocumentsResponse.docId,
            updatedBy: `By User ${enquiries[0].name}`,
          },
        ],
        enquiryId: states['enquiryId'],
      };
    }

    if (nextJsonUrlBody) {
      checkoutEnquiry(
        nextJsonUrl.method,
        nextJsonUrl.url,
        nextJsonUrlBody,
        refererurl,
        countryProductId,
      )
        .then(res => {
          console.warn(res);
          return res;
        })
        .catch(err => {
          console.log(err, 'error');
          return err;
        });
    }
  };
  const enquiry2ndHandler = (
    mode,
    quotationPdf,
    removeSignatureResponse = null,
  ) => {
    let refererurl = states['refererurl'];
    let nextJsonUrl = {
      method: 'PUT',
      url: `${Configs.BASE_URL}/user/enquiry`,
    };
    let nextJsonUrlBody = null;

    if (quotationPdf && Object.keys(quotationPdf).length > 0) {
      if (mode == 0 || mode == -1) {
        if (props.from == 'bore') {
          // nextJsonUrlBody = {
          //   policyNumber1: props.policyNumber1,
          //   chassisNumber: props.chassisNumber,
          //   previousInsurer1: props.previousInsurer1,
          //   enquiryId: props.enquiryId,
          //   countryProductId: 1,
          // };
        } else if (props.from == 'quotation') {
          nextJsonUrlBody = {
            [`${v2Quotes.providerId}digitalSignedQuotationUrls`]: [
              {
                fileName: quotationPdf.filename,
                url: quotationPdf.url,
                updatedBy: `By User ${enquiries[0].name}`,
              },
            ],
            enquiryId: states['enquiryId'],
          };
        } else {
          nextJsonUrlBody = {
            [`${v2Quotes?.providerId}signedMedicalApplicationUrls`]: [
              {
                url: quotationPdf.url,
                updatedBy: `By User ${enquiries[0].name}`,
              },
            ],
            enquiryId: states['enquiryId'],
          };
        }
      } else {
        if (props.from == 'bore') {
          nextJsonUrlBody = {
            policyNumber1: props.policyNumber1,
            chassisNumber: props.chassisNumber,
            previousInsurer1: props.previousInsurer1,
            enquiryId: props.enquiryId,
            countryProductId: countryProductId,
          };
        } else if (props.from == 'quotation') {
          nextJsonUrlBody = {
            [`${v2Quotes.providerId}digitalSignedQuotationUrls`]: [
              {
                fileName: quotationPdf.filename,
                url: quotationPdf.url,
                updatedBy: `By User ${enquiries[0].name}`,
              },
            ],
            enquiryId: states['enquiryId'],
            clippedDigitalSignatureUrls: [
              {
                fileName:
                  removeSignatureResponse?.fileName ||
                  removeSignatureBackgroundResponse.fileName,
                url:
                  removeSignatureResponse?.url ||
                  removeSignatureBackgroundResponse.url,
                signedUrl:
                  removeSignatureResponse?.signedUrl ||
                  removeSignatureBackgroundResponse.signedUrl,
              },
            ],
          };
        } else {
          nextJsonUrlBody = {
            [`${v2Quotes?.providerId}signedMedicalApplicationUrls`]: [
              {
                url: quotationPdf.url,
                updatedBy: `By User ${enquiries[0].name}`,
              },
            ],
            enquiryId: states['enquiryId'],
            clippedDigitalSignatureUrls: [
              {
                fileName:
                  removeSignatureResponse?.fileName ||
                  removeSignatureBackgroundResponse.fileName,
                url:
                  removeSignatureResponse?.url ||
                  removeSignatureBackgroundResponse.url,
                signedUrl:
                  removeSignatureResponse?.signedUrl ||
                  removeSignatureBackgroundResponse.signedUrl,
              },
            ],
          };
        }
      }
    }
    if (nextJsonUrlBody) {
      checkoutEnquiry(
        nextJsonUrl.method,
        nextJsonUrl.url,
        nextJsonUrlBody,
        refererurl,
        countryProductId,
      )
        .then(res => {
          let method = 'POST';
          let params = {
            enquiryIds: [props.enquiryId],
          };
          if (props.from == 'bore') {
            dispatch(
              fetchEnquiries({
                method,
                url: Enquiries_Url,
                refUrl: refererurl,
                params,
                countryProductId,
              }),
            );
            navigation.navigate(RouteKeys.QUOTES_V2, {});
          } else {
            navigation.navigate(RouteKeys.CHECKOUT, {
              newUpdatedKeyEnquiries: nextJsonUrlBody,
            });
          }
          return res;
        })
        .catch(err => {
          console.log(err, 'error');
          return err;
        });
    }
  };

  const removeSignatureBackgroundHandler = () => {
    let body = null;
    let enquiryId = states['enquiryId'];
    let refererUrl = states['refererurl'];
    if (uploadDocumentsResponse?.docId && enquiryId && refererUrl) {
      body = {
        imageUrl: uploadDocumentsResponse?.docId,
        enquiryId: enquiryId,
      };
    }

    body &&
      removeSignatureBackground(body, refererUrl)
        .then(res => {
          setRemoveSignatureBackgroundResponse({...res});
          generate2ndSignatureHandler(res);
          return res;
        })
        .catch(err => {
          return err;
        });
  };
  const generateSignatureHandler = () => {
    let body = null;
    let enquiryId = states['enquiryId'];
    let refererUrl = states['refererurl'];
    // let v2Quotes = states['v2Quotes'];
    if (
      enquiryId &&
      refererUrl &&
      (enquiries?.[0]?.digitalSignatureUrls?.[0]?.url ||
        uploadDocumentsResponse.docId) &&
      props.from !== 'quotation'
    ) {
      body = {
        deviceName: 'mobile',
        os: Platform.OS,
        signatureImageUrl:
          props.mode == -1
            ? enquiries?.[0]?.digitalSignatureUrls?.[0]?.url
            : uploadDocumentsResponse.docId,
      };
    } else if (
      enquiryId &&
      refererUrl &&
      (enquiries?.[0]?.digitalSignatureUrls?.[0]?.url ||
        uploadDocumentsResponse.docId) &&
      props.from === 'quotation'
    ) {
      body = {
        enquiryId: enquiryId,
        planId: `${v2Quotes.planId}`,
        digitalSignatureUrl:
          props.mode == -1
            ? enquiries?.[0]?.digitalSignatureUrls?.[0]?.url
            : uploadDocumentsResponse.docId,
      };
    }
    console.log(props.mode, props.from, body, ' props.from');

    if (body && props.from == 'quotation') {
      setIsLoading(true);
      generateQuotation(enquiryId, body, refererUrl)
        .then(res => {
          setIsLoading(false);
          let enquiryBody = null;
          if (res) {
            if (props.mode == 0 || props.mode == -1) {
              enquiry2ndHandler(props.mode, res.quotationPdf);
            }
          }
          return res;
        })
        .catch(err => {
          console.log(err, 'error');
          return err;
        });
    } else {
      setIsLoading(true);
      generateMafSignature(enquiryId, body, refererUrl)
        .then(res => {
          setIsLoading(false);
          let enquiryBody = null;
          if (res) {
            if (props.mode == 0 || props.mode == -1) {
              enquiry2ndHandler(props.mode, res);
            }
          }
          return res;
        })
        .catch(err => {
          console.log(err);
          return err;
        });
    }
  };
  const generate2ndSignatureHandler = removeSignatureResponse => {
    let body = null;
    let enquiryId = states['enquiryId'];
    let refererUrl = states['refererurl'];
    // let v2Quotes = states['v2Quotes'];
    if (
      enquiryId &&
      refererUrl &&
      uploadDocumentsResponse.docId &&
      props.from !== 'quotation'
    ) {
      body = {
        deviceName: 'mobile',
        os: Platform.OS,
        signatureImageUrl: uploadDocumentsResponse.docId,
      };
    } else if (
      enquiryId &&
      refererUrl &&
      uploadDocumentsResponse.docId &&
      props.from === 'quotation'
    ) {
      body = {
        enquiryId: enquiryId,
        planId: `${v2Quotes.planId}`,
        digitalSignatureUrl: uploadDocumentsResponse.docId,
      };
    }
    console.log(props.mode, props.from, body, ' props.from');

    if (body && props.from == 'quotation') {
      generateQuotation(enquiryId, body, refererUrl)
        .then(res => {
          let enquiryBody = null;
          if (res) {
            if (props.mode != 0 && props.mode != -1) {
              enquiry2ndHandler(
                props.mode,
                res.quotationPdf,
                removeSignatureResponse,
              );
            }
          }

          return res;
        })
        .catch(err => {
          console.log(err, 'error');
          return err;
        });
    } else {
      generateMafSignature(enquiryId, body, refererUrl)
        .then(res => {
          if (res) {
            if (props.mode != 0 && props.mode != -1) {
              enquiry2ndHandler(props.mode, res, removeSignatureResponse);
            }
          }
          return res;
        })
        .catch(err => {
          console.log(err);
          return err;
        });
    }
  };
  return (
    <>
      {isLoading ? <Loader /> : null}
      <TouchableWithoutFeedback onPress={dismissKeyboard}>
        <View style={style.container2}>
          <View style={{alignItems: 'center'}}>
            <View style={style.previewContainer2}>
              {photoUri ? (
                <Image source={{uri: photoUri}} style={style.previewImage} />
              ) : signatureData ? (
                <Image
                  source={{
                    uri: `data:image/png;base64,${signatureData?.encoded}`,
                  }}
                  style={style.previewImage}
                />
              ) : (
                <Text>{Strings.NO_SIGNATURE_IMAGE}</Text>
              )}
            </View>
            <View style={{width: '90%'}}>
              <Text style={style.text}>{Strings.ENTER_VERIFICATION_CODE}</Text>
              <Text style={style.text}>
                {(states?.enquiries || enquiries)?.enquiries?.[0]?.mobileNumber}
              </Text>
            </View>

            <View style={{marginBottom: '5%', width: '90%'}}>
              <OtpBox
                isError={isOtpError}
                ErrorMsg={'InValid Otp'}
                isSuccess={isOtpSuccess}
                noOfCell={4}
                getValue={value => {
                  getOtpValueHandler(value);
                }}
              />
            </View>
            <View style={{marginBottom: '2.5%', width: '90%'}}>
              <Text style={style.text2}>
                {Strings.DIDNT_GET}{' '}
                <TouchableOpacity
                  onPress={() => {
                    resendOtpHandler('RESEND CODE');
                  }}>
                  <Text style={style.resendCodeText}>
                    {Strings.RESEND_CODE}
                  </Text>
                </TouchableOpacity>
              </Text>

              {isCodeResendOtp && (
                <Text style={style.successFullyResendText}>
                  {Strings.CODE_RESENT}
                </Text>
              )}

              <Text style={style.text3}>{Strings.I}</Text>
            </View>
          </View>
          <View style={style.bottomContainer}>
            <View style={style.buttonContent}>
              <ButtonsCheckout title="Cancel" onPress={handleCancelSignature} />
            </View>
            <View style={style.buttonContent}>
              <ButtonsCheckout
                disabled={!otp}
                title="Verify"
                onPress={verifyUserOtpHandler}
              />
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </>
  );
};

export default SignatureVerificationScreen;
