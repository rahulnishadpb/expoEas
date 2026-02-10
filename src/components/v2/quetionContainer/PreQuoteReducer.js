import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  jsonData: {
    metaData: {
      countryProductId: 1, // Default to Car Insurance (CAR_INSURANCE = 1)
      pageTypeId: null,
      productSubTypeId: null
    },
    userForm: null
  },
  isMobile: true,
  url: '',
  queryParams: {},
  isLoading: true, // Start with loading true
  error: null
};

export const preQuoteSlice = createSlice({
  name: 'prequote',
  initialState,
  reducers: {
    setFormJson: (state, action) => {
      state.jsonData.userForm = action.payload.userForm;
      state.jsonData.metaData = {
        countryProductId: action.payload.countryProductId || 1, // Default to Car Insurance (CAR_INSURANCE = 1)
        pageTypeId: action.payload.pageTypeId || null,
        productSubTypeId: action.payload.productSubTypeId || null
      };
      state.isLoading = false;
    },
    setQueryParams: (state, action) => {
      state.queryParams = action.payload;
    },
    setUrl: (state, action) => {
      state.url = action.payload;
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    clearPreQuoteData: () => {
      return initialState;
    }
  }
});

export const {
  setFormJson,
  setQueryParams,
  setUrl,
  setLoading,
  setError,
  clearPreQuoteData
} = preQuoteSlice.actions;

export default preQuoteSlice.reducer;


