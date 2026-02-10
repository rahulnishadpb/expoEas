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

const SwitchInput = ({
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
      <View style={style.container}>
        <View style={style.section}>
          <View>
            <Image
              style={style.secImg}
              source={require('../../../../../assets/v2/whatsapp.png')}
            />
          </View>
          <View>
            <Text style={style.text3}>{Strings.GET_UPDATES_ON_WHATSAPP}</Text>
          </View>
        </View>
        <Switch
          trackColor={{false: '#767577', true: Colors.BLUE_D1}}
          thumbColor={state[title] ? Colors.WHITE : Colors.WHITE}
          ios_backgroundColor={Colors.ENABLE_BUTTON}
          style={
            Platform.OS == 'android'
              ? {transform: [{scaleX: 0.9}, {scaleY: 0.9}]}
              : {transform: [{scaleX: 0.5}, {scaleY: 0.5}]}
          }
          onValueChange={toggleSwitch}
          value={!!state[title]}
        />
        <View>
          <Text style={style.textNumber}>
            +{states['countryCode']}{' '}
            {states['altMobileNumber']?.split('-')[1] || states['mobileNumber']}
          </Text>
        </View>
        <TouchableOpacity onPress={() => WhatappNumberEditHandler()}>
          <Text style={style.textEditButton}>{Strings.EDIT}</Text>
        </TouchableOpacity>
      </View>
    )
  );
};

export default SwitchInput;
