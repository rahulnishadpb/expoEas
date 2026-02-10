import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  actionBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    // paddingVertical: 16,
    // backgroundColor: 'red',
    // borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    // minHeight: 70,
    width: '100%',
    marginBottom: 10,
  },

  // Plan Details Button
  planDetailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1667f80f',
    borderWidth: 1,
    borderColor: '#0e62f90f',
    borderRadius: 6,
    paddingHorizontal: 5,
    paddingVertical: 5,
    // minWidth: 100,
    flexShrink: 0,
  },
  planDetailsText: {
    color: '#0065ff',
    fontSize: 10,
    fontWeight: '500',
    lineHeight: 11,
    marginRight: 6,
  },
  chevronIcon: {
    color: '#0065ff',
    fontSize: 12,
    fontWeight: '600',
  },

  // Compare Section
  compareSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 8,
    // paddingHorizontal: 12,
    // minWidth: 120,
    // Debug: temporary background to see the section
    // backgroundColor: '#f0f0f0',
  },
  checkboxCircle: {
    width: 13,
    height: 13,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#d1d5db',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  checkboxCircleSelected: {
    borderColor: '#0065ff',
    backgroundColor: '#0065ff',
  },
  checkboxInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ffffff',
  },
  compareText: {
    color: '#0065ff',
    fontSize: 10,
    fontWeight: '500',
    marginLeft: 0,
    flexShrink: 0,
    flexWrap: 'nowrap',
  },

  // Price Container
  priceContainer: {
    backgroundColor: '#f9491f',
    borderRadius: 5,
    paddingHorizontal: 12,
    paddingVertical: 10,
    // minWidth: 120,
    alignItems: 'center',
    flexShrink: 0,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  priceText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '700',
    textAlign: 'center',
  },
});

export default styles;
