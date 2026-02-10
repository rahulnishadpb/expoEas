import {createSlice} from '@reduxjs/toolkit';
const initialState = {
  phoneNumber: 0,
  isConnected: true,
};
export const counterSlice = createSlice({
  name: 'login',
  initialState,
  reducers: {
    addPhoneNumber: (state, action) => {
      state.phoneNumber = action.payload;
    },
    isConnectedStatus: (state, action) => {
      state.isConnected = action.payload;
    },
    clearLoginReducer: () => {
      state = {};
      return state;
    },
  },
});
export const {addPhoneNumber, isConnectedStatus, clearLoginReducer} =
  counterSlice.actions;
export default counterSlice.reducer;
