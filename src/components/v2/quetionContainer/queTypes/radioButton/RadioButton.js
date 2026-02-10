import React, { useMemo } from 'react';
import {useState, useEffect} from 'react';
import {View, TouchableOpacity, Text} from 'react-native';
import { useSelector } from 'react-redux';
import createStyles from './style';

const RadioButton = ({
  options = [
    {
      key: 'default 1',
      text: 'Default 1',
    },
    {
      key: 'default 2',
      text: 'Default 2',
    },
  ],
  borderColor = null,
  fillColor = null,
  title = 'Gender',
  value = null,
  getValue = value => value,
}) => {
  const [state, setState] = useState({[title]: value});
  const style = useMemo(() => createStyles(), []);
  useEffect(() => {
    getValue(state);
  }, [state[title]]);
  return (
    <View style={style.mainContainer}>
      {options.map(res => {
        return (
          <View key={res.key} style={style.container}>
            <TouchableOpacity
              style={[
                style.radioCircle,
                borderColor && {borderColor: borderColor},
              ]}
              onPress={() => {
                setState({
                  [title]: res,
                });
              }}>
              {state[title]?.key === res.key && (
                <View
                  style={[
                    style.selectedRb,
                    fillColor && {backgroundColor: fillColor},
                  ]}
                />
              )}
            </TouchableOpacity>
            <Text
              style={
                state[title]?.key === res.key
                  ? style.radioTextActive
                  : style.radioText
              }>
              {res.text}
            </Text>
          </View>
        );
      })}
    </View>
  );
};

export default RadioButton;
