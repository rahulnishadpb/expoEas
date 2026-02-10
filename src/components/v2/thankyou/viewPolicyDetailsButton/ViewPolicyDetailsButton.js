import React, {useMemo} from 'react';
import {View, Text, Image, TouchableOpacity, Linking} from 'react-native';
import {SvgUri} from 'react-native-svg';
import {getPolicyDetails} from '../api/thankYouApiCall';
import {useDispatch, useSelector} from 'react-redux';
import createStyles from './style';
import getColors from '../../../../utilities/Color';
import Strings from '../../../../utilities/Strings';
import {isPageLoading} from '../../../../reducersV2/thankyouSlice';

const ViewPolicyDetailsButton = () => {
  const dispatch = useDispatch();
  
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  const {parentEnquiries, pageDetails} = useSelector(state => state.thankyou);
  const policyUrl = parentEnquiries?.bookings?.items?.[0]?.policyUrl || '';

  const setIsLoader = status => {
    dispatch(isPageLoading(status));
  };
  const handlePolicyDetailsUrl = () => {
    setIsLoader(true);
    let body = null;

    if (pageDetails?.pbMatrixId && policyUrl) {
      body = {
        url: policyUrl,
        pbMatrixLeadId: pageDetails?.pbMatrixId,
      };
      body &&
        getPolicyDetails(body)
          .then(res => {
            Linking.openURL(res.ttlDocUrl);
            setIsLoader(false);
          })
          .catch(err => {
            setIsLoader(false);
            console.log(err, 'err');
          });
    }
  };

  if (!policyUrl) {
    return null;
  }
  return (
    <View>
      <TouchableOpacity
        style={style.viewPolicyContainer}
        onPress={() => handlePolicyDetailsUrl()}>
        <SvgUri
          height={40}
          width={40}
          uri="https://cdn.policybazaar.ae/pbuae/images/thankyou-insurance-file-mobile-app.svg"
        />
        <View style={style.viewPolicySection}>
          <Text style={style.viewPolicyText}>{Strings.VIEW_YOUR_POLICY}</Text>
        </View>
        <View>
          <Image
            style={[style.chevronImg, {tintColor: Colors.BLUE_D1}]}
            resizeMode="contain"
            source={{
              uri: `https://cdn.policybazaar.ae/pbuae/images/down-chevron-mobile-app.png`,
            }}
          />
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default ViewPolicyDetailsButton;
