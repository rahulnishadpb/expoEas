import React from 'react';
import { View, Text, Image } from 'react-native';
import { styles } from './style';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const TrustIndicators = () => {
   return (
      <View style={styles.container}>
         {/* Statistics Section */}
         <View style={styles.statsContainer}>
            <View style={styles.statItem}>
               <Text style={styles.statNumber}>35+</Text>
               <Text style={styles.statLabel}>Insurance Partners</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.statItem}>
               <Text style={styles.statNumber}>1.5 Million+</Text>
               <Text style={styles.statLabel}>Trusted Customers</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.statItem}>
               <Text style={styles.statNumber}>750 K+</Text>
               <Text style={styles.statLabel}>Policies Sold</Text>
            </View>
         </View>

         {/* Rating Section */}
         <View style={styles.ratingSection}>
            <View style={{flexDirection: 'row', alignItems: 'center', gap: 5}}>
               <Text style={styles.ratingTitle}>We Are Rated</Text>
               <View style={{height:1, width: 100, backgroundColor: '#666', marginTop: -10}}></View>
            </View>

            <View style={styles.ratingContainer}>
               <Text style={styles.ratingScore}>4.6/5</Text>

               <View style={styles.starsContainer}>
                  {[1, 2, 3, 4].map((star) => (
                     <MaterialIcons
                        key={star}
                        name="star"
                        size={24}
                        color="#FFA500"
                        style={styles.starIcon}
                     />
                  ))}
                  <MaterialIcons
                     name="star-half"
                     size={24}
                     color="#FFA500"
                     style={styles.starIcon}
                  />
               </View>

               <View style={styles.reviewsContainer}>
                  <Text style={styles.reviewsCount}>31,675</Text>
                  <Image
                     source={{ uri: 'https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png' }}
                     style={styles.googleIcon}
                     resizeMode="contain"
                  />
                  <Text style={styles.reviewsLabel}>Reviews</Text>
               </View>
            </View>
         </View>
      </View>
   );
};

export default TrustIndicators;

