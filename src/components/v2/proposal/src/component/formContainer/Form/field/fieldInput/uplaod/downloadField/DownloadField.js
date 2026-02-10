import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import UploadIco from '../../../../../../../assets/images/icon-upload.svg';
import styles from './style';

function DownloadUi({ field, downloadUrl }) {
  const { label, attributes } = field;
  
  return (
    <TouchableOpacity 
      style={styles.downloadField} 
      onPress={() => downloadUrl(attributes.downloadUrl)}
      activeOpacity={0.7}
    >
      <View style={styles.downloadInner}>
        <View style={styles.labelContainer}>
          <Text style={styles.labelDownload}>
            <Text style={styles.labelStrong}>{`Download ${label}`}</Text>
          </Text>
        </View>
        <Image 
          style={styles.uploadIcon} 
          source={UploadIco} 
          resizeMode="contain"
        />
      </View>
    </TouchableOpacity>
  );
}

export default DownloadUi;
