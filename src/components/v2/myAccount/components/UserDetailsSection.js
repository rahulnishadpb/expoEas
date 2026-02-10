import React from 'react';
import {View, Text} from 'react-native';
import {SvgUri} from 'react-native-svg';
import CustomImage from '../../../../common/v2/fields/customImage/CustomImage';
import Icons from '../../../../utilities/IconsV2';
import MiscUtils from '../../../../utilities/MiscUtils';
import {Nationality_NAME_IMAGE_ID} from '../../../../utilities/Constants';
import styles from '../MyAccountStyle';

const UserDetailsSection = ({userCredential}) => {
  if (!userCredential) return null;

  return (
    <View style={styles.userDetailsSection}>
      {userCredential?.dateOfBirth?.value && (
        <View style={styles.detailRow}>
          <CustomImage
            style={styles.detailIcon}
            source={{uri: Icons.IC_CAKE}}
            resizeMode="contain"
          />
          <Text style={styles.detailText}>{userCredential.dateOfBirth.value}</Text>
        </View>
      )}

      {userCredential?.nationality?.value && (
        <View style={styles.detailRow}>
          <SvgUri
            width={30}
            height={30}
            style={styles.detailIcon}
            uri={Nationality_NAME_IMAGE_ID[userCredential.nationality.value]?.img}
          />
          <Text style={styles.detailText}>
            {Nationality_NAME_IMAGE_ID[userCredential.nationality.value]?.name || 'Emirati'}
          </Text>
        </View>
      )}

      {userCredential?.primaryMobileNumber?.value && (
        <View style={styles.detailRow}>
          <CustomImage
            style={styles.detailIcon}
            source={{uri: Icons.IC_CALL}}
            resizeMode="contain"
          />
          <Text style={styles.detailText}>
            +971-{MiscUtils.maskInfo(userCredential.primaryMobileNumber.value.split('+971-')[1])}
          </Text>
        </View>
      )}

      {userCredential?.primaryEmail?.value && (
        <View style={styles.detailRow}>
          <CustomImage
            style={styles.detailIcon}
            source={{uri: Icons.IC_EMAIL}}
            resizeMode="contain"
          />
          <Text style={styles.detailText}>
            {MiscUtils.maskInfo(userCredential.primaryEmail.value, 'email')}
          </Text>
        </View>
      )}
    </View>
  );
};

export default React.memo(UserDetailsSection);

