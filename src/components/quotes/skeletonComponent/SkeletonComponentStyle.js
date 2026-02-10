import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // Main skeleton animation container
  skeletonAni: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    margin: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  
  // Top section of skeleton
  skeletonAniTop: {
    marginBottom: 16,
  },
  
  // Skeleton background color
  sklBgColor: {
    backgroundColor: '#e0e0e0',
    overflow: 'hidden',
  },
  
  // Height variations
  sklHeight: {
    height: 20,
  },
  
  sklHeight1: {
    height: 12,
  },
  
  // Width variations
  sklWidth: {
    width: '100%',
  },
  
  titleWidth: {
    width: '80%',
  },
  
  titleWidth2: {
    width: '60%',
  },
  
  buttonWidth: {
    width: 80,
    height: 32,
  },
  
  // Border radius variations
  radious1: {
    borderRadius: 4,
  },
  
  radious2: {
    borderRadius: 6,
  },
  
  // Margin bottom
  mbSpace: {
    marginBottom: 8,
  },
  
  // Flex layouts
  skeletonFlex: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  
  sklCol: {
    flex: 1,
    marginHorizontal: 4,
  },
  
  // Middle section
  skeletonAniMiddle: {
    marginTop: 8,
  },
  
  sklFlex2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  
  sklMiddle: {
    width: 40,
    height: 8,
  },
});
