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
import {myAccountQuestion} from '../../../myAccount/Reducer';
import {quoteScreenQuestion} from '../../../../../../Reducer';
import createStyles from './style';
import { useMemo } from 'react';
import getColors from '../../../../../utilities/Color';

const SwitchInputQuote = ({
  title = 'whatsapp',
  value = 1,
  getValue = value => value,
  WhatappNumberEditHandler,
  from = null,
}) => {
  const Colors = getColors();
  const style = useMemo(() => createStyles(), []);
  const [state, setState] = useState({[title]: value ? 1 : 0});
  const dispatch = useDispatch();
  const toggleSwitch = value => {
    getValue({[title]: value ? 1 : 0});
    setState({[title]: value});
    dispatcher({...states, [title]: value ? 1 : 0});
  };
  const dispatcher = params => {
    if (from == 'My_Account') {
      return dispatch(myAccountQuestion({...params}));
    } else if (from == 'quote') {
      return dispatch(quoteScreenQuestion({...params}));
    } else {
      return dispatch(indivisuallScreenQuetion({...params}));
    }
  };
  const states = useSelector(state => {
    switch (from) {
      case 'My_Account':
        return state.myaccount;
      case 'quote':
        return state.APIWrapperReducer;

      default:
        return state.quetion;
    }
  });
  useEffect(() => {
    dispatcher({...states, [title]: value ? 1 : 0});
  }, []);

  return (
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
  );
};

export default SwitchInputQuote;
