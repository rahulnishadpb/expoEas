import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // Main container
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingTop: 0, // Remove any top padding
  },
  
  // Scroll content
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20, // Add bottom padding for better scrolling
  },
  
  // Card spacing
  cardSpacing: {
    marginBottom: 8, // Reduce bottom margin
    paddingHorizontal: 0, // Remove horizontal padding
  },
  
  // No search results
  noSearch: {
    width: '100%',
    paddingHorizontal: 16,
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  noQuotesText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  
  // Error container
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8f9fa',
  },
  
  errorText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  
  // Quote card styles
  quoteCard: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  
  // Banner styles
  bannerContainer: {
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  
  // Separator styles
  separatorContainer: {
    paddingHorizontal: 16,
    marginVertical: 8,
  },
  
  separatorText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  
  // FAQ styles
  faqContainer: {
    backgroundColor: '#ffffff',
    margin: 16,
    borderRadius: 8,
    padding: 16,
  },
  
  // Cross sell banner
  crossSellContainer: {
    margin: 16,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
  },
  
  // Term banner
  termBannerContainer: {
    margin: 16,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
  },
  
  // Claims banner
  claimsBannerContainer: {
    margin: 16,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
  },
  
  // Chassis details
  chassisDetailsContainer: {
    margin: 16,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
  },
  
  // Image banner
  imageBannerContainer: {
    margin: 16,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    overflow: 'hidden',
  },
  
  // Exclusion plans
  exclusionPlansContainer: {
    margin: 16,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
  },
  
  exclusionText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
});
