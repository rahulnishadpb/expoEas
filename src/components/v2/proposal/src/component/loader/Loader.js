import React, { useMemo } from 'react';
import { View } from 'react-native';
import { useSelector } from 'react-redux';
import LoaderNative from '../../../../../../common/loader/Loader';
import createStyles from './style';

const Loader = () => {
  const styles = useMemo(() => createStyles(), []);

  return (
    <View style={styles.container}>
      <LoaderNative/>
    </View>
  )
};

export default Loader;
