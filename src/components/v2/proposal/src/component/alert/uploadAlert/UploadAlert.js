import { useMemo } from 'react';
import { View, Text } from 'react-native';
import { useSelector } from 'react-redux';
import createStyles from './style';

function UploadAlert() {
  const styles = useMemo(() => createStyles(), []);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        <Text style={styles.boldText}>Note: </Text>
        Skip the hassle of forms – upload your documents, and we'll complete the process for you!
      </Text>
    </View>
  );
}

export default UploadAlert;