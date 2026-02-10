import React from 'react';
import {View} from 'react-native';

export const DottedLine = React.memo(({isActive}) => {
  const dotStyle = {
    width: 6,
    height: 3,
    backgroundColor: isActive ? '#3B82F6' : '#9CA3AF',
    marginHorizontal: 3,
    borderRadius: 1.5,
  };

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 4,
      }}>
      {Array.from({length: 6}, (_, i) => (
        <View key={i} style={dotStyle} />
      ))}
    </View>
  );
});

DottedLine.displayName = 'DottedLine';

