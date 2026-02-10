import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  // Main container - Similar to PlanActionBar's planDetailsButton
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#1667f80f',
    borderWidth: 1,
    borderColor: '#0e62f90f',
    borderRadius: 6,
    paddingHorizontal: 5,
    paddingVertical: 5,
    flexShrink: 0,
    marginVertical: 0,
  },

  // Plan Details text - Similar to PlanActionBar
  planDetailsText: {
    color: '#0065ff',
    fontSize: 10,
    fontWeight: '500',
    lineHeight: 11,
    marginRight: 6,
  },

  // Chevron icon - Similar to PlanActionBar
  chevronIcon: {
    color: '#0065ff',
    fontSize: 12,
    fontWeight: '600',
  },

  // Key feature list container
  keyFeatureList: {
    flex: 1,
    marginTop: 12,
    maxHeight: 200, // Limit height to prevent overflow
  },

  // List item styles
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },

  listItemLast: {
    borderBottomWidth: 0,
  },

  // Feature text
  featureText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#333',
    flex: 1,
    marginLeft: 8,
  },

  // Feature icon
  featureIcon: {
    width: 16,
    height: 16,
    marginTop: 2,
  },

  // Feature bullet
  featureBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#007bff',
    marginTop: 7,
    marginRight: 8,
  },

  // Feature title
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
  },

  // Feature description
  featureDescription: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
    marginBottom: 4,
  },

  // Feature highlight
  featureHighlight: {
    backgroundColor: '#fff3cd',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginTop: 4,
  },

  featureHighlightText: {
    fontSize: 12,
    color: '#856404',
    fontWeight: '500',
  },

  // Empty state
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },

  emptyStateText: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
  },

  // Loading state
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },

  loadingText: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
  },

  // Scroll indicators
  scrollIndicator: {
    backgroundColor: '#007bff',
    borderRadius: 2,
  },

  // Size variants
  small: {
    maxHeight: 150,
  },
  smallText: {
    fontSize: 13,
  },

  large: {
    maxHeight: 300,
  },
  largeText: {
    fontSize: 15,
  },

  // Layout variants
  horizontal: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  horizontalItem: {
    width: '50%',
    paddingHorizontal: 4,
  },

  vertical: {
    flexDirection: 'column',
  },

  // Spacing variants
  marginSmall: {
    marginVertical: 4,
  },
  marginMedium: {
    marginVertical: 8,
  },
  marginLarge: {
    marginVertical: 12,
  },

  paddingSmall: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  paddingMedium: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  paddingLarge: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },

  // Color variants
  primary: {
    borderBottomColor: '#007bff',
  },
  primaryBullet: {
    backgroundColor: '#007bff',
  },

  secondary: {
    borderBottomColor: '#6c757d',
  },
  secondaryBullet: {
    backgroundColor: '#6c757d',
  },

  success: {
    borderBottomColor: '#28a745',
  },
  successBullet: {
    backgroundColor: '#28a745',
  },

  danger: {
    borderBottomColor: '#dc3545',
  },
  dangerBullet: {
    backgroundColor: '#dc3545',
  },

  warning: {
    borderBottomColor: '#ffc107',
  },
  warningBullet: {
    backgroundColor: '#ffc107',
  },

  info: {
    borderBottomColor: '#17a2b8',
  },
  infoBullet: {
    backgroundColor: '#17a2b8',
  },

  // Background variants
  backgroundLight: {
    backgroundColor: '#f8f9fa',
  },

  backgroundWhite: {
    backgroundColor: '#ffffff',
  },

  backgroundGray: {
    backgroundColor: '#e9ecef',
  },

  // Border variants
  bordered: {
    borderWidth: 1,
    borderColor: '#dee2e6',
    borderRadius: 8,
    padding: 12,
  },

  borderRounded: {
    borderRadius: 12,
  },

  borderRoundedSmall: {
    borderRadius: 4,
  },

  borderRoundedLarge: {
    borderRadius: 16,
  },

  // Shadow variants
  shadowSmall: {
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },

  shadowMedium: {
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },

  shadowLarge: {
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
});

export default styles;
