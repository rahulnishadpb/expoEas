import {createSlice} from '@reduxjs/toolkit';
const initialState = {
  phoneNumber: 0,
  isConnected: true,
  currentIndex: 0,
  isEdited: false,
  isDarkMode: null,
};
export const counterSlice = createSlice({
  name: 'accounts',
  initialState,
  reducers: {
    myAccountQuestion: (state, action) => {
     Object.assign(state, action.payload);
    },
    clearMyAccountQuestion: () => {
     return initialState;
    },
  },
});
export const {myAccountQuestion, clearMyAccountQuestion} =
  counterSlice.actions;
export default counterSlice.reducer;
