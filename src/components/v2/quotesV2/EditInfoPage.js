import React from 'react';
import TabsHOC from './HOC/ProductWise_Json/TabsHOC';
import FormDetail from './HOC/form/FormDetail';
import {useNavigation} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import {setShowUserDetails} from '../../quotes/actions/QuoteActions';

const EditInfoPage = ({route, ...props}) => {
  const {countryProductId, enquiryId, refUrl} = route?.params;
  const navigator = useNavigation();
  const dispatch = useDispatch();

  function onGoBack() {
    // Update Redux state to hide user details
    dispatch(setShowUserDetails(false));
    // Navigate back
    navigator.goBack();
  }

  return (
    <TabsHOC
      countryProductId={countryProductId}
      enquiryId={enquiryId}
      isEditDetail={true}
      setQuestionPopupStatus={onGoBack}
      refUrl={refUrl}>
      <FormDetail />
    </TabsHOC>
  );
};
export default EditInfoPage;
