import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import AppDeviceInfo from '../../../../utilities/deviceInfo/AppDeviceInfo';
import Configs from '../../../../api/Configs';
import Strings from '../../../../utilities/Strings';
import styles from '../MyAccountStyle';

const FooterSection = ({onAboutPress, onLegalPress}) => (
  <View style={styles.footerSection}>
    <TouchableOpacity onPress={onAboutPress}>
      <Text style={styles.footerText}>{Strings.ABOUT_TEXT}</Text>
    </TouchableOpacity>
    <TouchableOpacity onPress={onLegalPress}>
      <Text style={styles.footerText}>{Strings.LEGAL_AND_ADMIN_POLICY}</Text>
    </TouchableOpacity>
    <Text style={styles.footerText}>
      {Strings.VERSION} {AppDeviceInfo.getVersion()} (v78)
      {Configs.ENV === 'qa' && (
        <>
          <Text style={styles.footerText}> ({AppDeviceInfo.getBuildNumber()}) </Text>
          <Text style={styles.envText}> {Strings.QA}</Text>
        </>
      )}
    </Text>
  </View>
);

export default React.memo(FooterSection);

