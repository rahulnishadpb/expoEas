import {createSlice} from '@reduxjs/toolkit';
const initialState = {
  isFullScreenModal: false,
  isHalfScreenModal: false,
  filteredRecentSearch: null,
  recentData: [],
  type: null, // ['Trending now' , 'Popular read' , 'Your Recent Searches']
};
export const counterSlice = createSlice({
  name: 'home',
  initialState,
  reducers: {
    fullScreenModalReducer: (state, action) => {
      state.isFullScreenModal = action.payload;
    },
    halfScreenModalReducer: (state, action) => {
      state.isHalfScreenModal = action.payload;
    },
    filteredRecentSearchReducer: (state, action) => {
      state.filteredRecentSearch = action.payload;
    },
    recentSearchReducer: (state, action) => {
      state.recentData = action.payload;
    },
    cardTypeReducer: (state, action) => {
      state.type = action.payload;
    },
  },
});
export const {
  fullScreenModalReducer,
  halfScreenModalReducer,
  filteredRecentSearchReducer,
  recentSearchReducer,
  cardTypeReducer,
} = counterSlice.actions;
export default counterSlice.reducer;
