/***
 * Dispatch response based on types
 */
export default function dispatchResponseToReducers(
  serviceMethod,
  actionType_Success = '',
  actionType_Failure = '',
  actionType_InProgress = '',
  extraData,
  successCallback,
  failureCallback,
) {
  return dispatch => {
    dispatch({
      type: actionType_InProgress,
    });

    serviceMethod()
      .then(response => {
        if (successCallback) {
          successCallback(response);
        }
        dispatch({
          type: actionType_Success,
          payload: response,
          key: extraData,
        });
      })
      .catch(error => {
        if (failureCallback) {
          failureCallback(error);
        }
        dispatch({
          type: actionType_Failure,
          error: error,
        });
      });
  };
}
