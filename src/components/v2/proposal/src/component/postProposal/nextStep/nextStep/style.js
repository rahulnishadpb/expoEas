import {StyleSheet} from 'react-native';
import getColors from '../../../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
     container: {
    padding: 16,
    paddingBottom:0,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0B2953',
    marginBottom: 12,
  },
  stepWrapper: {
    flexDirection: 'column',
    gap: 15,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap:15
  },
  icon: {
    // width: 28,
    // height: 28,
    // marginRight: 10,
    resizeMode: 'cover',
    position:'relative',
    top:10
  },
  stepText: {
    flex: 1,
    fontSize: 11,
    color: '#333',
    lineHeight: 20,
  },
  });
}
export default createStyles;
