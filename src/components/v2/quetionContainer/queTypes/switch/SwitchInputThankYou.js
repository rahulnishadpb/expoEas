import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  Image,
  Switch,
  TouchableOpacity,
  Platform,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {indivisuallScreenQuetion} from '../../Reducer';
import {useMemo} from 'react';
import createStyles from './style';
import getColors from '../../../../../utilities/Color';

import Strings from '../../../../../utilities/Strings';

const SwitchInputThankYou = ({
  title = 'whatsapp',
  value = 1,
  getValue = value => value,
  WhatappNumberEditHandler,
}) => {
  const [state, setState] = useState({[title]: value ? 1 : 0});
  const states = useSelector(state => state.quetion);
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  const dispatch = useDispatch();
  const toggleSwitch = value => {
    getValue({[title]: value ? 1 : 0});
    setState({[title]: value});
    dispatch(indivisuallScreenQuetion({...states, [title]: value ? 1 : 0}));
  };
  useEffect(() => {
    states['mobileNumber'] &&
      `${states['mobileNumber']}`.length == 9 &&
      dispatch(indivisuallScreenQuetion({...states, [title]: value ? 1 : 0}));
  }, [`${states['mobileNumber']}`.length]);
  return (
    !!(states['mobileNumber'] && `${states['mobileNumber']}`.length == 9) && (
      <View style={[style.container,{justifyContent:'space-between'}]}>
        <View style={style.section}>
          <View>
            <Image
              style={{height:20,width:20}}
              source={require('../../../../../assets/v2/whatsapp.png')}
            />
          </View>
          <View>
            <Text style={[style.text3,{fontSize:12}]}>{Strings.GET_UPDATES_ON_WHATSAPP}</Text>
          </View>
        </View>
        
        <View>
          <Text style={[style.textNumber,{fontSize:12}]}>
            +{states['countryCode']}{' '}
            {states['altMobileNumber']?.split('-')[1] || states['mobileNumber']}
          </Text>
        </View>
        <TouchableOpacity onPress={() => WhatappNumberEditHandler()}>
          <Text style={[style.textEditButton,{fontSize:12,marginLeft:0}]}>{Strings.EDIT}</Text>
        </TouchableOpacity>
      </View>
    )
  );
};

export default SwitchInputThankYou;
