import {createSlice} from '@reduxjs/toolkit';
const initialState = {
  currentIndex: 0,
  countryCode: 971,
  isChevronDown: true,
  travelCategory: 5,
  isError: false,
};
export const counterSlice = createSlice({
  name: 'dynamicQuestion',
  initialState,
  reducers: {
    indivisuallScreenQuetion: (state, action) => {
      if (action.payload === null) {
        return {...state, currentIndex: 0};
      } else {
        return {...state, ...action.payload};
      }
    },

    setErrorOnScreen: (state, action) => {
      state.isError = action.payload.isError;
      return state;
    },
    clearJourneyQuestion: () => {
      state = {...initialState};
      return state;
    },
  },
});
export const {
  indivisuallScreenQuetion,
  setErrorOnScreen,
  clearJourneyQuestion,
} = counterSlice.actions;
export default counterSlice.reducer;
