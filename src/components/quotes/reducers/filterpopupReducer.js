import { GET_FILTERS, SAVE_FILTERS_SORTS } from "../actions/actionConstants";

const initialState = {
    filtersData : [],
    filters: [],
    sorts: []
};

const filterpopupReducer = (state = initialState, action) => {

  switch (action.type) {
    case GET_FILTERS:
      return {
        ...state,
        filtersData : action.payload
      };
    case SAVE_FILTERS_SORTS:
      const payload = action.payload;
      return {...state, filters: payload.filters, sorts: payload.sorts};   
    default:
      return {
        ...state
      };
  }
};

export default filterpopupReducer;
