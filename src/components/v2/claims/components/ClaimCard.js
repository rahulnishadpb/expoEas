import React from 'react';
import {View, StyleSheet} from 'react-native';
import PolicyCard from '../../shared/components/PolicyCard';

const ClaimCard = ({item, onPress}) => {
  return (
    <View style={styles.container}>
      <PolicyCard
        item={item}
        showArrow={true}
        navigateOnPress={onPress}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 4,
  },
});

export default React.memo(ClaimCard);
