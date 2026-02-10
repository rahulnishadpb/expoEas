import {View, Text, TouchableOpacity, Image} from 'react-native';
import React from 'react';
import { useMemo } from 'react';
import createStyles from './style';
const Upload = ({
  label = 'Upload',
  from = 'form',
  isError = false,
  errorMsg = '',
  uploadDocumentsHandler = () => {},
}) => {
  const style = useMemo(() => createStyles(), []);
  return (
    <View>
      <TouchableOpacity
        style={style.signDigitalButton}
        onPress={() => {
          uploadDocumentsHandler(from);
        }}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Image
            style={style.signDigitalIcon}
            resizeMode="contain"
            source={require('../../../../assets/v2/upload.png')}
          />
          <Text style={style.text1}>{label}</Text>
        </View>
      </TouchableOpacity>
      {isError && (
        <View style={{marginHorizontal: '2.5%'}}>
          <Text style={[style.errMsg, {fontSize: 12, textAlign: 'left'}]}>
            {errorMsg}
          </Text>
        </View>
      )}
    </View>
  );
};

export default Upload;
