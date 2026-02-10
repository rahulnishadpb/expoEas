import React from 'react';
import {View, Text, TouchableOpacity, Image} from 'react-native';
import {SvgUri} from 'react-native-svg';
import Strings from '../../../../../utilities/Strings';
import Icons from '../../../../../utilities/IconsV2';

const MobileRow = ({
  mobile,
  index,
  mobileNumbersLength,
  onOpenPrimaryModal,
  onOpenDeleteModal,
  styles,
}) => {
  const canDelete = mobileNumbersLength > 1 && !mobile.isPrimary;
  // Remove +971 prefix from displayed number
  const displayNumber =
    mobile.value?.replace(/^\+971[-\s]?/, '') || mobile.value;

  return (
    <View style={styles.mobileRowContainer}>
      <View style={styles.rowWithDeleteIcon}>
        <View style={[styles.inputCard, styles.inputCardFlex]}>
          <View style={styles.mobileNumberContainer}>
            <Image
              source={Icons.IC_FLAG_UNITED_ARAB}
              style={styles.flagIcon}
            />
            <Text style={styles.countryCodeDisabled}>+971</Text>
            <View style={styles.numberDivider} />
            <Text style={styles.mobileNumberText}>{displayNumber}</Text>
          </View>
          <View style={styles.rowActions}>
            {mobile.isPrimary ? (
              <View style={styles.primaryButton}>
                <Text style={styles.primaryButtonText}>{Strings.PRIMARY}</Text>
              </View>
            ) : (
              <TouchableOpacity
                style={styles.setPrimaryButton}
                onPress={() => onOpenPrimaryModal('mobile', index)}>
                <Text style={styles.setPrimaryButtonText}>
                  {Strings.SET_PRIMARY}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
        {canDelete && (
          <TouchableOpacity
            style={styles.deleteButtonOutside}
            onPress={() => onOpenDeleteModal('mobile', index)}
            activeOpacity={0.7}>
            <View style={styles.deleteIconContainer}>
              <SvgUri width={20} height={20} uri={Icons.IC_TRASH} />
            </View>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default React.memo(MobileRow);

