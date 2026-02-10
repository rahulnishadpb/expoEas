import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const isTablet = width >= 768;

const styles = StyleSheet.create({
  // Main card container
  cardMain: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginVertical: 8,
    marginHorizontal: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  termCardMiddleSectionLeft: {
    gap: 10,
  },
  cardInner: {
    // padding: 16,
  },

  // Header badges section
  headerBadges: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    // marginBottom: 16,
    position: 'relative',
    zIndex: 10,
  },
  instantIssuanceBadge: {
    backgroundColor: '#3e6d9c', // Dark blue matching your CSS
    // borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderBottomRightRadius: 6,
    position: 'absolute',
    top: -10,
    left: -10,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    // Box shadow properties for React Native
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3, // For Android shadow
  },
  // Left triangular extension (::before equivalent)
  badgeLeftTriangle: {
    position: 'absolute',
    left: -0,
    bottom: -4,
    width: 0,
    height: 0,
    borderTopWidth: 6,
    borderTopColor: '#3e6d9c',
    borderLeftWidth: 4,
    borderLeftColor: 'transparent',
    borderRightWidth: 6,
    borderRightColor: 'transparent',
    transform: [{ rotate: '-145deg' }],
  },
  // Right triangular extension (::after equivalent)
  badgeRightTriangle: {
    position: 'absolute',
    right: -4,
    top: 2,
    width: 0,
    height: 0,
    borderTopWidth: 6,
    borderTopColor: '#3e6d9c',
    borderLeftWidth: 4,
    borderLeftColor: 'transparent',
    borderRightWidth: 6,
    borderRightColor: 'transparent',
    transform: [{ rotate: '-182deg' }],
    zIndex: -1,
  },
  globalInsuranceBadge: {
    // backgroundColor: '#d0f0ed', // Light green background
    // paddingHorizontal: 12,
    // paddingVertical: 6,
    // borderRadius: 6,
    // position: 'relative',
    // alignSelf: 'flex-start',
    marginLeft: 'auto',
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },

  // Badge section
  badgeSectionTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  badgeBlock2: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    flex: 1,
  },
  badgeTopTerm: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
  },
  integrationBadge: {
    backgroundColor: '#d0f0ed',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    // marginLeft: 8,
    alignSelf: 'center',
  },
  integrationText: {
    color: '#005248',
    fontSize: 9,
    fontWeight: '500',
  },

  // Main content section
  mainContentSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    // marginBottom: 20,
    paddingVertical: 8,
  },
  companyInfoSection: {
    flex: 0.3,
    alignItems: 'center',
    // marginRight: 16,
  },
  planLogo: {
    alignItems: 'center',
    width: '100%',
    marginBottom: 8,
  },
  planNameText: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 8,
    textAlign: 'center',
    fontWeight: '500',
  },
  keyMetricsSection: {
    flex: 0.7,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  metricItem: {
    width: '32%',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  metricLabel: {
    fontSize: 10,
    color: '#9ca3af',
    marginBottom: 4,
    fontWeight: '500',
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1f2937',
  },

  // Save upto section
  saveUptoMob: {
    marginBottom: 16,
  },

  // Middle section
  termCardMiddleSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    borderBottomColor: '#e5e7eb',
    width: '100%',
    gap: 10,
    paddingBottom: 12,

  },
  sectionKeyFeature: {
    marginBottom: 8,
  },
  containerTermAdd: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  termCardActionMobile: {
    alignItems: 'center',
    marginTop: 16,
  },
  termCardActionInner: {
    minWidth: 120,
  },

  // Bottom section
  termCardBottomSection: {
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    // paddingTop: 5,
    flexDirection: 'column',
    paddingHorizontal: 12,
    // marginTop: 8,
  },
  termCardBottomSectionWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 5,
    // backgroundColor: 'red',
  },
  termCardBottomLeft: {
    marginBottom: 0,
    // flex: isTablet ? 0.6 : 1,
    // marginBottom: isTablet ? 0 : 16,
  },
  termCardBottomRight: {
    // flex: isTablet ? 0.4 : 1,
    // alignItems: isTablet ? 'flex-end' : 'center',
  },
});

export default styles;
