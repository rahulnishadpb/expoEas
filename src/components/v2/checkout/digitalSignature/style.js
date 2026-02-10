import {StyleSheet} from 'react-native';
import getColors from '../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  selectButton: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.BLUE1,
  },
  previousImage: {width: 150, height: 100},
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  option: {
    paddingVertical: 12,
    flexDirection: 'row',
  },
  option2: {
    paddingVertical: 12,
    borderBottomWidth: 3,
    borderBottomColor: '#ccc',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  optionText: {
    fontSize: 18,
    fontWeight: '400',
    color: 'black',
  },
  optionText2: {
    fontSize: 18,
    fontWeight: '400',
    color: 'blue',
  },
  backdrop: {
    height: '70%',
    width: '100%',
    backgroundColor: Colors.BACKDROP_DARK,
    opacity: 0.9,
  },

  optionImg: {height: 20, width: 20, marginRight: '2.5%'},
  crossButtonContainer: {
    backgroundColor: 'white',
    height: 25,
    width: 25,
    borderRadius: 100,
    position: 'absolute',
    top: -25,
    right: 10,
    zIndex: 99,
    justifyContent: 'center',
    alignItems: 'center',
  },
  crossButtonText: {
    color: Colors.V2_Text,
    fontSize: 18,
    fontWeight: '700',
  },
  text1: {color: Colors.V2_Text, fontSize: 16, fontWeight: '500'},
});
}
export default createStyles;