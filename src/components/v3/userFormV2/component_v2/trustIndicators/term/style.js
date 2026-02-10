import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
   container: {
      marginTop: 30,
      marginHorizontal: 16,
   },
   
   indicatorsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      backgroundColor: '#FFFFFF',
      borderRadius: 12,
      paddingVertical: 12,
      paddingHorizontal: 4,
      shadowColor: '#000',
      shadowOffset: {
         width: 0,
         height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 3,
   },
   
   indicatorItem: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'flex-start',
   },
   
   iconImage: {
      width: 44,
      height: 44,
      marginBottom: 8,
   },
   
   indicatorTitle: {
      fontSize: 14,
      fontWeight: '400',
      color: '#253858',
      textAlign: 'center',
      lineHeight: 20,
      marginBottom: 2,
   },
   
   indicatorSubtitle: {
      fontSize: 14,
      fontWeight: '700',
      color: '#253858',
      textAlign: 'center',
      lineHeight: 20,
   },
});

