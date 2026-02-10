import {
  Get_Claims_Policies,
  Get_Raise_Query,
  Raise_A_Query_Url,
  Update_A_Query_Url,
  Upload_Document_Url,
} from '../../../../utilities/Url';

import Service from '../../../../api/Services';
import { getRequestHeaders } from '../../../../api/MobileDeviceService';

export const getAllClaims = async refUrl => {
  let url = Get_Claims_Policies;
  let headers = { ...(getRequestHeaders()) };
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(url, { handlerEnabled: true, headers });
};

export const raiseOrUpdateQuery = async (params, refUrl, isUpdated) => {
  let url = isUpdated ? Update_A_Query_Url : Raise_A_Query_Url;
  let headers = { ...(getRequestHeaders()) };
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.post(url, params, { handlerEnabled: true, headers });
};

export const getRaiseQuery = async (ticketDetailsId, refObjectId, refUrl) => {
  let url = Get_Raise_Query + '/' + refObjectId + '/' + ticketDetailsId;
  let headers = { ...(getRequestHeaders()) };
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }
  return Service.getInstance.get(url, { handlerEnabled: true, headers });
};

export const uploadDocuments = async (formData, refUrl) => {
  const url = Upload_Document_Url;
  let headers = { ...(getRequestHeaders()) };
  console.log(formData, 'formData');
  if (refUrl && headers) {
    headers.refererUrl = refUrl;
  }

  return Service.getInstance.post(url, formData, {handlerEnabled: false,  headers: {...headers, 'Content-Type': 'multipart/form-data'}});
};
