import React, {useCallback} from 'react';
import {Text, TouchableOpacity, Alert} from 'react-native';
import CustomImage from '../../../../common/v2/fields/customImage/CustomImage';
import Icons from '../../../../utilities/IconsV2';
import Strings from '../../../../utilities/Strings';
import styles from '../MyAccountStyle';

const LogoutButton = ({onPress}) => {
  const handleLogoutPress = useCallback(() => {
    Alert.alert(
      Strings.LOG_OUT || 'Log out',
      Strings.LOGOUT_CONFIRMATION || 'Are you sure you want to logout?',
      [
        {
          text: Strings.NO || 'No',
          style: 'cancel',
        },
        {
          text: Strings.YES || 'Yes',
          style: 'destructive',
          onPress: onPress,
        },
      ],
      {cancelable: true},
    );
  }, [onPress]);

  return (
    <TouchableOpacity style={styles.logoutItem} onPress={handleLogoutPress}>
      <CustomImage style={styles.logoutIcon} source={{uri: Icons.IC_LOGOUT}} />
      <Text style={styles.logoutLabel}>{Strings.LOG_OUT}</Text>
    </TouchableOpacity>
  );
};

export default React.memo(LogoutButton);

