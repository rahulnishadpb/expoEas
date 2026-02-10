import * as ActionTypes from '../actions/ActionTypes';
import ValidationUtils from '../utilities/ValidationUtils';

/**
 *  Session reducers to maintain state
 */
const INITIAL_STATE = {
  enquiryIDs: {},
  uploadEnquiries: {},
  cachedEnquiryId: null,
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case ActionTypes.SAVE_USER_DETAILS:
      const {formKey, enquiryID, countryProductID, userDetail} = action.payload;
      const enquiries = createEnquiries(
        formKey,
        state.enquiries,
        action.payload,
        userDetail,
      );
      return {
        ...state,
        enquiries: enquiries,
        enquiryIDs: {
          [`countryProductID_${countryProductID}`]: enquiryID,
        },
        cachedEnquiryId:
          userDetail && userDetail.has('enquiryId')
            ? userDetail.get('enquiryId')
            : state.cachedEnquiryId,
      };
    case ActionTypes.SAVE_UPLOAD_DETAILS:
      const payload = action.payload;
      const uploadEnquiry = createUploadEnquiries(
        payload.formKey,
        state.uploadEnquiries,
        payload,
        payload.uploadDetail,
      );

      return {
        ...state,
        uploadEnquiries: uploadEnquiry,
      };

    default:
      return state;
  }
};

function createUploadEnquiries(formKey, enquiries, enquiryData, userDetail) {
  const {enquiryID} = enquiryData;
  let userFormattedDetail = {};

  if (enquiries && enquiries.cache) {
    userFormattedDetail = enquiries.cache;
  } else if (enquiries && enquiries[enquiryID]) {
    userFormattedDetail = enquiries[enquiryID];
  }
  for (let [key, value] of userDetail) {
    if (ValidationUtils.checkValueExists(value)) {
      userFormattedDetail[key] = value;
    }
  }
  if (!enquiries) {
    enquiries = {};
  }
  if (enquiryID) {
    enquiries[enquiryID] = userFormattedDetail;
  } else {
    enquiries.cache = userFormattedDetail;
  }
  return enquiries;
}

function createEnquiries(formKey, enquiries, enquiryData, userDetail) {
  const {enquiryID, countryProductID} = enquiryData;
  let userFormattedDetail = {};

  if (enquiries && enquiries.cache) {
    userFormattedDetail = enquiries.cache;
  }
  for (let [key, value] of userDetail) {
    if (value && value.files) {
      userFormattedDetail[key] = {
        ...value,
        value: value.files,
      };
    } else {
      userFormattedDetail[key] = value;
    }
  }
  if (formKey != 1) {
    enquiries[`countryProductID_${countryProductID}`] = {
      enquiryId: parseInt(enquiryID, 10),
      countryProductId: countryProductID,
      cache: userFormattedDetail,
    };
  } else {
    if (!enquiries) {
      enquiries = {};
    }
    enquiries.cache = userFormattedDetail;
  }
  return enquiries;
}
