import React, {useEffect, useMemo, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import Tooltip from 'rn-tooltip';
import style from './style';
import createStyles from './style';
const calculateDimensions = (text, characterCountPerLine = 0) => {
  let height = 0;
  let width = 0;

  const calculateTextSize = innerText => {
    const textLength = innerText.length;
    let expectedFontSize = 12;
    let lineHeight = expectedFontSize * 1.2;
    height +=
      (Math.round(textLength / characterCountPerLine) > 1
        ? textLength / characterCountPerLine
        : 1) * lineHeight; // Adjusted to limit height
    width = Math.max(width, (textLength / characterCountPerLine) * 100);
  };

  if (Array.isArray(text)) {
    text.forEach(innerText => {
      calculateTextSize(innerText);
    });
  } else if (typeof text === 'string') {
    calculateTextSize(text);
  }

  // Adjustments if needed
  width = Math.min(width, 65); // Limit width to 65 if it exceeds

  return {height: `${parseInt(height)}%`, width: `${width}%`};
};

const CustomTooltip = ({text, children, width: customWidth}) => {
  const style = useMemo(() => createStyles(), []);
  const [characterCountPerLine, setCharacterCountPerLine] = useState(null);
  const [height, setheight] = useState(0);
  const [width, setwidth] = useState(0);
  const [newText, setNewText] = useState(text);
  useEffect(() => {
    const {height, width} = calculateDimensions(text, characterCountPerLine);
    setheight(height);
    setwidth(width);
  }, [characterCountPerLine, text]);
  useEffect(() => {
    let stringText = '';
    if (Array.isArray(text)) {
      text?.map((innerText, i) => {
        stringText += `✓ ${innerText}\n `;
      });
    } else {
      stringText = text;
    }
    if (stringText && typeof stringText === 'string') {
      stringText = stringText?.trim();
    }
    setNewText(stringText);
  }, []);

  return (
    <Tooltip
      height={'auto'}
      width={customWidth !== undefined ? customWidth : '95%'}
      // containerStyle={{width: 'auto', maxWidth: '100%'}}
      popover={
        <View>
          {Array.isArray(newText) ? (
            text?.map((innerText, i) => {
              return (
                <View
                  key={i}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'flex-start',
                    marginVertical: `${(innerText?.length / 30) * 1.5}%`,
                  }}>
                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: '800',
                      color: 'white',
                      marginRight: '1%',
                    }}>
                    ✓
                  </Text>
                  <Text
                    onLayout={event => {
                      const sampleString = 'abcdefghijk'; // Replace with your sample string
                      const fontSize = 12; // Replace with your font size
                      const containerWidth =
                        Dimensions.get('window').width * 0.4; // Replace with your container width

                      const {width} = event.nativeEvent.layout;
                      const averageCharacterWidth = width / innerText?.length;
                      const charactersPerLine = Math.floor(
                        containerWidth / averageCharacterWidth,
                      );
                      setCharacterCountPerLine(charactersPerLine);
                    }}
                    style={style.tooltipText}>
                    {' '}
                    {innerText}
                  </Text>
                </View>
              );
            })
          ) : (
            <View>
              <Text numberOfLines={11} style={style.tooltipText}>
                {newText}
              </Text>
            </View>
          )}
        </View>
      }>
      {children}
    </Tooltip>
  );
};
export default CustomTooltip;
