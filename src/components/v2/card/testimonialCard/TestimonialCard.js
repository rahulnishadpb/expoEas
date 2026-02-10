import React, {useMemo} from 'react';
import {View, Text, Image} from 'react-native';
import style from './style';
import {useSelector} from 'react-redux';
import createStyles from './style';
import Icons from '../../../../utilities/IconsV2';

const TestimonialCard = ({
  profileLogoUrl = 'https://cdn.policybazaar.ae/pbuae/images/guru-mobile-app.png',
  profileName = 'Danish Munawar',
  testimonilaText = ` Very Professional`,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  return (
    <View style={[style.testimonilaCard, style.boxTopShadow]}>
      <View
        style={{flexDirection: 'row', alignItems: 'center', marginBottom: 10}}>
        <View>
          <Image
            resizeMode={'contain'}
            style={style.profileLogo}
            source={{
              uri: profileLogoUrl,
            }}
          />
        </View>
        <View style={{width: '50%'}}>
          <Text style={style.profileName}>{profileName}</Text>
        </View>
      </View>
      <View>
        <Image
          resizeMode={'contain'}
          style={{width: 15, height: 12, marginHorizontal: 15}}
          source={{
            uri: Icons.IC_ICONQUOTS_UP,
          }}
        />
      </View>
      <View style={style.testimonilaContantContainer}>
        <Text style={style.testimonilaText}>{testimonilaText}</Text>
      </View>
      <View>
        <Image
          resizeMode={'contain'}
          style={{
            width: 15,
            height: 12,
            alignSelf: 'flex-end',
            marginHorizontal: 15,
          }}
          source={{
            uri: Icons.IC_ICONQUOTS_DOWN,
          }}
        />
      </View>
      <View></View>
    </View>
  );
};

export default TestimonialCard;
