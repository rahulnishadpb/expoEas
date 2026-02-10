import {View, Text, Image} from 'react-native';
import React from 'react';
import style from './style';
import Icons from '../../../../utilities/IconsV2';

const PartnerCard = ({img = Icons.IC_GURU, ...props}) => {
  return (
    <View style={[style.partnerCard, style.boxTopShadow]}>
      <Image
        resizeMode={'contain'}
        style={style.partnerCardImg}
        source={{
          uri: img,
        }}
      />
    </View>
  );
};

export default PartnerCard;
