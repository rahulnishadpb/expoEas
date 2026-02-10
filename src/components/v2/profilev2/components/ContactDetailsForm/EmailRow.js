import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {SvgUri} from 'react-native-svg';
import Strings from '../../../../../utilities/Strings';
import Icons from '../../../../../utilities/IconsV2';

const EmailRow = ({
  email,
  index,
  emailsLength,
  onOpenPrimaryModal,
  onOpenDeleteModal,
  styles,
}) => {
  const canDelete = emailsLength > 1 && !email.isPrimary;

  return (
    <View style={styles.emailRowContainer}>
      <View style={styles.rowWithDeleteIcon}>
        <View style={[styles.emailCard, styles.inputCardFlex]}>
          <Text style={styles.maskedInputText}>{email.value}</Text>
          <View style={styles.rowActions}>
            {email.isPrimary ? (
              <View style={styles.primaryButton}>
                <Text style={styles.primaryButtonText}>{Strings.PRIMARY}</Text>
              </View>
            ) : (
              <TouchableOpacity
                style={styles.setPrimaryButton}
                onPress={() => onOpenPrimaryModal('email', index)}>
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
            onPress={() => onOpenDeleteModal('email', index)}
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

export default React.memo(EmailRow);

