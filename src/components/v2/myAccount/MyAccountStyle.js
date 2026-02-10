import {StyleSheet} from 'react-native';
import getColors from '../../../utilities/Color';

const Colors = getColors();

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.WHITE,
  },
  contentContainer: {
    paddingBottom: 20,
  },

  // Header Section
  headerSection: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: Colors.WHITE,
  },
  avatarContainer: {
    width: '35%',
  },
  userInfoContainer: {
    justifyContent: 'center',
    width: '65%',
  },
  userName: {
    fontSize: 22,
    fontWeight: '500',
    color: Colors.V2_Text,
  },
  profileLinkContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  profileLinkText: {
    fontSize: 16,
    color: Colors.BLUE_D1,
    fontWeight: '500',
  },
  profileLinkIcon: {
    width: 22,
    height: 22,
    marginLeft: 5,
    marginTop: 2,
  },

  // User Details Section
  userDetailsSection: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  detailIcon: {
    width: 30,
    height: 30,
    marginRight: 23,
  },
  detailText: {
    color: Colors.V2_Text,
    fontSize: 16,
    fontWeight: '500',
  },

  // Menu Section
  menuSection: {
    paddingHorizontal: 20,
    marginTop: 10,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.GRAY,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIcon: {
    width: 30,
    height: 30,
  },
  menuTextContainer: {
    flex: 1,
    marginLeft: 12,
  },
  menuLabel: {
    color: Colors.V2_Text,
    fontSize: 16,
    fontWeight: '500',
  },
  menuDescription: {
    color: Colors.GRAY11,
    fontSize: 13,
    fontWeight: '500',
    marginTop: 2,
  },
  menuArrow: {
    width: 22,
    height: 22,
  },

  // Logout Button
  logoutItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  logoutIcon: {
    width: 30,
    height: 30,
    marginRight: 12,
  },
  logoutLabel: {
    color: Colors.RED1,
    fontSize: 16,
    fontWeight: '500',
  },

  // Footer Section
  footerSection: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
    backgroundColor: Colors.WHITE,
  },
  footerText: {
    color: Colors.V2_Text,
    fontSize: 12,
    fontWeight: '500',
    paddingVertical: 10,
  },
  envText: {
    color: Colors.WHITE,
    fontSize: 12,
    fontWeight: '600',
    backgroundColor: Colors.LIGHTEST_BLUE,
  },

  // Skeleton Loading
  skeletonContainer: {
    padding: 20,
  },
  skeletonHeader: {
    flexDirection: 'row',
  },
  skeletonAvatar: {
    width: '35%',
  },
  skeletonInfo: {
    width: '65%',
    justifyContent: 'center',
  },
});

