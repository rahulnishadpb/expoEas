import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // Separator styles for PB Advantage / Other Plans
  separator: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#f0f4f8',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    marginVertical: 8,
  },
  separatorText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    textAlign: 'center',
  },

  // Plan tailored section
  planTailored: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: '#e8f4f8',
    borderLeftWidth: 4,
    borderLeftColor: '#3498db',
    marginVertical: 8,
  },
  planTailoredText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#34495e',
  },

  // Main card container
  // cardContainer: {
  //   backgroundColor: '#ffffff',
  //   borderRadius: 8,
  //   marginHorizontal: 12,
  //   marginVertical: 8,
  //   shadowColor: '#000',
  //   shadowOffset: {
  //     width: 0,
  //     height: 2,
  //   },
  //   shadowOpacity: 0.1,
  //   shadowRadius: 4,
  //   elevation: 3,
  // },
});

