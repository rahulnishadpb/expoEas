import {Platform, StyleSheet} from 'react-native';
import {
  generateBoxTopShadowStyle,
  margin,
  padding,
} from '../../../utilities/Style';
import getColors from '../../../utilities/Color';


const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.WHITE,
    ...padding('1.5%'),
  },
  policyScreenContainer:{
    backgroundColor: Colors.WHITE,
    paddingBottom: 20,
    flexGrow: 1,
  },
  // New header styles
  headerContainer: {
    backgroundColor: '#0065ff',
    paddingTop: 20,
    paddingBottom: 30,
    paddingHorizontal: 20,
    position: 'relative',
    overflow: 'hidden',
    // zIndex: 10,
  },
  headerContent: {
    zIndex: 2,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color:'white',
    opacity: 0.9,
  },
  gridPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#052f5f',
    opacity: 0.1,
    // Grid pattern would be implemented with a background image or SVG
  },
  // New tab styles
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.WHITE,
    paddingHorizontal: 20,
    paddingTop: 5,
    paddingBottom: 5,
    position: 'relative',
    zIndex: 9,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    position: 'relative',
  },
  activeTab: {
    // Active tab styling
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#9ca3af',
    marginRight: 8,
  },
  activeTabText: {
    color: '#0065ff',
  },
  badge: {
    backgroundColor: '#e5e7eb',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    minWidth: 20,
    alignItems: 'center',
  },
  activeBadge: {
    backgroundColor: '#0065ff',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6b7280',
  },
  activeBadgeText: {
    color: 'white',
  },
  activeTabUnderline: {
    position: 'absolute',
    bottom: 0,
    left: -20,
    right: -20,
    height: 2,
    backgroundColor: '#0065ff',
  },
  inactiveTabUnderline: {
    position: 'absolute',
    bottom: 0,
    left: -20,
    right: -20,
    height: 2,
    backgroundColor: '#d1d5db',
  },
  titleSection: {
    ...margin('5%', '1.5%', '0%', '1.5%'),
  },
  policyActiveButton: {
    width: '50%',
    backgroundColor: Colors.BLUE1,
    alignItems: 'center',
    borderRadius: 6,
    borderWidth: 0,
    borderRightWidth: 0,
  },
  policyInActiveButton: {
    width: '50%',
    backgroundColor: Colors.WHITE,
    borderRadius: 6,
    alignItems: 'center',
  },
  activeAndInactiveButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    borderColor: Colors.GRAY1,
    borderWidth: 0.5,
    borderRadius: 6,
    width: '92%',
    alignItems: 'center',
    ...margin('2.5%', '4%'),
  },
  activeButtonText: {
    alignItems: 'center',
    color: Colors.WHITE,
    fontsize: 15,
    fontWeight: '600',
    justifyContent: 'center',
    paddingVertical: '5%',
  },
  inActiveButtonText: {
    alignItems: 'center',
    color: Colors.V2_Text,
    fontsize: 15,
    fontWeight: '600',
    justifyContent: 'center',
    paddingVertical: '5%',
  },
  myPoliciesTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.V2_Text,
    ...margin('1.5%', '2.5%'),
  },
  titleText: {
    color: Colors.V2_Text,
    fontSize: 16,
    ...margin('0.5%', '2.5%', '5%'),
  },
  insuranceCardsContainer: {
    backgroundColor: 'Gray',
    borderColor: Colors.GRAY,
    marginTop: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    ...margin('0%', '0%', '2.5%'),
  },
  text1: {
    fontSize: 15,
    color: '#1f2d4d',
    fontWeight: '500',
  },
  text2: {
    fontSize: 15,
    color: '#545e76',
  },
  nopolicyText:{
    fontSize: 18,
                textAlign: 'center',
                color: Colors.V2_Text,
  },
  ...(Platform.OS === 'ios' &&
    generateBoxTopShadowStyle(2, -2, '#a9c8ff', 0.8, 5, 5, '#a9c8ff')),
  // ...{(Platform.OS === 'android') &&  (...generateBoxTopShadowStyle(2, -2, '#a9c8ff', 0.3, 5, 5, '#a9c8ff')) }
});
};
export default createStyles;