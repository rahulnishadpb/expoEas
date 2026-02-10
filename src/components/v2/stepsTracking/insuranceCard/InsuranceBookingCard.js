import React, { useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Linking,
} from 'react-native';
import { useSelector } from 'react-redux';
import createStyles from './styles';

const InsuranceBookingCard = ({
  title = 'Protect What Matters Most!',
  subtitle = 'Find the right insurance policy for your needs.',
  buttonText = 'Book Now',
  onPress,
  imageUrl = 'https://cdn.policybazaar.ae/pbuae/images/step-book-card-app.png',
}) => {
  const myaccountState = useSelector(state => state.myaccount);
  const styles = useMemo(() => createStyles(), [myaccountState.isDarkMode]);

  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
      // Default action - open insurance page
      const url = 'https://uaeqa.policybazaar.ae/';
      Linking.openURL(url).catch(err => console.error('Failed to open URL:', err));
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.contentWrapper}>
        <View style={styles.textSection}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
          
          <TouchableOpacity 
            style={styles.bookButton}
            onPress={handlePress}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>{buttonText}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.imageSection}>
          <Image
            source={{ uri: imageUrl }}
            style={styles.cardImage}
            resizeMode="contain"
          />
        </View>
      </View>
    </View>
  );
};

export default InsuranceBookingCard;
