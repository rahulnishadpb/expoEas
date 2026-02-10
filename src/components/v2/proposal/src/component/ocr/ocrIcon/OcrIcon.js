import React, { useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import { scrollingStatus } from '../../../lib/utils';
import ViewOcrPopup from './ViewOcr/ViewOcrPopup';
import IconUploaded from '../../../assets/imagesComponent/iconUploaded';
import createStyles from './style';

function OcrIcon(props) {
  const [ocrPopup, setOcrPopup] = useState(false);
  const styles = createStyles();

  function handleOcrPopup() {
    scrollingStatus(!ocrPopup);
    setOcrPopup(!ocrPopup);
  }

  return (
    <View>
      <TouchableOpacity style={styles.ocrIcon} onPress={handleOcrPopup}>
        <IconUploaded />
      </TouchableOpacity>
      {ocrPopup && (
        <ViewOcrPopup
          {...props}
          handleClose={handleOcrPopup}
        />
      )}
    </View>
  );
}

export default OcrIcon;
