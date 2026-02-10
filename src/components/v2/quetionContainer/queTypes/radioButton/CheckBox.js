import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {myAccountQuestion} from '../../../myAccount/Reducer';
import {indivisuallScreenQuetion} from '../../Reducer';
import { useMemo } from 'react';
import createStyles from './style';

const TravelCategoryOptions = {
  Individual: 5,
  Family: 1,
  Groups: 3,
};
const CheckBox = ({
  label = `Search your Car’s Brand`,
  id = null,
  value = false,
  getvalue = value => value,
  from = null,
  travelCategory = null,
  isCircularCheckBox = false,
  ...props
}) => {
  const [state, setState] = useState({[id]: null});
  const style = useMemo(() => createStyles(), []);
  const dispatch = useDispatch();
  const states = useSelector(state => {
    return from == 'My_Account' ? state.myaccount : state.quetion;
  });
  const dispatcher = params => {
    if (from == 'My_Account') {
      return dispatch(myAccountQuestion({...params}));
    } else {
      return dispatch(indivisuallScreenQuetion({...params}));
    }
  };
  useEffect(() => {
    if (travelCategory >= 4) {
      setState({[id]: value == 3 ? false : true});
    } else {
      setState({[id]: value});
    }
  }, []);

  useEffect(() => {
    from == 'My_Account' && setState({[id]: value});
  }, [value]);

  useEffect(() => {
    if (state[id] !== null) {
      if (id === 'distanceDriven') {
        getvalue({[id]: state[id] ? 9000 : 0});
        dispatcher({[id]: state[id] ? 9000 : 0});
      } else if (id === 'travelCategory') {
        getvalue({
          [id]:
            travelCategory >= 4
              ? state[id]
                ? TravelCategoryOptions.Family
                : TravelCategoryOptions.Groups
              : TravelCategoryOptions.Individual,
        });
        dispatcher({
          [id]:
            travelCategory >= 4
              ? state[id]
                ? TravelCategoryOptions.Family
                : TravelCategoryOptions.Groups
              : TravelCategoryOptions.Individual,
        });
      } else {
        dispatcher({[id]: state[id] ? 1 : 0});
        getvalue({[id]: state[id] ? 1 : 0});
      }
    }
  }, [state[id]]);

  const onCheckBoxPressHandler = () => {
    from == 'My_Account'
      ? setState({[id]: true})
      : setState({[id]: !!!state[id]});
  };
  return (
    <TouchableOpacity
      onPress={() => {
        onCheckBoxPressHandler();
      }}
      style={{flexDirection: 'row', marginBottom: '2%'}}>
      <View
        style={
          !!state[id]
            ? isCircularCheckBox
              ? style.checkboxCheckedCricular
              : style.checkboxChecked
            : isCircularCheckBox
            ? style.checkboxUncheckedCricular
            : style.checkboxUnchecked
        }>
        {!!state[id] && <Text style={style.checkmark}>✓</Text>}
      </View>
      <Text style={!!state[id] ? style.labelActive : style.labelUnActive}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};
export default CheckBox;
