import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  // Main section container
  sectionS1: {
    backgroundColor: 'transparent',
    padding: 0,
    // marginVertical: 8,
  },
  sectionS1Inner: {
    flex: 1,
  },

  // Header section
  sectionS1Flex: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginBottom: 12,
  },
  sectionS1Title: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1a1a1a',
    // flex: 1,
  },

  // Toolbox section
  sectionToolbox: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  iconBlue: {
    width: 12,
    height: 12,
    marginLeft: 8,
  },
  sectionToolboxContent: {
    position: 'absolute',
    top: -40,
    right: 0,
    backgroundColor: '#333',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    minWidth: 200,
    zIndex: 1000,
  },
  contentToolbox: {
    fontSize: 12,
    color: '#ffffff',
    lineHeight: 16,
  },

  // Right section
  sectionS1Right: {
    flex: 1,
  },

  // Strategy list
  strategyList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  strategyBadge: {
    flexDirection: 'row',
    borderRadius: 4,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    marginRight: 8,
  },
  fundNameContainer: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 10,
    paddingVertical: 6,
    justifyContent: 'center',
  },
  fundNameText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#052e5e',
  },
  percentContainer: {
    backgroundColor: '#e6ffe6',
    paddingHorizontal: 10,
    paddingVertical: 6,
    justifyContent: 'center',
  },
  percentValue: {
    fontSize: 12,
    fontWeight: '500',
    color: '#28a745',
  },

  // More button
  btnAddMore: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
  },
  btnText: {
    color: '#007bff',
    fontSize: 14,
    fontWeight: '400',
  },

});

export default styles;
