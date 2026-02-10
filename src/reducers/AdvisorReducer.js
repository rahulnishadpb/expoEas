import {createSlice} from '@reduxjs/toolkit';
import { fetchCommunicationData } from '../actions/AdvisorAction';

const initialState = {
communicationData: null,
isfetchCommunicationDataLoading:false,
isfetchCommunicationDataError:false
};
export const counterSlice = createSlice({
  name: 'communicationHistory',
  initialState,
 
  extraReducers: (builder) => {
    builder
      .addCase(fetchCommunicationData.pending, (state, action) => {
        state.isfetchCommunicationDataLoading = true;
        state.isfetchCommunicationDataError = false;
        return state;
      })
      .addCase(fetchCommunicationData.fulfilled, (state, action) => {
        state.communicationData = action.payload;
        state.isfetchCommunicationDataLoading = false;
        state.isfetchCommunicationDataError = false;
        console.log(action, 'Data successfully occurred in fetchCommunicationData');
        return state;
      })
      .addCase(fetchCommunicationData.rejected, (state, action) => {
        state.isfetchCommunicationDataLoading = false;
        state.isfetchCommunicationDataError = true;
        console.log(action, 'Error occurred in fetchCommunicationData');
        return state;
      });
  },
});
export default counterSlice.reducer;

