import { createAsyncThunk } from "@reduxjs/toolkit";
import {getCommunicationHistory } from "../components/v2/advisorSection/api/callHistoryApiCall";

export const fetchCommunicationData = createAsyncThunk(
    'fetchCommunicationData',
    async payload => {
      try {
        const response = await getCommunicationHistory();
        return response;
      } catch (error) {
        console.log(error, 'error 1');
        return error;
      }
    },
  );