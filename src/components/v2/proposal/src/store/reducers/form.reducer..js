import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isLoading: false,
  data: null,
  screenFormData: null,
  isErrorInForm: false,
  ocrLog: []
};
const leadFormSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {

    addScreenFormDataToStore( state, action ) {
      state.isLoading = false;
      state.isErrorInForm = false;
      state.screenFormData = action.payload;
    },
    failureGetScreen( state ) {
      state.isLoading = false;
      state.isErrorInForm = true;
    },
    loadingGetScreen( state ) {
      state.isLoading = true;
    },

    setOcrLog( state, action ) {
      state.ocrLog.push(action.payload)
    },
    clearOcrLog (state) {
      state.ocrLog = [];
    }
  },
});

export const {
  addScreenFormDataToStore,
  failureGetScreen,
  loadingGetScreen,
  setOcrLog,
  clearOcrLog
} = leadFormSlice.actions;

export default leadFormSlice.reducer;
