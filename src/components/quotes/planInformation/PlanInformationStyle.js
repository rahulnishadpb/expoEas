import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  // Main container
  container: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    marginVertical: 4,
  },
  metricLabel: {
    fontSize: 10,
    fontWeight: '500',
    color: '#7c8698',
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#052e5e',
  },
  // Title container
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },

  // Plan info title
  planInfoTitle: {
    fontSize: 10,
    fontWeight: '600',
    color: '#333',
    marginRight: 8,
  },

  // Tooltip styles
  toolTipOpen: {
    position: 'relative',
    zIndex: 1000,
  },
  tipOpenContent: {
    position: 'absolute',
    top: -10,
    left: 0,
    backgroundColor: '#333',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 4,
    minWidth: 150,
    zIndex: 1001,
  },
  tipContentFlex: {
    flexDirection: 'column',
  },
  itemsContent: {
    fontSize: 12,
    color: '#ffffff',
    lineHeight: 16,
    marginBottom: 2,
  },
  starredText: {
    fontStyle: 'italic',
    fontWeight: 'bold',
  },

  // Plan info subtitle
  planInfoSub: {
    fontSize: 13,
    color: '#666',
    marginBottom: 4,
  },

  // Text truncation
  txtTruncate1: {
    fontSize: 13,
    color: '#666',
  },

  // USD badge
  usdBadge: {
    fontSize: 11,
    color: '#28a745',
    backgroundColor: '#d4edda',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 3,
    marginTop: 2,
    alignSelf: 'flex-start',
  },

  // Risk type badge
  rskTypBdg: {
    backgroundColor: '#fff3cd',
    color: '#856404',
  },

  // AED section
  aedSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  aedTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginRight: 8,
  },
  aedYearBadge: {
    fontSize: 11,
    color: '#ffffff',
    backgroundColor: '#007bff',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 3,
  },

  // Alignment classes
  alignLeft: {
    textAlign: 'left',
  },
  alignCenter: {
    textAlign: 'center',
  },
  alignRight: {
    textAlign: 'right',
  },

  // Truncation classes
  truncateUnset: {
    // No truncation
  },
  truncateSet: {
    // Truncation applied
  },

  // Size variants
  small: {
    fontSize: 12,
  },
  medium: {
    fontSize: 14,
  },
  large: {
    fontSize: 16,
  },

  // Color variants
  primary: {
    color: '#007bff',
  },
  secondary: {
    color: '#6c757d',
  },
  success: {
    color: '#28a745',
  },
  danger: {
    color: '#dc3545',
  },
  warning: {
    color: '#ffc107',
  },
  info: {
    color: '#17a2b8',
  },
  light: {
    color: '#f8f9fa',
  },
  dark: {
    color: '#343a40',
  },

  // Weight variants
  lightWeight: {
    fontWeight: '300',
  },
  normalWeight: {
    fontWeight: '400',
  },
  mediumWeight: {
    fontWeight: '500',
  },
  boldWeight: {
    fontWeight: '600',
  },
  heavyWeight: {
    fontWeight: '700',
  },

  // Spacing variants
  marginSmall: {
    marginVertical: 2,
  },
  marginMedium: {
    marginVertical: 4,
  },
  marginLarge: {
    marginVertical: 8,
  },

  paddingSmall: {
    paddingVertical: 2,
    paddingHorizontal: 4,
  },
  paddingMedium: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  paddingLarge: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },

  // InvestmentQuoteCard specific styles
  'investment-quote-card': {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  'investment-quote-cardLabel': {
    fontSize: 12,
    fontWeight: '400',
    color: '#666',
    marginBottom: 4,
  },
  'investment-quote-card-price-section': {
    flexDirection: 'column',
    alignItems: 'flex-end',
    marginTop: 4,
    marginBottom: 4,
  },
  'investment-quote-cardValue': {
    fontSize: 16,
    fontWeight: '600',
    color: '#28a745',
    marginTop: 2,
  },
  'investment-quote-cardAedSection': {
    flexDirection: 'column',
    alignItems: 'flex-start',
    marginTop: 4,
  },
  'investment-quote-cardAedTitle': {
    fontSize: 16,
    fontWeight: '600',
    color: '#052e5e',
    marginBottom: 4,
  },
  'investment-quote-cardUsdBadge': {
    fontSize: 11,
    color: '#666',
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginTop: 4,
    alignSelf: 'flex-start',
  },
  'investment-quote-card-price-sectionUsdBadge': {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  'investment-quote-card-price-sectionUsdBadgeText': {
    fontSize: 11,
    color: '#666',
  },

  // Health Quote Card specific styles
  'health-quote-metric': {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    // marginVertical: 8,
    // paddingVertical: 4,
  },
  'health-quote-metricLabel': {
    fontSize: 12,
    fontWeight: '400',
    // color: '#666666',
    flexShrink: 1,
  },
  'health-quote-metricValue': {
    fontSize: 12,
    fontWeight: '600',
    // color: '#1976d2',
    textAlign: 'right',
    flexShrink: 0,
    marginLeft: 8,
  },
});

export default styles;
