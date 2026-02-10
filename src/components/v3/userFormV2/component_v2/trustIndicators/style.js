import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
   container: {
      marginTop: 30,
      marginBottom: 20,
      width: '100%',
   },
   
   // Statistics Section
   statsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      alignItems: 'center',
      backgroundColor: '#FFFFFF',
      borderRadius: 12,
      paddingVertical: 20,
      paddingHorizontal: 10,
      marginBottom: 20,
      shadowColor: '#000',
      shadowOffset: {
         width: 0,
         height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 3,
   },
   
   statItem: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
   },
   
   statNumber: {
      fontSize: 24,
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
      height: 40,
      backgroundColor: '#E5E5E5',
   },
   
   // Rating Section
   ratingSection: {
      width: '100%',
   },
   
   ratingTitle: {
      fontSize: 16,
      fontWeight: '700',
      color: '#000000',
      marginBottom: 12,
      textAlign: 'left',
   },
   
   ratingContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
   },
   
   ratingScore: {
      fontSize: 32,
      fontWeight: '700',
      color: '#000000',
      marginRight: 8,
   },
   
   starsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: 20,
   },
   
   starIcon: {
      marginHorizontal: 1,
   },
   
   reviewsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
   },
   
   reviewsCount: {
      fontSize: 18,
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
      fontSize: 16,
      fontWeight: '400',
      color: '#000000',
   },
});

