import {View, Text, Image} from 'react-native';
import React, {useMemo} from 'react';
import style from './style';
import {useSelector} from 'react-redux';
import createStyles from './style';
import Icons from '../../../../utilities/IconsV2';
import Strings from '../../../../utilities/Strings';

const AboutUsCard = ({
  text1 = Strings.UNBIASED_ADVICE,
  text2 = Strings.RELAX_WHILE_THE,
  img = Icons.IC_CUSTOMER,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);

  return (
    <View style={[style.aboutUsCard, style.boxTopShadow]}>
      <View>
        <Image
          style={style.aboutUsCardImg}
          source={{
            uri: img,
          }}
        />
      </View>
      <View>
        <Text style={style.aboutUsCardText1}>{text1}</Text>
      </View>
      <View style={{width: '70%'}}>
        <Text style={style.aboutUsCardText2}>{text2}</Text>
      </View>
    </View>
  );
};

export default AboutUsCard;
