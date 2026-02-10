import React from 'react';
import { View, Text, Image } from 'react-native';
import { styles } from './style';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';

const TrustIndicators = () => {
   return (
      <LinearGradient
         colors={['#f5f9ff', '#ffffff']}
         start={{ x: 0, y: 0 }}
         end={{ x: 0, y: 1 }}
         style={styles.container}
      >
         {/* Heading */}
         <Text style={styles.mainHeading}>People trust Policybazaar</Text>

         {/* Rating Section */}
         <View style={styles.ratingSection}>
            <Text style={styles.ratingScore}>4.6/5</Text>
            
            <View style={styles.starsContainer}>
               {[1, 2, 3, 4].map((star) => (
                  <MaterialIcons
                     key={star}
                     name="star"
                     size={22}
                     color="#FFA500"
                     style={styles.starIcon}
                  />
               ))}
               <MaterialIcons
                  name="star-half"
                  size={22}
                  color="#FFA500"
                  style={styles.starIcon}
               />
            </View>
            
            <Text style={styles.reviewsCount}>31675</Text>
            
            <Image
               source={{ uri: 'https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png' }}
               style={styles.googleIcon}
               resizeMode="contain"
            />
            
            <Text style={styles.reviewsLabel}>Reviews</Text>
         </View>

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

         {/* Tagline Section */}
         <View style={styles.taglineContainer}>
            <Text style={styles.tagline}>
               Policybazaar.ae is <Text style={styles.taglineBold}>UAE's one of the largest</Text> digital insurance marketplace
            </Text>
         </View>
      </LinearGradient>
   );
};

export default TrustIndicators;

