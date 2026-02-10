import {View, Image, TouchableOpacity} from 'react-native';
import React, {useMemo} from 'react';
import createStyles from './style';
import getColors from '../../../utilities/Color';

const CompareCard2 = ({
  onClosePress,
  isRemovable = true,
  disabled = false,
  url = null,
  planId = null,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  return (
    <View>
      {isRemovable && (
        <TouchableOpacity
          style={[style.crossSection, {top: 5, right: 5}]}
          onPress={() => onClosePress(planId)}>
          <Image
            style={{
              height: 16,
              width: 16,
            }}
            resizeMode="contain"
            source={require('../../../assets/v2/close-circle.png')}
          />
        </TouchableOpacity>
      )}
      <View style={[style.carContainer]}>
        <Image
          source={{
            uri: url,
          }}
          resizeMode={'contain'}
          style={{width: '95%', height: 50, backgroundColor: Colors.SORT_SHADE}}
        />
      </View>
    </View>
  );
};

export default CompareCard2;
