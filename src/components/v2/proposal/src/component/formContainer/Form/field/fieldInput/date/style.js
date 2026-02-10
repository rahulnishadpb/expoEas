import { StyleSheet } from 'react-native';
import getColors from '../../../../../../../../../../utilities/Color';
import { padding } from '../../../../../../../../../../utilities/Style';

const createStyles = () => {
  const Colors = getColors();

  return StyleSheet.create({
    container: {
      position: 'relative',
    },
    buttonOuter: {
      height: 55,
      fontSize: 16,
      paddingLeft: 25,
      justifyContent: 'center',
      fontWeight: 'normal',
      borderRadius: 6,
      borderWidth: 1,
      borderColor: Colors.Border_Gray,
    },
    buttonText: {
      fontSize: 16,
    },
    calOuter: {
      // marginTop: 15,
      // marginBottom: 10,
    },
    calOuterDisabled: {
      backgroundColor: Colors.DISABLE_GRAY,
      borderRadius: 6,
    },
    validInput: {
      backgroundColor: Colors.GREEN,
      height: 100,
    },
    upldFloting: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      position: 'absolute',
      gap: 5,
      top: 28,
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
    inpLabel: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      backgroundColor: Colors.RED,
    },
    formattedText: {
      color: Colors.BLACK,
      marginLeft: -5,
    },
    selectDateText: {
      color: Colors.GRAY1,
    },
    calTouch: {
      position: 'relative',
    },
    ageBadge: {
      backgroundColor: Colors.GRAY13,
      paddingHorizontal: 5,
      paddingVertical: 2,
      borderRadius: 5,
      position: 'absolute',
      right: 10,
      top: 18,
    },
    ageBadgeText: {
      color: Colors.DARK_BLUE,
      fontSize: 12,
    },
    uplopadAdd: {
      position: 'absolute',
      right: 12,
      top: 30,
    },
    inpTextVal: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 5,
      color: Colors.BLACK,
    },
    floatLbl: {
      backgroundColor: Colors.WHITE,
      ...padding('0%', '4%'),
      position: 'absolute',
      top: -40,
    },
    dateInputWrapper: {
      fontSize: 16,
      paddingLeft: 25,
      justifyContent: 'center',
      fontWeight: 'normal',
      borderRadius: 6,
      borderWidth: 0.8,
      borderColor: Colors.Border_Gray,
    },
    dateInputBox: {
      height: 55,
      alignItems: 'start',
      justifyContent: 'center',
    },
    calendarContainer: {
      backgroundColor: Colors.CALENDAR_BACKGROUND,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: Colors.CALENDAR_BORDER,
      shadowColor: Colors.BLACK,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 10,
    },
    errorContainer: {
      marginTop: 5,
    },
    dayButton: {
      width: 40,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 20,
    },
    dayButtonDisabled: {
      opacity: 0.3,
    },
    dayText: {
      textAlign: 'center',
      fontSize: 16,
    },
    oldValueContainer: {
      flexDirection: 'row',
      gap: 10,
      marginTop: 8,
    },
    oldValueLabel: {
      color: Colors.TEXT_PRIMARY,
    },
    oldValueText: {
      color: Colors.BLUE1,
      textDecorationStyle: 'solid',
      textDecorationLine: 'underline',
    },
  });
};
export default createStyles;

