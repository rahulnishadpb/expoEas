import { useMemo } from 'react';
import { View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { useSelector } from 'react-redux';
import LottieView from 'lottie-react-native';
import createStyles from './style';
import FinderIco from '../../../assets/animation/finder.json';

const NoDataFound = ({ onReload = null, message = null }) => {
  const styles = useMemo(() => createStyles(), []);

  return (
    <View style={styles.container}>
      <LottieView
        source={FinderIco}
        autoPlay
        loop
        style={styles.lottie}
      />
      <Text style={styles.message}>
        {message ?? "Oops! We couldn't fetch the information right now. Please try again."}
      </Text>
      <TouchableOpacity style={styles.retryBtn} onPress={onReload}>
        <Text style={styles.retryText}>Retry</Text>
      </TouchableOpacity>
    </View>
  );
};

export default NoDataFound;
