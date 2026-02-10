import React, {useMemo} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native';
import {useSelector} from 'react-redux';
import createStyles from './styles';
import LinearGradient from 'react-native-linear-gradient';


const ReferFriend = ({
  onReferPress,
  rewardCoins = 150,
  title = "Refer a Friend!",
  subtitle,
  buttonText = "Refer Now",
}) => {
  const myaccountState = useSelector(state => state.myaccount);
  const styles = useMemo(() => createStyles(), [myaccountState.isDarkMode]);
  
  const defaultSubtitle = `Invite your friends and get up to ${rewardCoins} coins!`;
  
  const handleReferPress = () => {
    if (onReferPress) {
      onReferPress();
    } else {
      console.log('Refer button pressed');
    }
  };
  
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#CFEBF7', '#CFEBF7']}
        style={[
          styles.referCard
        ]}>
        <View style={styles.contentSection}>
          <Text style={[
            styles.title
          ]}>
            {title}
          </Text>
          
          <Text style={[
            styles.subtitle
          ]}>
            Invite your friends and get up to{' '}
            <Text style={styles.boldText}>{rewardCoins}</Text>
            {' '}coins!
          </Text>
          
          <TouchableOpacity
            style={[
              styles.referButton
            ]}
            onPress={handleReferPress}
            activeOpacity={0.8}>
            <Text style={styles.buttonText}>{buttonText}</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.imageSection}>
          <Image
            source={{
              uri: 'https://cdn.policybazaar.ae/pbuae/images/steps-refer.png',
            }}
            style={styles.referImage}
            resizeMode="contain"
          />
        </View>
      </LinearGradient>
    </View>
  );
};

export default ReferFriend;
