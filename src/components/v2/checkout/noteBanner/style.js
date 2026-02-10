import {StyleSheet} from 'react-native';
import {margin, padding} from '../../../../utilities/Style';
import getColors from '../../../../utilities/Color';

const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
  noteContainer: {
    backgroundColor: Colors.YELLOW_SHADE,
    borderRadius: 7,
    ...margin('8%', '1.5%', '0%', '1.5%'),
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '95%',
  },
  titleText:{
    color: Colors.YELLOW_TEXT1,
    fontSize: 14,
    fontWeight: '600',
    margin: '2.5%',
  },
  notetextContainer: {
    ...margin('2.5%', '1.5%', '2.5%', '1.5%'),
    ...padding('2%'),
    color: Colors.DARK_BLUE,
    fontSize: 12,
    width: '91%',
  },
  healthConditionContainer: {
    flexDirection: 'row',
    width: '95%',
    flexWrap: 'wrap',
    paddingVertical: '2.5%',
    marginVertical: '2.5%',
    borderRadius: 10,
    backgroundColor: '#ffeccb',
  },
  healthConditionMainContainer: {
    borderWidth: 1,
    borderColor: '#f6d295',
    borderStyle: 'dashed',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  insurerPartnerBannerContainer: {
    width: '100%',
    borderColor: '#68d8b2',
    borderWidth: 1,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.PAYMENT_GREEN,
    paddingHorizontal: '5%',
    paddingVertical: '2.5%',
  },
  insurerPartnerText: {color: '#00875a', fontWeight: '600'},
  halfmodalMainSection: {
    maxHeight: '75%',
    width: '94%',
    borderColor: Colors.GRAY,
    borderRadius: 10,
    borderWidth: 1,
    marginVertical: '40%',
    marginHorizontal: '3%',
    backgroundColor: Colors.WHITE,
    justifyContent: 'center',
  },
  halfmodalCloseIcon: {
    height: 35,
    width: 35,
    position: 'absolute',
    top: 120,
    right: 10,
  },
  insurerPartnerText2: {
    fontWeight: '600',
     color: Colors.V2_Text,
      fontSize: 15
    },
  blockReasonContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.PAYMENT_GREEN,
    padding: '2.5%',
    flexDirection: 'row',
  },
});
}
export default createStyles;