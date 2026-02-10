import React, { useMemo } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
} from 'react-native';
import { useSelector } from 'react-redux';
import createStyles from './styles';
import { SvgUri } from 'react-native-svg';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';


const StepsHeader = ({ currentUser }) => {
  const navigation = useNavigation();
  const myaccountState = useSelector(state => state.myaccount);
  const styles = useMemo(() => createStyles(), [myaccountState.isDarkMode]);

  // Format steps with comma separator
  const formatSteps = (steps) => {
    return steps.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  const handleBack = () => {
    if (navigation && navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  return (
    <View style={styles.headerContainer}>
      <View style={styles.leftSection}>
        <View style={styles.leftSectionContent}>
          <TouchableOpacity
            onPress={handleBack}
            accessibilityRole="button"
            accessibilityLabel="Back"
            style={styles.backButton}>
            <Icon name="arrow-back" size={30} color={styles.backIcon?.color || '#000'} />
          </TouchableOpacity>
          <SvgUri
            uri="https://cdn.policybazaar.ae/pbuae/images/pb-active-app.svg"
            width={120}
            height={50}
          />
        </View>

        {currentUser?.userName && (
          <View style={styles.userInfoContainer}>
            <Text style={styles.welcomeText}>
              Welcome, <Text style={styles.userNameText}>{currentUser.userName}</Text> !
            </Text>


            {currentUser?.rank > 0 && currentUser?.totalSteps > 0 && (
              <View style={styles.rankContainer}>
                <Text style={styles.rankText}>
                  🏆 You are at <Text style={styles.rankNumberText}>RANK {currentUser.rank}</Text> with <Text style={styles.stepsNumberText}>{formatSteps(currentUser?.totalSteps)} steps</Text>.
                </Text>
              </View>
            )}
          </View>
        )}
      </View>
  </View>
  );
};

export default StepsHeader;
