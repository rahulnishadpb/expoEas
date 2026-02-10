import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
   container: {
      marginTop: -20,
      marginHorizontal: 16,
      marginBottom: 50,
   },

   // Features Section
   featuresContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      justifyContent: 'space-between',
   },
   
   featureItem: {
      width: '48%',
      backgroundColor: '#FFFFFF',
      borderRadius: 8,
      paddingVertical: 16,
      paddingHorizontal: 10,
      shadowColor: '#000',
      shadowOffset: {
         width: 0,
         height: 2,
      },
      shadowOpacity: 0.08,
      shadowRadius: 4,
      elevation: 2,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
   },
   
   featureIconContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      padding: 6,
      backgroundColor: '#EFFDFF',
      borderRadius: 6,
   },
   
   featureTitle: {
      fontSize: 12,
      fontWeight: '600',
      color: '#000000',
      textAlign: 'center',
      lineHeight: 20,
   },
});

