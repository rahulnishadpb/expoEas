import React from 'react';
import { View, Text, Image } from 'react-native';
import { styles } from './style';
import CarTrustIndicators from '../car/TrustIndicators';

const TrustIndicators = () => {
   const indicators = [
      {
         id: 1,
         icon: 'https://cdn.policybazaar.ae/pbuae/images/heart-icon.gif',
         title: 'Coverage Against',
         subtitle: '35+ Critical Illnesses',
      },
      {
         id: 2,
         icon: 'https://cdn.policybazaar.ae/pbuae/images/instant.gif',
         title: 'Instant',
         subtitle: 'Issuance',
      },
      {
         id: 3,
         icon: 'https://cdn.policybazaar.ae/pbuae/images/worldwide.gif',
         title: 'Worldwide',
         subtitle: 'Coverage',
      },
   ];

   return (
    <>
      <View style={styles.container}>
         <View style={styles.indicatorsContainer}>
            {indicators.map((indicator) => (
               <View key={indicator.id} style={styles.indicatorItem}>
                  <Image
                     source={{ uri: indicator.icon }}
                     style={styles.iconImage}
                     resizeMode="contain"
                  />
                  <Text style={styles.indicatorTitle}>{indicator.title}</Text>
                  <Text style={styles.indicatorSubtitle}>{indicator.subtitle}</Text>
               </View>
            ))}
         </View>
      </View>
      <CarTrustIndicators/>
    </>
   );
};

export default TrustIndicators;

