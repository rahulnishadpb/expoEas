import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import CircularProgress from '../../../../common/v2/circularProgress/CircularProgress';
import CustomImage from '../../../../common/v2/fields/customImage/CustomImage';
import Icons from '../../../../utilities/IconsV2';
import Strings from '../../../../utilities/Strings';
import getColors from '../../../../utilities/Color';
import styles from '../MyAccountStyle';

const Colors = getColors();

const HeaderSection = ({userCredential, onProfilePress}) => (
  <View style={styles.headerSection}>
    <View style={styles.avatarContainer}>
      {userCredential?.profileCompletionPercentage && (
        <CircularProgress
          gender={userCredential?.gender?.value}
          percent={userCredential?.profileCompletionPercentage || 0}
          circleRadius={50}
          fillColor="#119e72"
          unFilledColor="grey"
          isCenterIconVisible={true}
          isPercentageDisplay={true}
        />
      )}
    </View>
    <View style={styles.userInfoContainer}>
      {userCredential?.name?.value && (
        <Text style={styles.userName}>{userCredential.name.value}</Text>
      )}
      <TouchableOpacity onPress={onProfilePress}>
        <View style={styles.profileLinkContainer}>
          <Text style={styles.profileLinkText}>{Strings.COMPLETE_YOUR_PROFILE}</Text>
          <CustomImage
            style={styles.profileLinkIcon}
            source={{uri: Icons.IC_ARROW_FORWORD_OUTLINE}}
            fill={Colors.BLUE_D1}
          />
        </View>
      </TouchableOpacity>
    </View>
  </View>
);

export default React.memo(HeaderSection);

