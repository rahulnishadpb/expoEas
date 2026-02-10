import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  // Main partner card container
  cardPartner: {
    // backgroundColor: 'blue',
    // gap: 10,
    // borderRadius: 8,
    // padding: 12,
    marginVertical: 8,
    // elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },

  // Partner list container
  cardPartnerUl: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 10,
    justifyContent: 'flex-start',
  },

  // Individual partner item
  cardPartnerUlItems: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 6,
    // marginRight: 8,
    // marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },

  // Partner icon
  partnerIcon: {
    width: 20,
    height: 20,
    marginRight: 6,
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
  },

  // Icon box for certificate placeholders
  // partnerIconBox: {
  //   width: 40,
  //   height: 40,
  //   backgroundColor: '#007bff',
  //   borderRadius: 8,
  //   justifyContent: 'center',
  //   alignItems: 'center',
  //   marginRight: 8,
  // },

  // Text inside icon box
  partnerIconText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  // Partner text
  partnerText: {
    fontSize: 12,
    color: '#495057',
    fontWeight: '500',
  },

  // Partner type variants
  'preferred-partner': {
    backgroundColor: '#d4edda',
    borderColor: '#c3e6cb',
  },
  'preferred-partner-text': {
    color: '#155724',
  },

  'certified-partner': {
    backgroundColor: '#d1ecf1',
    borderColor: '#bee5eb',
  },
  'certified-partner-text': {
    color: '#0c5460',
  },

  'trusted-partner': {
    backgroundColor: '#fff3cd',
    borderColor: '#ffeaa7',
  },
  'trusted-partner-text': {
    color: '#856404',
  },

  'verified-partner': {
    backgroundColor: '#e2e3f1',
    borderColor: '#d1d3e2',
  },
  'verified-partner-text': {
    color: '#4a4a6a',
  },

  'premium-partner': {
    backgroundColor: '#f8d7da',
    borderColor: '#f5c6cb',
  },
  'premium-partner-text': {
    color: '#721c24',
  },

  // Size variants
  small: {
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  smallIcon: {
    width: 12,
    height: 12,
  },
  smallText: {
    fontSize: 10,
  },

  medium: {
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  mediumIcon: {
    width: 16,
    height: 16,
  },
  mediumText: {
    fontSize: 12,
  },

  large: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  largeIcon: {
    width: 20,
    height: 20,
  },
  largeText: {
    fontSize: 14,
  },

  // Layout variants
  horizontal: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  vertical: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },

  // Spacing variants
  compact: {
    marginRight: 4,
    marginBottom: 4,
  },

  spaced: {
    marginRight: 12,
    marginBottom: 12,
  },

  // State variants
  active: {
    backgroundColor: '#007bff',
    borderColor: '#007bff',
  },
  activeText: {
    color: '#ffffff',
  },

  inactive: {
    backgroundColor: '#f8f9fa',
    borderColor: '#dee2e6',
    opacity: 0.6,
  },
  inactiveText: {
    color: '#6c757d',
  },

  // Animation styles (for future use)
  pressable: {
    transform: [{ scale: 1 }],
  },

  pressed: {
    transform: [{ scale: 0.95 }],
    opacity: 0.8,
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
