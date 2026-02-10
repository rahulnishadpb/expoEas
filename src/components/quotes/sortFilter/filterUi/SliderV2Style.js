import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  emiProgress: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginVertical: 8,
  },
  
  // Value Display Section
  valueDisplayContainer: {
    marginBottom: 20,
  },
  valueDisplayLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666666',
    marginBottom: 8,
  },
  valueDisplayBox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  valueDisplayCurrency: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    marginRight: 6,
  },
  sliderInput: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    paddingVertical: 6,
    textAlign: 'left',
  },
  
  // Range Labels
  progressTitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  rangeLabelContainer: {
    alignItems: 'flex-start',
  },
  rangeLabelRight: {
    alignItems: 'flex-end',
  },
  rangeLabelTitle: {
    fontSize: 11,
    color: '#999999',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  progressLabel: {
    fontSize: 14,
    color: '#333333',
    fontWeight: '600',
  },
  
  // Slider Section
  sliderProgMain: {
    marginVertical: 20,
  },
  sliderProgSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  
  // Buttons
  btnInn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnDisabled: {
    backgroundColor: '#E5E5E5',
  },
  
  // Slider Track Container
  sliderProgField: {
    flex: 1,
    height: 8,
    marginHorizontal: 16,
    position: 'relative',
    justifyContent: 'center',
  },
  
  // Background Track
  sliderTrack: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: '#E5E5E5',
    borderRadius: 4,
  },
  
  // Active Fill
  fillSlider: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: '#007AFF',
    borderRadius: 4,
    minWidth: 4,
  },
  
  // Slider Thumb
  sliderThumb: {
    position: 'absolute',
    top: '50%',
    width: 24,
    height: 24,
    marginLeft: -12,
    marginTop: -12,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#007AFF',
  },
  thumbInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#007AFF',
  },
  
  // Hidden Input
  fillProgress: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: -20,
    bottom: -20,
    opacity: 0,
    zIndex: 10,
  },
  
  // Step Info
  stepInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  stepInfoText: {
    fontSize: 12,
    color: '#666666',
    marginLeft: 6,
    fontWeight: '500',
  },
});
