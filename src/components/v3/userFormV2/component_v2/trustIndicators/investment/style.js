import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
   container: {
      marginTop: 30,
      paddingBottom: 70,
      paddingTop: 16,
   },
   
   // Heading
   mainHeading: {
      fontSize: 18,
      fontWeight: '700',
      color: '#253858',
      textAlign: 'center',
      marginBottom: 16,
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
      fontSize: 20,
      fontWeight: '700',
      color: '#253858',
      marginRight: 8,
   },
   
   starsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: 12,
   },
   
   starIcon: {
      marginHorizontal: 1,
   },
   
   reviewsCount: {
      fontSize: 20,
      fontWeight: '700',
      color: '#253858',
      marginRight: 8,
   },
   
   googleIcon: {
      width: 24,
      height: 24,
      marginRight: 8,
   },
   
   reviewsLabel: {
      fontSize: 16,
      fontWeight: '400',
      color: '#253858',
   },
   
   // Statistics Section
   statsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      alignItems: 'center',
      borderRadius: 12,
      paddingVertical: 20,
      paddingHorizontal: 10,
      gap: 3,
   },
   
   statItem: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
   },
   
   statNumber: {
      fontSize: 18,
      fontWeight: '700',
      color: '#0066DC',
      marginBottom: 4,
   },
   
   statLabel: {
      fontSize: 13,
      fontWeight: '400',
      color: '#253858',
      textAlign: 'center',
      lineHeight: 18,
   },
   
   divider: {
      width: 1,
      height: 50,
      backgroundColor: '#E5E5E5',
   },
   
   // Tagline Section
   taglineContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 20,
   },
   
   tagline: {
      fontSize: 14,
      color: '#253858',
      textAlign: 'center',
      lineHeight: 20,
   },
   
   taglineBold: {
      fontWeight: '700',
      color: '#253858',
   },
});

