import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  // Main container
  container: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },

  // Logo container
  logoPlanSrc: {
    width: 80,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    backgroundColor: '#ffffff',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#dee2e6',
  },

  // Logo image
  logoImage: {
    width: '100%',
    height: '100%',
    maxWidth: 70,
    maxHeight: 50,
  },

  // Plan logo title
  planLogoTitle: {
    fontSize: 10,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    // lineHeight: 18,
  },

  // Size variants
  small: {
    width: 60,
    height: 45,
  },
  smallImage: {
    maxWidth: 50,
    maxHeight: 35,
  },
  smallTitle: {
    fontSize: 12,
  },

  medium: {
    width: 80,
    height: 60,
  },
  mediumImage: {
    maxWidth: 70,
    maxHeight: 50,
  },
  mediumTitle: {
    fontSize: 14,
  },

  large: {
    width: 100,
    height: 75,
  },
  largeImage: {
    maxWidth: 90,
    maxHeight: 65,
  },
  largeTitle: {
    fontSize: 16,
  },

  // Alignment variants
  alignLeft: {
    alignItems: 'flex-start',
  },
  alignCenter: {
    alignItems: 'center',
  },
  alignRight: {
    alignItems: 'flex-end',
  },

  // Layout variants
  horizontal: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  horizontalLogo: {
    marginBottom: 0,
    marginRight: 12,
  },
  horizontalTitle: {
    textAlign: 'left',
    flex: 1,
  },

  vertical: {
    flexDirection: 'column',
    alignItems: 'center',
  },

  // Color variants
  primary: {
    backgroundColor: '#007bff',
  },
  primaryTitle: {
    color: '#ffffff',
  },

  secondary: {
    backgroundColor: '#6c757d',
  },
  secondaryTitle: {
    color: '#ffffff',
  },

  success: {
    backgroundColor: '#28a745',
  },
  successTitle: {
    color: '#ffffff',
  },

  danger: {
    backgroundColor: '#dc3545',
  },
  dangerTitle: {
    color: '#ffffff',
  },

  warning: {
    backgroundColor: '#ffc107',
  },
  warningTitle: {
    color: '#212529',
  },

  info: {
    backgroundColor: '#17a2b8',
  },
  infoTitle: {
    color: '#ffffff',
  },

  light: {
    backgroundColor: '#f8f9fa',
  },
  lightTitle: {
    color: '#212529',
  },

  dark: {
    backgroundColor: '#343a40',
  },
  darkTitle: {
    color: '#ffffff',
  },

  // Border variants
  bordered: {
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  borderPrimary: {
    borderWidth: 2,
    borderColor: '#007bff',
  },
  borderSecondary: {
    borderWidth: 2,
    borderColor: '#6c757d',
  },
  borderSuccess: {
    borderWidth: 2,
    borderColor: '#28a745',
  },
  borderDanger: {
    borderWidth: 2,
    borderColor: '#dc3545',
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

  // Text variants
  textSmall: {
    fontSize: 12,
  },
  textMedium: {
    fontSize: 14,
  },
  textLarge: {
    fontSize: 16,
  },

  textBold: {
    fontWeight: 'bold',
  },
  textNormal: {
    fontWeight: 'normal',
  },
  textLight: {
    fontWeight: '300',
  },
});

export default styles;
