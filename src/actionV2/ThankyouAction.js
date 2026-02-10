import {createAsyncThunk} from '@reduxjs/toolkit';
import {thankyouEnquiries} from '../components/v2/thankyou/api/thankYouApiCall';

export const fetchThankYouData = createAsyncThunk(
  'thankyou/fetchThankYouData',
  async ({enquiryId, refUrl, countryProductId}, {rejectWithValue}) => {
    try {
      const response = await thankyouEnquiries(
        {enquiryIds: [enquiryId]},
        refUrl,
        countryProductId,
      );
      return response;
    } catch (error) {
      console.error('Error in fetchThankYouData:', error);
      return rejectWithValue(error?.message || 'Unknown error occurred');
    }
  },
);
