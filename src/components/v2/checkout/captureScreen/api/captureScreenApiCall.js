import {getRequestHeaders} from '../../../../../api/MobileDeviceService';
import Service from '../../../../../api/Services';
import {
  Generate_Maf_Signature_Url,
  Generate_Signature_Url,
  Generate_Signed_Maf_Signature_Url,
  Remove_Signature_Url,
  Upload_Document_Url,
  User_Otp_Url,
  Verify_User_Otp_Url,
} from '../../../../../utilities/Url';

export const verifyUserOtp = async (params, refUrl) => {
  const url = Verify_User_Otp_Url;
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
};
export const resendUserOtp = async (params, refUrl) => {
  const url = User_Otp_Url;
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
};
export const uploadDocuments = async (formData, refUrl,enquiryId) => {
  const url = Upload_Document_Url;
  let headers = {...(getRequestHeaders())};
  console.log(formData, 'formData');
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(url, formData, {
    isHandlerEnabled: true,
    headers: {...headers,enquiryId,
    'Content-Type' :'multipart/form-data'},
  });
};
export const removeSignatureBackground = async (params, refUrl) => {
  const url = Remove_Signature_Url;
  let headers = {...(getRequestHeaders())};
  console.log(params, 'formData');
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
};
export const generateMafSignature = async (enquiryId, params, refUrl) => {
  const url = Generate_Signed_Maf_Signature_Url + '/' + enquiryId;
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers: {...headers,enquiryId},
  });
};
export const generateQuotation = async (enquiryId, params, refUrl) => {
  const url = Generate_Signature_Url;
  let headers = {...(getRequestHeaders())};
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(url, params, {
    isHandlerEnabled: true,
    headers: {...headers},
  });
};
