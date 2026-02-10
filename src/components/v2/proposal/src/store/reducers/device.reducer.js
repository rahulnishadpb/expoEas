import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isLoading: true,
  visitId: null,
  deviceUuid: null,
  headerData: {},
  journeyData: {},
  authorization: null,
}
const deviceSlice = createSlice({
  name: 'device',
  initialState,
  reducers: {

    loadingDeviceAPI( state ) {
      state.isLoading = true;
      // No changes in state required
    },
    successDeviceAPI( state, action ) {
      const { deviceUuid, authorization } = action.payload;
      state.deviceUuid = deviceUuid;
      state.isLoading = false;
      state.authorization = authorization
    },
    failureDeviceAPI( state ) {
      state.isLoading = false;
    },
    loadingVisitAPI( state ) {
      state.isLoading = true;
      // No changes in state required
    },
    successVisitAPI( state, action ) {
      state.visitId = action.payload;
      state.isLoading = false;
    },
    failureVisitAPI( state ) {
      state.visitId = null;
      state.deviceUuid = null;
      state.isLoading = false;
    },
    setHeaderLogoData( state, action ) {
      state.headerData = action.payload;
    },
    setJourneyData(state, action) {
      state.journeyData = action.payload;
    },
  },
});

export const {
  loadingDeviceAPI,
  successDeviceAPI,
  failureDeviceAPI,
  loadingVisitAPI,
  successVisitAPI,
  failureVisitAPI,
  setHeaderLogoData,
  setJourneyData
} = deviceSlice.actions;

export const DeviceActions = deviceSlice.actions;

export default deviceSlice.reducer;
