import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    midTravelGrid: {
      // marginVertical: 12,
    },
    gridListTravel: {
      flexDirection: 'column',
    },
    twoColumnContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    leftColumn: {
      flex: 1,
      marginRight: 16,
    },
    rightColumn: {
      flex: 1,
    },
    travelListing: {
      flexDirection: 'column',
      marginBottom: 12,
    },
    travelTitle: {
      fontSize: 12,
      fontWeight: '400',
      color: '#666',
      marginBottom: 4,
    },
    travelValue: {
      fontSize: 14,
      fontWeight: '600',
      color: '#052e5e',
    },
    viewFeaturesTravel: {
      marginTop: 12,
    },
    travelPlanDetailsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'flex-start',
    },
    travelPlanDetailsText: {
      color: '#007AFF',
      fontSize: 14,
      fontWeight: '400',
      marginRight: 4,
    },
    travelPlanDetailsChevron: {
      color: '#007AFF',
      fontSize: 14,
      fontWeight: '600',
    },
  });
