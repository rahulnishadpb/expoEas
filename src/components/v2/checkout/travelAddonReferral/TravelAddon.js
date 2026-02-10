import {View, Text} from 'react-native';
import React, {useMemo} from 'react';
import {useSelector} from 'react-redux';
import createStyles from './style';
import Strings from '../../../../utilities/Strings';
import AddonList from './AddonList';

const TravelAddon = ({
  v2Quotes,
  enquiries,
  addCrossSellTravelHandler,
  isCrossSellErrorMsg,
  removeAddOnsHandler,
  enquiryId,
  referralPlans,
  isCrossSellLoader,
  flightNumberChangeHandler,
  flightNumber,
  typeValuesObject,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);

  let planData = [];
  if (v2Quotes) {
    planData = v2Quotes.referralAddons;
  } else {
    console.warn('v2Quotes is undefined:', v2Quotes);
  }

  return (
    <View style={style.addonContainer}>
      <View style={style.textSection}>
        <Text style={style.recommendedText}>
          {Strings.RECOMMENDED_ADD_ONS}{' '}
        </Text>
        <Text style={style.getText}>{Strings.YOU_SHOULD_GET}</Text>
      </View>
      {Object?.entries(v2Quotes?.referralAddons || {})
        .filter(([key, value]) => Object.values(value).length > 0)
        .map(([key, value]) => {
          return (
            <AddonList
              enquiryId={enquiryId}
              addCrossSellTravelHandler={addCrossSellTravelHandler}
              removeAddOnsHandler={removeAddOnsHandler}
              key={key}
              referralPlans={referralPlans}
              isCrossSellLoader={isCrossSellLoader}
              value={value}
              flightNumberChangeHandler={flightNumberChangeHandler}
              flightNumber={flightNumber}
              typeValuesObject={typeValuesObject}
            />
          );
        })}
      {isCrossSellErrorMsg && (
        <View style={{justifyContent: 'center', alignItems: 'center'}}>
          <View style={style.bannerContainer}>
            <Text style={style.bannerText}>{isCrossSellErrorMsg}</Text>
          </View>
        </View>
      )}
    </View>
  );
};
export default TravelAddon;
