import {StyleSheet, Platform} from 'react-native';
import getColors from '../../utilities/Color';
import AppUtils from '../../utilities/AppUtils';

const Colors = getColors();

function elevationShadowStyle(elevation) {
  return {
    elevation,
    shadowColor: 'rgba(185, 185, 185, 0.5)',
    shadowOffset: {width: 0, height: 0.5 * elevation},
    shadowOpacity: 0.5,
    shadowRadius: 0.8 * elevation,
  };
}
/**
 * Dynamic form styles applies here.
 */
export default StyleSheet.create({
  flex1: {
    flex: 1,
  },
  flex1WithBG: {
    flex: 1,
    backgroundColor: Colors.FORM_BG,
  },
  flexRow: {
    flexDirection: 'row',
  },
  rowText: {marginVertical: 8, marginHorizontal: 10},
  paddingVertical12: {
    paddingVertical: 12,
  },
  paddingVertical8: {
    paddingVertical: 8,
  },
  tableViewStyle: {
    borderWidth: 1,
    borderColor: Colors.TABLE_BLUE1,
    borderRadius: 4,
    marginTop: 12,
    marginBottom: 20,
  },
  tableHeadColor: {
    backgroundColor: Colors.BLUE7,
  },
  marginTop10: {
    marginTop: 10,
  },
  marginTop4: {
    marginTop: 4,
  },
  marginBottom8: {
    marginBottom: 8,
  },
  marginBottom10: {
    marginBottom: 10,
  },
  marginBottom5: {
    marginBottom: 5,
  },
  headerStyle: {
    position: 'absolute',
    zIndex: 10,
    top: 50,
    ...elevationShadowStyle(Platform.OS === 'ios' ? 10 : 2),
    backgroundColor: Colors.WHITE,
    borderBottomColor: Colors.LIGHT_GRAY,
    borderTopColor: Colors.LIGHT_GRAY,
    borderBottomWidth: 1,
    height: 57,
    marginVertical: 5,
  },
  headerContainerStyle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  padding10: {
    padding: 10,
  },
  headerItemStyle: {
    backgroundColor: Colors.WHITE,
  },
  headerSelectedItemStyle: {
    backgroundColor: Colors.BLUE_HEADER,
  },
  headerGeneralStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 5,
    borderRadius: 5.3,
    padding: 5,
    height: 41,
  },
  centerAlign: {
    textAlign: 'center',
  },
  paddingHorizontal16: {
    paddingHorizontal: 16,
  },
  bgWhite: {
    backgroundColor: Colors.WHITE,
  },
  marginVertical10: {
    marginVertical: 10,
  },
  justifyStart: {
    justifyContent: 'flex-start',
  },
  marginBottom20: {marginBottom: 20},
  grayBorder: {borderBottomWidth: 1, borderColor: Colors.LIGHT_GRAY2},
  padding16: {padding: 16},
  paddingTop16: {paddingTop: 16},
  linkViews: {
    backgroundColor: Colors.BLUE7,
    padding: 16,
    paddingVertical: 11,
    borderRadius: 7,
  },
  linkTextStyle: {
    color: Colors.BLUE_HEADER,
    paddingVertical: 8,
    lineHeight: 24,
  },
  featureViews: {
    borderWidth: 1,
    borderColor: Colors.LIGHT_GRAY3,
    backgroundColor: Colors.WHITE,
    borderRadius: 10,
    padding: 13,
    marginRight: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureImg: {height: 21, width: 19, resizeMode: 'contain'},
  coverImg: {
    height: 100,
    resizeMode: 'contain',
  },
  defaultView: {
    position: 'absolute',
    top: 1,
    right: 1,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    height: 46,
    backgroundColor: Colors.BLUE2,
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
  },
  bgGray: {
    paddingHorizontal: 14,
    textAlign: 'center',
    backgroundColor: Colors.BLUE2,
  },
  calculatorView: {
    borderWidth: 1,
    margin: 16,
    borderRadius: 4,
    borderColor: Colors.TABLE_BLUE1,
    backgroundColor: Colors.WHITE,
  },
  calInnerView1: {
    backgroundColor: Colors.WHITE,
    paddingTop: 8,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    borderBottomWidth: 1,
    borderBottomColor: Colors.TABLE_BLUE1,
    marginBottom: 0,
  },
  calInnerView2: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  marginBottom16: {
    marginBottom: 16,
  },
  slider: {marginHorizontal: -5, marginTop: 8},
  typeView: {
    flexDirection: 'row',
    marginLeft: 10,
    borderWidth: 1,
    borderColor: Colors.BLUE2,
    borderRadius: 4,
  },
  typeItem: {
    overflow: 'hidden',
    paddingHorizontal: 5,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  formBg1: {
    backgroundColor: Colors.FORM_BG1,
  },
  priceView: {
    flexDirection: 'row',
    borderLeftWidth: 2,
    justifyContent: 'center',
    paddingHorizontal: 18,
    borderLeftColor: Colors.BLUE_HEADER,
    paddingVertical: 8,
  },
  marginTop16: {
    marginTop: 16,
  },
  totalPrice: {
    backgroundColor: Colors.WHITE,
    borderWidth: 1,
    margin: 16,
    borderRadius: 4,
    borderColor: Colors.TABLE_BLUE1,
    padding: 12,
    width: AppUtils.getWidth() * 0.7,
  },
  colorGray8: {
    color: Colors.GRAY8,
  },
  carouselView: {
    zIndex: 1,
    backgroundColor: 'transparent',
    position: 'absolute',
    top: 19,
    bottom: 9,
    left: 0,
    right: 0,
  },
  sectionTop: {
    marginTop: 27,
    marginBottom: 9,
  },
  radioItem: {
    padding: 10,
    marginHorizontal: 10,
    marginVertical: 4,
    borderRadius: 20,
  },
  monthYear: {flexDirection: 'row', paddingHorizontal: 8, paddingBottom: 12},
  monthYearInfo: {padding: 0, paddingHorizontal: 3},
  healthItem: {
    borderRadius: 3,
    marginVertical: 10,
    width: 165,
  },
  healthItemTextStyle: {
    textAlign: 'center',
  },
  line: {height: 1, flex: 1, backgroundColor: Colors.GRAY_LINE2},
  lineView: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  lineChildView: {
    flexDirection: 'row',
    marginVertical: 20,
    alignItems: 'center',
    width: 0.7 * AppUtils.getWidth(),
  },
  orText: {color: Colors.GRAY_TEXT, marginHorizontal: 15},
  underLineText: {color: Colors.BLUE21, textDecorationLine: 'underline'},
  newRadioItem: {
    borderWidth: 1,
    borderRadius: 3,
    marginVertical: 10,
    width: 165,
  },
  alignCenter: {alignSelf: 'center'},
  paddingVertical16: {
    paddingVertical: 16,
  },
  alignItemCenter: {alignItems: 'center'},
  dropdownContainer: {height: 48, marginLeft: 16},
  error: {color: 'rgb(213, 0, 0)', marginHorizontal: 16, marginTop: 8},
});
