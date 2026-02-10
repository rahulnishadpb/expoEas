import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import CameraModal from '../../../../../../modals/webCam/Camera';
import getColors from '../../../../../../../../../../../utilities/Color';
import createStyles from './style';

const CameraIcon = ({ onCapture = () => null }) => {
  const [openCamera, setOpenCamera] = useState(false);
  const Colors = getColors();
  const styles = createStyles();

  const handleImageCapture = (file) => {
    setOpenCamera(false);
    onCapture(file);
  };

  return (
    <View>
      <TouchableOpacity style={styles.iconWrapper} onPress={() => setOpenCamera(true)}>
        <MaterialIcons name="photo-camera" size={16} color={Colors.BLUE5} />
      </TouchableOpacity>

      {openCamera && (
        <CameraModal
          onClose={() => setOpenCamera(false)}
          onCapture={handleImageCapture}
        />
      )}
    </View>
    );
};

export default CameraIcon;
