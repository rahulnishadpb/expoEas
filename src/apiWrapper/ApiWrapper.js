import React, {useState, useEffect} from 'react';
import {View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {
  fetchIsIndianIp,
  fetchEnquiries,
  fetchVisitId,
  fetchQuotes,
} from '../../Actions';
import {useIsFocused} from '@react-navigation/native';
const APIWrapper = ({
  method = 'post',
  refUrl = 'policybazaar.com',
  params = {dee: 1},
  quoteParams = {},
  fetchEnquiriesUrl = '',
  countryProductId = 17,
  isForcedClosedModalVisible = false,
  ...props
}) => {
  const dispatch = useDispatch();
  const [dataToChildren, setDataToChildren] = useState({});
  const globalState = useSelector(state => state.APIWrapperReducer);
  const isFocused = useIsFocused();
  useEffect(() => {
    if (isFocused) {
      // dispatch(fetchVisitId());
      // dispatch(fetchIsIndianIp());
      dispatch(
        fetchEnquiries({
          method,
          url: fetchEnquiriesUrl,
          refUrl,
          params,
          countryProductId,
        }),
      );
    }
  }, [isFocused]);
  useEffect(() => {
    if (isForcedClosedModalVisible && isFocused) {
      dispatch(fetchQuotes({quoteParams, countryProductId, refUrl,sessionId}));
    }
  }, [isForcedClosedModalVisible, isFocused]);

  useEffect(() => {
    console.log(globalState, 'globalState res');
    const {
      enquiries = null,
      visit = null,
      isIndianIp = null,
      quotes = null,
    } = globalState;
    setDataToChildren({enquiries, visit, isIndianIp, quotes});
  }, [globalState]);

  return <View style={{flex: 1}}>{props.children(dataToChildren)}</View>;
};

export default APIWrapper;
