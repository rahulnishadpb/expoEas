import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import CustomImage from '../../../common/v2/fields/customImage/CustomImage';

const PlanItem = React.memo(({ plan, index, onRemove, styles }) => {
  const limit = plan.limits && plan.limits.length > 0 ? plan.limits[0] : null;

  if (!plan) {
    return null;
  }

  return (
    <View style={styles.planItemContainer}>
      <LinearGradient
        colors={['#ecf3fe', '#ffffff']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.planItemGradient}
      >
        <View style={styles.planItemInner}>
          {plan.providerLogo && (
            <View style={styles.brandLogo}>
              <Image
                source={{ uri: plan.providerLogo }}
                style={styles.brandLogoImage}
                resizeMode="contain"
                onError={() => console.log('Image load error for:', plan.providerLogo)}
              />
            </View>
          )}
          <View style={styles.brandCardInfo}>
            {plan.planName && (
              <Text style={styles.brandTitle} numberOfLines={1}>
                {plan.planName}
              </Text>
            )}
            {plan.providerName && (
              <Text style={styles.brandSubTitle} numberOfLines={1}>
                {plan.providerName}
              </Text>
            )}
            {limit && (
              <>
                {limit.name && (
                  <Text style={styles.brandSubTitle} numberOfLines={1}>
                    {limit.name}
                  </Text>
                )}
                {limit.value && (
                  <Text style={styles.brandNumberTitle} numberOfLines={1}>
                    {limit.value}
                  </Text>
                )}
              </>
            )}
          </View>
          {onRemove && (
            <TouchableOpacity
              style={styles.removeButton}
              onPress={() => onRemove(plan)}
              activeOpacity={0.7}
            >
              <CustomImage
                style={styles.removeIcon}
                source={{ uri: 'https://cdn.policybazaar.ae/pbuae/images/dark-icon-close.svg' }}
              />
            </TouchableOpacity>
          )}
        </View>
      </LinearGradient>
    </View>
  );
});

PlanItem.displayName = 'PlanItem';

export default PlanItem;

