import React from 'react';
import { View, Text, Image } from 'react-native';
import { styles } from './style';
import { SvgUri } from 'react-native-svg';
import CarTrustIndicators from '../car/TrustIndicators';

const TrustIndicators = () => {
   const features = [
      {
         id: 1,
         icon: 'https://static.pbcdn.ae/pbuae/images/lowest-price-travel.svg',
         title: 'Lowest Prices',
      },
      {
         id: 2,
         icon: 'https://static.pbcdn.ae/pbuae/images/instant-new.svg',
         title: 'Instant Issuance',
      },
      {
         id: 3,
         icon: 'https://static.pbcdn.ae/pbuae/images/personalized-plans.svg',
         title: 'Personalized Plans',
      },
      {
         id: 4,
         icon: 'https://cdn.policybazaar.ae/pbuae/images/icon-accidental-death.svg',
         title: 'Accidental Death',
      },
   ];

   return (
    <>
    <CarTrustIndicators/>
      <View style={styles.container}>
         <View style={styles.featuresContainer}>
            {features.map((feature, index) => (
               <View 
                  key={feature.id} 
                  style={[
                     styles.featureItem,
                  ]}
               >
                  <View style={styles.featureIconContainer}>
                     <SvgUri
                        uri={feature.icon}
                        width={24}
                        height={24}
                     />
                  </View>
                  <Text style={styles.featureTitle}>{feature.title}</Text>
               </View>
            ))}
         </View>
      </View>
    </>
   );
};

export default TrustIndicators;

