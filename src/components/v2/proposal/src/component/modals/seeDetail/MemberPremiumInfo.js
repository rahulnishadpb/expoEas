import React from 'react'
import { useSelector } from 'react-redux';
import { getMemberPremium } from '../../../helper/commom.helper';
import { Text, View } from 'react-native';

function MemberPremiumInfo( { member, memberEnquiry, planID } ) {
  const { countryProductID } = useSelector(state => state.enquiry);
  let _memberPremium = getMemberPremium(member, memberEnquiry, planID, countryProductID);
  
  return (
    <>
      {_memberPremium.map(( item ) => {
        return item.showData && (
          <View key={item.label}>
            <View>
              <View>
                <Text>{item.label}</Text>
              </View>
              {item?.tooltip?.value && <ShowTooltip tooltip={item?.tooltip}/>}
              <View>
                <Text>AED {item.value}</Text>
              </View>
            </View>
          </View>
        );
      })}
    </>
  );
}
export default MemberPremiumInfo

function ShowTooltip( tooltip ) {
  const { name, value } = tooltip.tooltip
  return (
    <View>
      <View>{name}</View>
      <View>{value}</View>
    </View>
  )
}
