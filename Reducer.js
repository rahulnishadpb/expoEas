import {
  fetchEnquiries,
  fetchIsIndianIp,
  fetchQuotes,
  fetchQuotesPageAddons,
  fetchSortData,
  fetchVisitId,
} from './Actions';

import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  enquiries: null,
  visit: null,
  isIndianIp: null,
  quotes: null,
  isLoading: false,
  isError: false,
  isEnquiriesLoading: false,
  isEnquiriesError: false,
  isQuotesLoading: false,
  isQuotesError: false,
  isSortDataLoading: false,
  isSortDataError: false,
  filters: null,
  fetchedFilters: null,
  retry: null,
  filtersData: [],
  orientation: 'PORTRAIT',
  fetchedQuotesPageAddons: null,
};
export const counterSlice = createSlice({
  name: 'QuotesQuestion',
  initialState,
  reducers: {
    visitCallActions: (state, action) => {},
    quoteScreenQuestion: (state, action) => {
      return {...state, ...action.payload};
    },
    resetQuotesState: (state) => {
      return {...initialState};
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchIsIndianIp.pending, (state, action) => {
        state.isLoading = true;
        state.isError = false;
        return state;
      })
      .addCase(fetchIsIndianIp.fulfilled, (state, action) => {
        state.isIndianIp = action.payload;
        state.isLoading = false;
        state.isError = false;
        console.log(action, 'Data successfully occurred in fetchIsIndianIp');
        return state;
      })
      .addCase(fetchIsIndianIp.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        console.log(action, 'Error occurred in fetchIsIndianIp');
        return state;
      })
      .addCase(fetchVisitId.pending, (state, action) => {
        state.isLoading = true;
        state.isError = false;
        return state;
      })
      .addCase(fetchVisitId.fulfilled, (state, action) => {
        state.visit = action.payload;
        state.isLoading = false;
        state.isError = false;
        console.log(action, 'Data successfully occurred in fetchVisitId');
        return state;
      })
      .addCase(fetchVisitId.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        console.log(action, 'Error occurred in fetchIsIndianIp');
        return state;
      })
      .addCase(fetchEnquiries.pending, (state, action) => {
        state.isEnquiriesLoading = true;
        state.isEnquiriesError = false;
        return state;
      })
      .addCase(fetchEnquiries.fulfilled, (state, action) => {
        state.enquiries = action.payload;
        state.isEnquiriesLoading = false;
        state.isEnquiriesError = false;
        console.log(action, 'Data successfully occurred in fetchEnquiries');
        return state;
      })
      .addCase(fetchEnquiries.rejected, (state, action) => {
        state.isEnquiriesLoading = false;
        state.isEnquiriesError = true;
        console.log(action, 'Error occurred in fetchEnquiries');
        return state;
      })
      .addCase(fetchQuotes.pending, (state, action) => {
        state.isQuotesLoading = true;
        state.isQuotesError = false;
        return state;
      })
      .addCase(fetchQuotes.fulfilled, (state, action) => {
        if (state.retry === true) {
          function upsertObjects(existingArray, newArray) {
            // Create a copy of the existing array to avoid mutating the original one
            let updatedArray = existingArray;

            newArray.forEach(newObject => {
              const index = updatedArray.findIndex(
                item => item.title === newObject.title,
              );

              if (index !== -1) {
                // Replace the existing object
                updatedArray[index] = newObject;
              } else {
                // Add the new object
                updatedArray.push(newObject);
              }
            });

            return updatedArray;
          }

          state.quotes = upsertObjects([...(state.quotes || [])], action.payload);
        } else {
          state.quotes = action.payload;
          state.isQuotesLoading = false;
          state.isQuotesError = false;
        }

        console.log(action, 'Data successfully occurred in fetchQuotes');
        return state;
      })
      .addCase(fetchQuotes.rejected, (state, action) => {
        state.isQuotesLoading = false;
        state.isQuotesError = true;
        console.log(action, 'Error occurred in fetchQuotes');
        return state;
      })
      .addCase(fetchSortData.pending, (state, action) => {
        state.isSortDataLoading = true;
        state.isSortDataError = false;
        return state;
      })
      .addCase(fetchSortData.fulfilled, (state, action) => {
        state.isSortDataLoading = false;
        state.isSortDataError = false;
        state.fetchedFilters = action.payload;
        console.log(action, 'Data successfully occurred in fetchSortData');
        return state;
      })
      .addCase(fetchSortData.rejected, (state, action) => {
        state.isSortDataLoading = false;
        state.isSortDataError = true;
        state.fetchedFilters = null;
        console.log(action, 'Error occurred in fetchSortData');
        return state;
      })
      .addCase(fetchQuotesPageAddons.pending, (state, action) => {
        state.isLoading = true;
        state.isError = false;
        console.log(action, 'fetchQuotesPageAddons Data is loading...');
        return state;
      })
      .addCase(fetchQuotesPageAddons.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.fetchedQuotesPageAddons = action.payload;
        console.log(
          action,
          'Data successfully occurred in fetchQuotesPageAddons',
        );
        return state;
      })
      .addCase(fetchQuotesPageAddons.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.fetchedQuotesPageAddons = null;
        console.log(action, 'Error occurred in fetchQuotesPageAddons');
        return state;
      });
  },
});
export const {quoteScreenQuestion, resetQuotesState} = counterSlice.actions;
export default counterSlice.reducer;
