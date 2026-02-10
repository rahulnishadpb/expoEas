import { PAGE_TYPE_IDS } from "../../utils/constants";
import { USER_FORM_ACTIONS } from "./userFormActionTypes";

export const userFormActions = (dispatch, state) => {
   const {
      APPEND_FORM,
      SET_VALUE,
      UNSET_VALUE,
      SET_ERROR,
      SET_SCREEN,
      SET_FORM,
      SET_OPTIONS,
      INCREMENT_SCREEN,
      DECREMENT_SCREEN,
      SET_LOADING,
      // SET_IS_CONSTRAINT_FULFILL,
      RETRIEVE_CACHE_DATA,
      // SET_VISIBLE,
      SET_FORM_ERROR,
      SYNC_STATE,
      SET_MODAL,
      SET_OTP_POPUP,
      SET_LEAD_SOURCE,
      SET_LEAD_CREATED_AT,
      SET_HOME_VISIT_THANK_YOU_SCREEN
   } = USER_FORM_ACTIONS;

   function handleSideEffect({ type, payload }) {
      const { activeScreenIdx, activeFormIdx, onshowSeoContent, toggleUserPopup, form, pageTypeId } = state;
      const isFirstScreen = activeScreenIdx === 0 && activeFormIdx === 0;
      switch (type) {
         case INCREMENT_SCREEN:
         case APPEND_FORM: {
            if (isFirstScreen && pageTypeId !== PAGE_TYPE_IDS.HOME_VISIT) {
               toggleUserPopup();
               onshowSeoContent(false);
            }
            break;
         }
         case DECREMENT_SCREEN: {
            // if (activeFormIdx === 1 && activeScreenIdx === 0) {
            //    if (form[activeFormIdx - 1].screen.length === 1) {
            //       /**
            //        * todo : change isConstraintfulfill render logic
            //        * temp interaction fix
            //        */
            //       // scheduleTask(() => {
            //       //    onshowSeoContent(true);
            //       // }, "user-visible");
            //    }
            // } else if (activeScreenIdx - 1 <= 0 && activeFormIdx === 0) {
            //    // scheduleTask(() => {
            //    //    onshowSeoContent(true);
            //    // }, "user-visible");
            // }
            break;
         }
         default:
            break;
      }
   }

   return {
      userForm: {
         appendForm: (value) => {
            handleSideEffect({
               type: APPEND_FORM,
               payload: {
                  value,
               },
            });
            dispatch({
               type: APPEND_FORM,
               payload: {
                  value,
               },
            });
         },
         setValue: (value, fieldId, idx, whetherToCache = true , deepSearch = false) => {
            dispatch({
               type: SET_VALUE,
               payload: {
                  value,
                  fieldId,
                  idx,
                  whetherToCache,
                  deepSearch
               },
            });
         },
         unsetValue: (fieldId) => {
            dispatch({
               type: UNSET_VALUE,
               payload: {
                  fieldId,
               },
            });
         },
         setError: (error, fieldId, idx) => {
            dispatch({
               type: SET_ERROR,
               payload: {
                  error,
                  fieldId,
                  idx,
               },
            });
         },
         setScreen: (value) => {
            dispatch({
               type: SET_SCREEN,
               payload: {
                  value,
               },
            });
         },
         setForm: (value) => {
            dispatch({
               type: SET_FORM,
               payload: {
                  value,
               },
            });
         },
         incrementScreen: () => {
            handleSideEffect({ type: INCREMENT_SCREEN, payload: {} });
            dispatch({
               type: INCREMENT_SCREEN,
               payload: {},
            });
         },
         decrementScreen: () => {
            // handleSideEffect({ type: DECREMENT_SCREEN, payload: {} });
            dispatch({
               type: DECREMENT_SCREEN,
               payload: {},
            });
         },
         setOptions: (value, fieldId, idx) => {
            dispatch({
               type: SET_OPTIONS,
               payload: {
                  value,
                  fieldId,
                  idx,
               },
            });
         },
         setLoading: (value) => {
            dispatch({
               type: SET_LOADING,
               payload: {
                  value,
               },
            });
         },
         // setIsConstraintFulfull: (value, fieldId, idx) => { // disable
         //    dispatch({
         //       type: SET_IS_CONSTRAINT_FULFILL,
         //       payload: {
         //          value,
         //          fieldId,
         //          idx,
         //       },
         //    });
         // },
         retrieveCacheData: () => {
            dispatch({
               type: RETRIEVE_CACHE_DATA,
               payload: {},
            });
         },
         // setVisible: (value, fieldId) => { // disable
         //    dispatch({
         //       type: SET_VISIBLE,
         //       payload: {
         //          value,
         //          fieldId,
         //       },
         //    });
         // },
         setFormError: (value) => {
            dispatch({
               type: SET_FORM_ERROR,
               payload: {
                  value,
               },
            });
         },
         // syncState: (value) => { // disable
         //    dispatch({
         //       type: SYNC_STATE,
         //       payload: {
         //          state: value,
         //       },
         //    });
         // },
         setModal: (value) => {
            dispatch({
               type: SET_MODAL,
               payload: {
                  value,
               },
            });
         },
         setOtpPopup: (value) => {
            dispatch({
               type: SET_OTP_POPUP,
               payload: {
                  value,
               },
            });
         },
         setLeadSource:(source)=>{
            dispatch({
               type: SET_LEAD_SOURCE,
               payload: {
                  value : source,
               },
            });
         },
         setLeadCreatedAt : (value) => {
            dispatch({
               type: SET_LEAD_CREATED_AT,
               payload: {
                  value
               },
            });
         },
         setHomeVisitThankYouScreen : (value) => {
            dispatch({
               type: SET_HOME_VISIT_THANK_YOU_SCREEN,
               payload: {
                  value,
               },
            });
         },
      },
   };
};
