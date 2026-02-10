import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, TouchableOpacity, Linking, Animated, Modal } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { styles } from './talkExpertStyle';
import Configs from '../../../api/Configs';

const TalkExpert = () => {
   const [isMenuOpen, setIsMenuOpen] = useState(false);
   const shakeAnimation = useMemo(() => new Animated.Value(0), []);
   const whatsAppLink = `https://api.whatsapp.com/send?phone=${Configs.whatsappNumber}&text=Hi,%20I%20need%20to%20consult%20an%20expert%20to%20select%20the%20plan/%20option%20best%20suited%20for%20my%20requirement.`;

   const handleCallPress = () => {
      Linking.openURL(`tel:${Configs.callNumber}`);
   };

   const handleWhatsAppPress = () => {
      Linking.openURL(whatsAppLink);
   };

   // Shake animation effect
   useEffect(() => {
      const startShake = () => {
         Animated.sequence([
            Animated.timing(shakeAnimation, {
               toValue: 2,
               duration: 50,
               useNativeDriver: true,
            }),
            Animated.timing(shakeAnimation, {
               toValue: -2,
               duration: 50,
               useNativeDriver: true,
            }),
            Animated.timing(shakeAnimation, {
               toValue: 1,
               duration: 50,
               useNativeDriver: true,
            }),
            Animated.timing(shakeAnimation, {
               toValue: 0,
               duration: 50,
               useNativeDriver: true,
            }),
         ]).start();
      };

      // Start shake animation every 3 seconds
      const interval = setInterval(startShake, 3000);
      startShake(); // Start immediately

      return () => clearInterval(interval);
   }, [shakeAnimation]);

   return (
      <View style={styles.talkToExprt}>
         <TouchableOpacity
            style={styles.clBtnHed}
            onPress={() => setIsMenuOpen(!isMenuOpen)}
            activeOpacity={0.7}
         >
            <Animated.View
               style={{
                  transform: [{ translateX: shakeAnimation }],
               }}
            >
               <Icon name="phone" size={12} color="#0065ff" />
            </Animated.View>
         </TouchableOpacity>

         <Modal
            visible={isMenuOpen}
            transparent={true}
            animationType="fade"
            onRequestClose={() => setIsMenuOpen(false)}
         >
            <TouchableOpacity
               style={styles.modalOverlay}
               activeOpacity={1}
               onPress={() => setIsMenuOpen(false)}
            >
               <View style={styles.modalMenu}>
                  <TouchableOpacity
                     style={styles.menuItem}
                     onPress={() => {
                        handleCallPress();
                        setIsMenuOpen(false);
                     }}
                     activeOpacity={0.7}
                  >
                     <Text style={styles.callIcon}>📞</Text>
                     <View style={styles.menuTextContainer}>
                        <Text style={styles.smallTxt}>Call Us for Insurance</Text>
                        <Text style={styles.largeTxt}>{Configs.callNumber}</Text>
                     </View>
                  </TouchableOpacity>

                  <TouchableOpacity
                     style={styles.menuItem}
                     onPress={() => {
                        handleWhatsAppPress();
                        setIsMenuOpen(false);
                     }}
                     activeOpacity={0.7}
                  >
                     <View style={styles.roundCorner}>
                        <Text style={styles.whatsappIcon}>💬</Text>
                     </View>
                     <Text style={styles.whatsappTxt}>Connect on Whatsapp</Text>
                  </TouchableOpacity>
               </View>
            </TouchableOpacity>
         </Modal>
      </View>
   );
};

export default TalkExpert;
