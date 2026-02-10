import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
   container: {
      marginTop: 30,
      marginBottom: 100,
      marginHorizontal: 16,
      paddingTop: 16,
      backgroundColor: '#f5f9ff',
      borderBottomLeftRadius: 12,
      borderBottomRightRadius: 12,
      overflow: 'hidden'
   },
   
   // Main Heading
   mainHeading: {
      fontSize: 16,
      fontWeight: '700',
      color: '#253858',
      textAlign: 'center',
      marginBottom: 0,
   },
   
   // Rating Section
   ratingSection: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 20,
      flexWrap: 'wrap',
   },
   
   ratingScore: {
      fontSize: 16,
      fontWeight: '700',
      color: '#000000',
      marginRight: 8,
   },
   
   starsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: 14
   },
   
   starIcon: {
      marginHorizontal: 1,
   },
   
   reviewsCount: {
      fontSize: 16,
      fontWeight: '700',
      color: '#000000',
      marginRight: 8,
   },
   
   googleIcon: {
      width: 24,
      height: 24,
      marginRight: 8,
   },
   
   reviewsLabel: {
      fontSize: 14,
      fontWeight: '400',
      color: '#000000',
   },
   
   // Statistics Section
   statsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      alignItems: 'center',
      marginBottom: 15,
      paddingVertical: 10,
   },
   
   statItem: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
   },
   
   statNumber: {
      fontSize: 16,
      fontWeight: '700',
      color: '#0066DC',
      marginBottom: 4,
      textAlign: 'center',
   },
   
   statLabel: {
      fontSize: 10,
      fontWeight: '400',
      color: '#000000',
      textAlign: 'center',
   },
   
   divider: {
      width: 1,
      height: 40,
      backgroundColor: '#E5E5E5',
   },
   
   // Tagline Section
   taglineContainer: {
      backgroundColor: '#e6efff',
      paddingVertical: 20,
      borderBottomLeftRadius: 12,
      borderBottomRightRadius: 12,
      overflow: 'hidden'
   },
   
   tagline: {
      fontSize: 14,
      fontWeight: '400',
      color: '#253858',
      textAlign: 'center',
      lineHeight: 26,
   },
   
   taglineBold: {
      fontWeight: '700',
      color: '#253858',
   },
});

