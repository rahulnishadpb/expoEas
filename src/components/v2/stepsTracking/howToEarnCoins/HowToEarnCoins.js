import React, {useMemo} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native';
import {useSelector} from 'react-redux';
import { SvgUri } from 'react-native-svg';
import createStyles from './styles';

const HowToEarnCoins = () => {
  const myaccountState = useSelector(state => state.myaccount);
  const styles = useMemo(() => createStyles(), [myaccountState.isDarkMode]);
  
  const renderEarningItem = (iconUri, subtitle, bgColor) => (
    <TouchableOpacity
      style={[styles.earningItem]}
      activeOpacity={0.8}>
      <View style={styles.earningContent}>
        <View style={[styles.iconContainer, {backgroundColor: bgColor}]}>
          <SvgUri 
            uri={iconUri}
            width={24}
            height={24}
          />
        </View>
        <View style={styles.textContent}>
          <Text style={styles.earningSubtitle}>{subtitle}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
  
  return (
    <View style={styles.container}>
      <View style={styles.headerSection}>
        <Text style={styles.title}>How to win the voucher</Text>
      </View>
      
      <View style={styles.earningList}>
        {renderEarningItem(
          'https://cdn.policybazaar.ae/pbuae/images/step-blue.svg',
          `Keep Moving — Track your steps daily on the app!`,
          '#CEDFF9'

        )}
        
        {renderEarningItem(
          'https://cdn.policybazaar.ae/pbuae/images/step-leaderboard-app.svg',
          `Keep up with the weekly leaderboard`,
          '#CEECDB'
        )}
        
        {renderEarningItem(
          'https://cdn.policybazaar.ae/pbuae/images/step-winner-app.svg',
          `Hit the top of the leaderboard and claim your AED 1,000 reward!`,
          '#F3E3D1'
        )}
      </View>
    </View>
  );
};

export default HowToEarnCoins;
