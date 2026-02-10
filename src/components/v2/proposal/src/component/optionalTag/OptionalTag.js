import React, { useMemo } from 'react';
import { Text } from 'react-native';
import createStyles from './style';
import { useSelector } from 'react-redux';

function OptionalTag() {
  const style = useMemo(() => createStyles(), []);
  return (
    <Text style={style.OptionaTag}> (Optional) </Text>
  );
}

export default OptionalTag;
