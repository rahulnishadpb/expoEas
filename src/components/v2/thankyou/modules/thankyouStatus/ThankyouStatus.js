import React, {useMemo} from 'react';
import {View, Text} from 'react-native';
import {JourneyThankyouInsuranceTitle} from '../../../../../utilities/Constants';
import {useSelector} from 'react-redux';
import createStyles from './ThankyouStatusStyle';
import Strings from '../../../../../utilities/Strings';
const ThankyouStatus = () => {
  const {enquiries, parentEnquiries} = useSelector(state => state.thankyou);
  const style = useMemo(() => createStyles(), []);

  if (!enquiries) return null;

  return (
    <View style={style.thankyouContainer}>
      <View style={style.flexSection}>
        <View style={style.checkmarkContainer}>
          <Text style={style.checkmark}>✓</Text>
        </View>
        <View style={style.textSection}>
          <Text style={style.sectiontext}>
            {Strings.THANK_YOU} {enquiries?.enquiries?.[0]?.name?.toUpperCase()}
            !
          </Text>
          <Text style={style.sectiontext1}>
            <Text>{Strings.YOUR_PAYMENT}</Text>{' '}
            <Text>
              {
                JourneyThankyouInsuranceTitle[
                  +parentEnquiries?.countryProductId
                ]
              }
            </Text>{' '}
            <Text>{Strings.HAS_BEEN_SUCCESSFULLY_RECEIVED}</Text>
          </Text>
        </View>
      </View>
    </View>
  );
};

export default ThankyouStatus;
