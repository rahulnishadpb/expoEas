import {createSlice} from '@reduxjs/toolkit';
const initialState = {

};
export const counterSlice = createSlice({
  name: 'dynamicQuestion',
  initialState,
  reducers: {
    checkoutScreen: (state, action) => {
      state = {...state, ...action.payload};
      return state;
    },
  },
});
export const {checkoutScreen} = counterSlice.actions;
export default counterSlice.reducer;
