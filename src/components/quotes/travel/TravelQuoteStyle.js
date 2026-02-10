import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  travelGridCard: {
    borderRadius: 8,
    padding: 12,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.16,
    shadowRadius: 6,
    elevation: 6,
    backgroundColor: '#FFFFFF',
    position: 'relative',
  },
  gradientOverlay: {
    position: 'absolute',
    borderRadius: 8,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 0,
  },
  contentContainer: {
    position: 'relative',
    zIndex: 1,
    // overflow: 'hidden',
    borderRadius: 8,
  },
  productId2: {
    // Additional styles for travel insurance product
  },
  ribbonBadge: {
    position: 'absolute',
    top: -12,
    right: -12,
    zIndex: 1,
  },
  badgeContainer: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  triangleBadge: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderBottomWidth: 6,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: 'transparent',
    marginLeft: 4,
  },
  logoDetailsCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  imgDetailsName: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  logoTravel: {
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e8e8e8',
    borderRadius: 5,
    flexShrink: 0,
    height: 47,
    justifyContent: 'center',
    padding: 5,
    width: 80,
    marginRight: 12,
  },
  providerLogo: {
    width: '100%',
    height: '100%',
  },
  insurerName: {
    flex: 1,
  },
  planName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#052e5e',
    marginBottom: 4,
  },
  providerName: {
    fontSize: 11,
    color: '#666',
    fontWeight: '400',
  },
  compareWrapper: {
    // Styles for compare wrapper
  },
  travelButtonsPremium: {
    // marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e8e8e8',
  },
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  premiumContainer: {
    flex: 1,
    marginRight: 12,
  },
  premiumDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  premiumLabel: {
    fontSize: 12,
    color: '#666',
    fontWeight: '400',
    marginRight: 8,
  },
  premiumValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#052e5e',
  },
  buttonContainer: {
    flex: 1,
  },
});

export default styles;

