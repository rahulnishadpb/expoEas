import React, {memo} from 'react';
import {View, Text, TouchableOpacity, ActivityIndicator} from 'react-native';
import ImageBg from '../../../../common/v2/fields/customImage/ImageBg';
import Strings from '../../../../utilities/Strings';

/**
 * Transaction header component with logo and plan name
 */
const TransactionHeader = ({
  logoUrl,
  displayName,
  policyUrl,
  isLoader,
  onSeePolicyPress,
  headerStyle,
  style,
  Colors,
}) => {
  return (
    <View style={headerStyle}>
      <View style={style.logoContainer}>
        <ImageBg
          logoUrl={logoUrl}
          logoSkeletonStyle={style.logoSkeleton}
          imageLogoStyle={style.logoImage}
        />
      </View>
      <View style={style.headerInfo}>
        <Text style={style.planName} numberOfLines={2}>
          {displayName}
        </Text>
        {policyUrl && (
          <TouchableOpacity
            style={style.seePolicyButton}
            onPress={onSeePolicyPress}
            disabled={isLoader}>
            {isLoader ? (
              <ActivityIndicator size="small" color={Colors.BLUE_D1} />
            ) : (
              <>
                <Text style={style.seePolicyText}>{Strings.SEE_POLICY}</Text>
                <Text style={style.seePolicyChevron}>›</Text>
              </>
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default memo(TransactionHeader);

