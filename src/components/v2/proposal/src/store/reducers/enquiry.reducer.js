import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isLoading: true,
  plan: [],
  enquiries: null,
  isPlanLoading: true,
  enquiryData: null,
  fallback: null,
  enquiryID: null,
  sourceID: null,
  countryProductID: null,
  indianIp: {},
  isIndianIpLoading: true,
  ocrLoading: false,
  isErrorInEnquiry: false,
  isErrorInPlan: false,
  warningFieldData: null,
};

const enquirySlice = createSlice({
  name: 'enquiry',
  initialState,
  reducers: {

    addEnquiryToStore(state, action) {
      state.enquiryData = action.payload;
      state.isLoading = false;
    },
    updateEnquiry(state, action) {
      const { enquiryId, updates } = action.payload;

      const enquiryToUpdate =
        state
          .enquiryData
          .find(enquiry => enquiry.enquiryId === enquiryId);

      Object.assign(enquiryToUpdate, updates);
    },
    addSourceIdToStore(state, action) {
      state.sourceID = action.payload
    },
    getEnquiryId(state, action) {
      state.enquiryID = action.payload;
    },
    successPlan(state, action) {
      state.plans = action.payload;
      state.isPlanLoading = false;
    },
    addCountryProductIdToStore(state, action) {
      state.countryProductID = action.payload
    },
    addFallBackPlan(state, action) {
      state.fallback = action.payload;
      state.isLoading = false;
    },
    loadingGetEnquiry(state) {
      state.isLoading = true;
    },
    failureGetEnquiry(state) {
      state.isLoading = false;
      state.isErrorInEnquiry = true
    },
    successEnquiry(state) {
      state.isLoading = false;
    },
    successIndianIp(state, action) {
      state.indianIp = action.payload;
      state.isIndianIpLoading = false
    },
    loadingIndianIp(state) {
      state.isIndianIpLoading = true;
    },
    failureIndianIp(state) {
      state.isIndianIpLoading = false;
    },
    loadingPlan(state) {
      state.isPlanLoading = true;
    },
    dispatchingOcrLoading(state, action) {
      state.isOcrLoading = action.payload;
    },
    failurePlan(state) {
      state.isPlanLoading = false;
      state.isErrorInPlan = true;
    },
    setWarningToField(state, action) {
      state.warningFieldData = action.payload;
    }
  },
});

export const {
  loadingGetEnquiry,
  failureGetEnquiry,
  successPlan,
  loadingPlan,
  addEnquiryToStore,
  addFallBackPlan,
  getEnquiryId,
  addSourceIdToStore,
  addCountryProductIdToStore,
  successIndianIp,
  loadingIndianIp,
  failureIndianIp,
  successEnquiry,
  dispatchingOcrLoading,
  failurePlan,
  updateEnquiry,
  setWarningToField,
} = enquirySlice.actions;

export const enquiryActions = enquirySlice.actions;
export default enquirySlice.reducer;

