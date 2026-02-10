import { StyleSheet } from 'react-native';
import getColors from '../../../../../../../../../../utilities/Color';
import { margin, padding } from '../../../../../../../../../../utilities/Style';
import ViewAdd from '../../../../../modals/viewAddModal/ViewAdd';

const createStyles = () => {
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      // marginVertical: 10,
      position: 'relative',
    },
    uploadSection: {
      // marginTop: 15,

    },
    buttonOuter: {
      height: 55,
      fontSize: 14,
      paddingLeft: 25,
      justifyContent: 'center',
      fontWeight: 'normal',
      borderRadius: 6,
      borderWidth: 0.8,
      borderColor: Colors.Border_Gray,

    },
    buttonText: {
      fontSize: 14,
    },
    validInput: {
      // backgroundColor: '#28a745'
    },
    upldFloting: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      position: 'absolute',
      gap: 5,
      top: 18,
      left: 12,

    },
    upldFileProgress: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
    },
    upldCircleProgress: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
    },
    uploadTxtValue: {
      color: Colors.BLACK,
    },
    inpLabel: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
    },
    uplopadAdd: {
      position: 'absolute',
      right: 12,
      top: 18,

    },
    inpTextVal: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      color: Colors.BLACK,
    },
    floatLbl: {
      backgroundColor: Colors.WHITE,  // Updated to variable
      ...padding('0%', '2%'),
      position: 'absolute',
      top: -30,
    },
    viewAdd: {
      color: Colors.BLUE1,
      fontWeight: 600,
    },
    warnTxt: {
      color: Colors.RED,
    },
  });
};

export default createStyles;
