import { StyleSheet } from 'react-native';
import getColors from '../../../utilities/Color.js';

const Colors = getColors();

export const styles = StyleSheet.create({

  // NEW STYLES FOR REDESIGNED HEADER
  newHeaderContainer: {
    backgroundColor: '#ffffff',
    // borderLeftWidth: 1,
    borderLeftColor: '#666666',
    // borderRightWidth: 1,
    borderRightColor: '#666666',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    overflow: 'visible',
  },
  newHeaderContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: 16,
    paddingVertical: 2,
    overflow: 'visible',
  },
  newHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  backIcon: {
fontSize: 20,
color: Colors.TEXT_PRIMARY,
  },
  newHeaderTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.TEXT_PRIMARY,
  },
  newLinkButton: {
    width: 28,
    height: 28,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#3b82f6', // Blue border
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  newLinkIcon: {
    fontSize: 16,
    color: '#3b82f6',
  },
  newHeaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  newEditButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  newEditIcon: {
    fontSize: 16,
    color: '#3b82f6',
  },
  newEditText: {
    fontSize: 14,
    color: '#1e3a8a',
    fontWeight: '500',
  },
  newSeparator: {
    width: 1,
    height: 20,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 4,
  },
  newFilterButton: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#0065ff',
    borderRadius: 8,
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 9,
    paddingVertical: 5,
    position: 'relative',
    minWidth: 32,
    minHeight: 32,
  },
  // newFilterIcon: {
  //   fontSize: 12,
  //   color: '#0065ff',
  //   fontWeight: '600',
  // },
  newBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#0065ff',
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  newBadgeText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '600',
  },
  newCallButton: {
    // Container for TalkExpert component - no specific styling needed
    // TalkExpert has its own styling
  },
  newDarkModeButton: {
    width: 32,
    height: 32,
    borderRadius: 6,
    backgroundColor: '#1e3a8a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  newDarkModeIcon: {
    fontSize: 16,
    color: '#ffffff',
  },
  blockBottom: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingTop: 16,
  },
});
