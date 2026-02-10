import React, {useState} from 'react';
import {useEffect} from 'react';
import {Dimensions, Text, TouchableOpacity, View} from 'react-native';
import { useSelector } from 'react-redux';
import { useMemo } from 'react';
import createStyles from './style';

const Tooltip = ({text, children, ...props}) => {
  const style = useMemo(() => createStyles(), []);
  const [tooltipVisible, setTooltipVisible] = useState(
    props.isToolTipShow || false,
  );

  useEffect(() => {
    setTooltipVisible(props.isToolTipShow);
  }, [props.isToolTipShow]);

  const toggleTooltip = () => {
    props?.setIsToolTipShow?.(!tooltipVisible);
  };

  let updatedPosition =
    props.xAxis == 'left'
      ? {
          right: '0%',
          left: '20%',
        }
      : props.xAxis == 'center'
      ? {
          right: '0%',
          left: '0%',
        }
      : {
          right: '85%',
        };
  return (
    <View style={style.container}>
      <TouchableOpacity onPress={toggleTooltip}>{children}</TouchableOpacity>
      {tooltipVisible && (
        <TouchableOpacity
          onPress={toggleTooltip}
          style={[style.tooltipContainer, updatedPosition]}>
          {text?.map((innerText, i) => {
            return (
              <View
                key={i}
                style={{
                  flexDirection: 'row',
                  alignItems: 'flex-start',
                }}>
                <Text
                  style={{
                    fontSize: 15,
                    fontWeight: '800',
                    color: 'white',
                    marginRight: '1%',
                  }}>
                  .
                </Text>
                <Text style={style.tooltipText}> {innerText}</Text>
              </View>
            );
          })}
        </TouchableOpacity>
      )}
    </View>
  );
};

export default Tooltip;
