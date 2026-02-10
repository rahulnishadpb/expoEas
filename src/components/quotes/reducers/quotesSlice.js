import {createSlice} from '@reduxjs/toolkit';

const enquirySlice = createSlice({
  name: 'quotes',
  initialState: {
    enquiries: [],
    parentEnquiries: null,
    quotesResponse: null,
    quotesCount: 0,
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
  },
  reducers: {
    enquiry: (state, action) => {
      state.enquiries = action.payload;
    },
    parentEnquiries: (state, action) => {
      state.parentEnquiries = action.payload;
    },
    updateQuotes: (state, action) => {
      state.quotesResponse = action.payload;
    },
    updateQuotesCount : (state, action) => {
      state.quotesCount = action.payload;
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
    clearQuotesPage: state => {
      // Reset state to initial state
      return initialState;
    },
  },
});

export const {
  enquiry,
  parentEnquiries,
  updateQuotes,
  updateQuotesCount,
  paymentGateway,
  payButtonLabel,
  fallback,
  isPaymentLoading,
  isPageLoading,
  pageDetails,
  referralDetails,
  clearQuotesPage,
} = enquirySlice.actions;

export default enquirySlice.reducer;
