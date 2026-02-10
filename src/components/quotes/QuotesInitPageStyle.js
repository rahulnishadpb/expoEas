import { StyleSheet } from 'react-native';

export const createStyles = () => {
  return StyleSheet.create({
  // Main container styles
  mainContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },

  // Sticky header container
  stickyHeaderContainer: {
    backgroundColor: '#ffffff',
  },

  // Scrollable content
  scrollableContent: {
    flex: 1,
    backgroundColor: 'white'
  },

  scrollableContentContainer: {
    flexGrow: 1,
    paddingTop: 80, // Adjust based on CarSubHeader height
  },

  // Main content container
  mainContentContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#ffffff',
  },

  // Main content area
  mainContentArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },

  mainContentAreaAlt: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },

  // Skeleton container
  skeletonContainer: {
    padding: 15,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    margin: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },

  // Right section
  rightSection: {
    width: 300,
    backgroundColor: '#f8f9fa',
    borderLeftWidth: 1,
    borderLeftColor: '#e0e0e0',
    padding: 16,
  },

  rightSectionAlt: {
    width: 300,
    backgroundColor: '#ffffff',
    borderLeftWidth: 1,
    borderLeftColor: '#e0e0e0',
    padding: 16,
  },

  // Car journey specific styles
  carJourneyMain: {
    backgroundColor: '#ffffff',
  },

  carJourneyRight: {
    backgroundColor: '#ffffff',
  },

  // Product specific styles
  productMain: {
    backgroundColor: '#ffffff',
  },

  productRight: {
    backgroundColor: '#f8f9fa',
  },

  // Other product styles
  otherMain: {
    backgroundColor: '#f8f9fa',
  },

  otherRight: {
    backgroundColor: '#ffffff',
  },
})
};
