import {View, Text} from 'react-native';
import React, { useMemo } from 'react';
import createStyles from './style';
import getColors from '../../../../utilities/Color';
const ProposalForm = ({proposerFormData}) => {
  const Colors = getColors();
  const style = useMemo(() => createStyles(), []);
  return (
    <View style={style.container}>
      <View style={{marginBottom: '2.5%'}}>
        <Text
          style={{
            color: Colors.V2_Text,
            fontSize: 16,
            fontWeight: '500',
          }}>
          {proposerFormData?.userDetail}
        </Text>
      </View>
      <View>
        {proposerFormData?.membersData?.map((memberData, i) => {
          return (
            <View style={{marginBottom: '2.5%', flexDirection: 'row'}} key={i}>
              <View>
                <Text style={style.text2}>{i + 1}.</Text>
              </View>
              <View
                style={{marginLeft: '2.5%', flexWrap: 'wrap', width: '90%'}}>
                <View style={style.textContainer}>
                  <Text style={[style.text1]}>{memberData.key}</Text>
                </View>
                <View style={style.textContainer}>
                  <Text style={style.text2}>{memberData.value}</Text>
                </View>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
};

export default ProposalForm;
