import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  enquiries: [],
  parentEnquiries: null,
  planData: null,
  paymentGateway: null,
  payButtonLabel: null,
  fallback: null,
  isPageLoading: false,
  isPaymentLoading: false,
  referralDetails: null,
  pageDetails: {
    enquiryId: null,
    refUrl: null,
    countryProductId: null,
  }, //countryProductId, enquiryId, refUrl, pbMatrixId
};

const thankyouSlice = createSlice({
  name: 'thankyou',
  initialState,
  reducers: {
    enquiry: (state, action) => {
      state.enquiries = action.payload;
    },
    parentEnquiries: (state, action) => {
      state.parentEnquiries = action.payload;
    },
    planData: (state, action) => {
      state.planData = action.payload;
    },
    paymentGateway: (state, action) => {
      state.paymentGateway = action.payload;
    },
    payButtonLabel: (state, action) => {
      state.payButtonLabel = action.payload;
    },
    fallback: (state, action) => {
      state.fallback = action.payload;
    },
    isPageLoading: (state, action) => {
      state.isPageLoading = action.payload;
    },
    isPaymentLoading: (state, action) => {
      state.isPaymentLoading = action.payload;
    },
    pageDetails: (state, action) => {
      state.pageDetails = action.payload;
    },
    referralDetails: (state, action) => {
      state.referralDetails = action.payload;
    },
    clearThankyouPage: state => {
      // Reset state to initial state
      return initialState;
    },
  },
});

export const {
  enquiry,
  parentEnquiries,
  planData,
  paymentGateway,
  payButtonLabel,
  fallback,
  isPaymentLoading,
  isPageLoading,
  pageDetails,
  referralDetails,
  clearThankyouPage,
} = thankyouSlice.actions;

export default thankyouSlice.reducer;
