import getColors from '../../../../utilities/Color';
import {generateBoxTopShadowStyle, padding} from '../../../../utilities/Style';

import { StyleSheet } from 'react-native';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  offersCard: {
    width: 170,
    height: 280,
    ...padding('20%', 0, 0, 0),
    alignItems: 'center',
  },
  offersModalImg: {height: 60, width: 100, marginRight: 5},
  offersModalText1: {
    fontSize: 24,
    fontWeight: '500',
    color:Colors.V2_Text,
    marginBottom: 5,
    marginLeft: '5%',
  },
  offersModalText2: {
    fontSize: 20,
    fontWeight: '500',
    color: Colors.V2_Text,
    marginLeft: '5%',
  },
  offersModalText3: {
    fontSize: 16,
    fontWeight: 'normal',
    color:Colors.V2_Text,
    flexWrap: 'wrap',
    marginBottom: 19,
  },
  offersModalText4: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.V2_Text,
  },
  offersModalText5: {
    fontSize: 16,
    fontWeight: 'normal',
    textAlign: 'left',
    flexWrap: 'wrap',
    width: '90%',
    color: Colors.V2_Text,
  },
  offersModalText6: {
    fontSize: 16,
    fontWeight: 'normal',
    textAlign: 'left',
    flexWrap: 'wrap',
    width: '90%',
    marginLeft: 20,
    marginTop: 5,
     color: Colors.V2_Text,
  },
  offersCardImg: {width: 120, height: 72,marginTop:10},
  offersCardText1: {
    fontSize: 16,
    fontWeight: 'normal',
     color: Colors.V2_Text,
    marginVertical: 5,
  },
  offersCardText2: {
    fontSize: 16,
    fontWeight: '500',
     color: Colors.V2_Text,
    marginVertical: 3,
  },
  offersCardText3: {
    fontSize: 18,
    fontWeight: 'bold',
     color: Colors.V2_Text,
    marginVertical: 1,
  },
  offersCardText4: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.BLUE1,
    marginVertical: 5,
  },
  halfmodalCloseIcon: {
    height: 30,
    width: 30,
    position: 'absolute',
    bottom: 5,
    right: 0,
  },
  halfmodalMainSection: {
    maxHeight: '75%',
    width: '94%',
    borderColor: Colors.GRAY,
    borderRadius: 10,
    borderWidth: 1,
    marginVertical: '40%',
    marginHorizontal: '3%',
    backgroundColor: Colors.WHITE,
  },
  offersModalLineDown: {width: 30, height: 30, marginTop: 15},
  ...generateBoxTopShadowStyle(
    2, // xOffset
    2, // yOffset
    'rgba(0, 0, 0, 0.26)', // shadowColorIos
    0.5, // shadowOpacity
    4, // shadowRadius
    4, // elevation (for Android)
    'rgba(0, 0, 0, 0.26)', // shadowColorAndroid
  ),
});
}
export default createStyles;
