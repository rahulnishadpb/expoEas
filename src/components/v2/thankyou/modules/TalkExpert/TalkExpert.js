import React, { useMemo } from 'react';
import {View, Image, TouchableOpacity, Text} from 'react-native';
import {SvgUri} from 'react-native-svg';
import Icons from '../../../../../utilities/IconsV2';
import Strings from '../../../../../utilities/Strings';
import createStyles from './TalkExperStyle';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import RouteKeys from '../../../../../utilities/keys/RouteKeys';

const TalkExpert = props => {
    const style = useMemo(() => createStyles(), []); 
    const navigator = useNavigation();

    const navigateToTalkToExpert = () => {
        navigator.navigate(RouteKeys.TALK_TO_EXPERT);
    };
  return (
    <View style={style.cardContainer}>
      <View style={style.flexSection}>
        <View style={style.talkToExpertSection}>
          <SvgUri height={40} width={40} uri={Icons.IC_CUSTOMER_SERVICE} />
        </View>
        <View style={{width: '75%'}}>
          <Text style={style.talkToExpertText}>
            {Strings.INCASE_THERE_IS_A_DELAY}
          </Text>
          <TouchableOpacity
            style={style.talkToExpertClick}
            onPress={navigateToTalkToExpert}>
            <Text style={style.talkToExpertText1}>
              {Strings.TALK_TO_EXPERT}
            </Text>
            <Image
              style={[style.chevronImg]}
              resizeMode="contain"
              source={{uri: Icons.IC_RIGHT_CHEVRON}}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

};
export default TalkExpert;
