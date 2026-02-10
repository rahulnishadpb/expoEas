import {StyleSheet} from 'react-native';
import getColors from '../../../../../../../utilities/Color';

const createStyles = ()=>{
  const Colors = getColors();

  return StyleSheet.create({
     overlay: {
    flex: 1,
    backgroundColor: '#000000aa',
    justifyContent: 'center'
  },
  modalContainer: {
    margin: 20,
    backgroundColor: Colors.WHITE,
    padding: 15,
    borderRadius: 10,
    maxHeight: '60%',
  },
  closeBtn: {
    position: 'absolute',
    right: 10,
    width: 40,
    height: 40,
    backgroundColor: Colors.GRAY,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center'
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color:Colors.BLACK
  },
  addButton: {
    backgroundColor: Colors.BLUE1,
    padding: 10,
    borderRadius: 5,
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  addButtonText: {
    color: Colors.WHITE,
  },
  docList: {
    paddingBottom: 20,
  },
  docItem: {
    padding: 10,
    marginVertical: 6,
    borderColor: Colors.BORDER_LIGHT,
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: Colors.BG_LIGHT,
  },
  fileLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  fileName: {
    fontSize: 14,
    flex: 1,
    color:Colors.BLACK,
  },
  checkIcon: {
    width: 20,
    height: 20,
    marginLeft: 10,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  viewBtn: {
    color: Colors.BLUE1,
  },
  removeBtn: {
    color: Colors.RED,
  },
  viewerContainer: {
    width:'50%',
    height: '50%',
    backgroundColor: Colors.BG_LIGHT,
    alignItems: 'center',
    justifyContent: 'center'
  },
  closeViewerBtn: {
    padding: 10,
    marginTop: 100,
    backgroundColor: Colors.BLACK,
  },
  closeText: {
    color: Colors.WHITE,
    textAlign: 'center',
  },
  viewerOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  viewerModal: {
    width: '90%',
    height: '60%',
    backgroundColor: Colors.WHITE,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: Colors.BLACK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  
  viewerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: Colors.BG_LIGHT,
    borderBottomWidth: 1,
    borderColor: Colors.BORDER_LIGHT,
  },
  
  viewerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.TEXT_PRIMARY,
  },
  
  viewerClose: {
    fontSize: 30,
    color: Colors.TEXT_SECONDARY,
    transform: [{ rotate: '45deg' }]
  },
  
  webviewContainer: {
    flex: 1,
  },
  webviewStyle: {
    flex: 1,
    borderRadius: 8,
  },
  });
}
export default createStyles;
