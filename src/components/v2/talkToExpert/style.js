import {StyleSheet} from 'react-native';
import getColors from '../../../utilities/Color';

const Colors = getColors();

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.WHITE,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 24,
  },
  talkToExpertPageSubContainer: {
    paddingHorizontal: 16,
  },
  connectToUsContainer: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
    marginBottom: 16
  },
  connectToUs: {
    width: 140,
    height: 140,
  },
  talkToExpertPageTextContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  talkToExpertPageText1: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.V2_Text,
  },
  talkToExpertPageText1Small: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.V2_Text,
  },
  talkToExpertPageText2: {
    fontSize: 15,
    fontWeight: '400',
    color: Colors.V2_Text,
  },
  talkToExpertPageText2Small: {
    fontSize: 13,
    fontWeight: '400',
    color: Colors.V2_Text,
  },
  gradientContainer: {
    marginTop: 10,
  },
  gradientBox: {
    backgroundColor: '#E8E8E8',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
    marginTop: 16,
    padding: 10,
  },
  text: {
    color: Colors.V2_Text,
    fontSize: 14,
    fontWeight: '700',
    // paddingLeft: 16,
  },
  workingHour: {
    color: Colors.V2_Text,
    fontSize: 11,
    // marginTop: 5,
    // paddingLeft: 16,
  },
  contentContainer: {
    marginTop: 16,
  },
  contentCardContainer: {
    marginHorizontal: 16,
    marginVertical: 12,
  },
  section: {
    margin: 16,
  },
  secImg: {
    width: 24,
    height: 24,
    marginBottom: 8,
  },
  heading2: {
    fontSize: 15,
    color: Colors.V2_Text,
  },
  text4: {
    fontSize: 15,
    color: Colors.BLUE_D1,
  },
  // Connect Card Styles
  cardContainer: {
    width: '100%',
    backgroundColor: Colors.WHITE,
    borderRadius: 10,
    paddingVertical: 16,
    paddingHorizontal: 12,
    shadowColor: Colors.TALK_SHADOW,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.7,
    shadowRadius: 5,
    elevation: 3,
    borderWidth: 0.5,
    borderColor: Colors.GRAY,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardTextContainer: {
    flex: 1,
  },
  cardIcon: {
    height: 40,
    width: 40,
    marginRight: 12,
  },
  cardIconSmall: {
    height: 32,
    width: 32,
    marginRight: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.V2_Text,
  },
  cardTitleSmall: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.V2_Text,
  },
  cardSubtitle: {
    fontSize: 14,
    fontWeight: '400',
    color: Colors.LIGHT_TEXT_V2,
    marginTop: 2,
  },
  cardSubtitleSmall: {
    fontSize: 12,
    fontWeight: '400',
    color: Colors.LIGHT_TEXT_V2,
    marginTop: 2,
  },
  // Floating Button Styles
  talkToExpertMainContainer: {
    width: 150,
    height: 50,
    backgroundColor: Colors.BLUE21,
    borderColor: Colors.TALK_SHADOW,
    borderWidth: 0.5,
    position: 'absolute',
    zIndex: 1,
    bottom: 10,
    right: '5%',
    borderRadius: 27,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  talkToExpertMainContainer2: {
    width: 50,
    height: 50,
    borderWidth: 0.5,
    borderColor: Colors.TALK_SHADOW,
    backgroundColor: Colors.BLUE21,
    position: 'absolute',
    zIndex: 1,
    bottom: 10,
    right: '5%',
    borderRadius: 25,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  talkToExpertImg: {
    height: 24,
    width: 24,
    alignSelf: 'center',
  },
  talkToExpertText: {
    color: Colors.WHITE,
    width: '65%',
    height: 17,
    fontSize: 13,
    fontWeight: '500',
    marginLeft: 6,
  },
});

