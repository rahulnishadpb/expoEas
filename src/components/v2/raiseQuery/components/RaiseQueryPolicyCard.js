import React, { useMemo, memo, useCallback } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import createStyles from './style';
import LinearGradientView from '../../../../common/LinearGradientView';
import { getProductGradient, PRODUCT_GRADIENTS } from '../../../../utilities/GradientColors';
import ImageBg from '../../../../common/v2/fields/customImage/ImageBg';
import { useNavigation } from '@react-navigation/native';
import RouteKeys from '../../../../utilities/keys/RouteKeys';

// Product type mapping - extracted outside component for better performance
const PRODUCT_TYPE_MAP = {
  1: 'Car',
  2: 'Travel',
  3: 'Health',
  4: 'Investment',
  5: 'Term',
  6: 'Bike',
};

// Helper functions - extracted outside component
const getProductType = (countryProductId) => {
  return PRODUCT_TYPE_MAP[countryProductId] || null;
};

const getGradientFromCategory = (category) => {
  if (!category) return PRODUCT_GRADIENTS.DEFAULT;
  return PRODUCT_GRADIENTS[category.toUpperCase()] || PRODUCT_GRADIENTS.DEFAULT;
};

const RaiseQueryPolicyCard = ({
  item,
  renderRowData = [],
  showArrow = true,
  onPress
}) => {
  const style = useMemo(() => createStyles(), []);
  const navigation = useNavigation();


  // Get category tag gradient
  const categoryTag = useMemo(() => {
    const productType = getProductType(item?.countryProductId);
    if (productType && productType !== 'Other') {
      return getGradientFromCategory(productType);
    }
    return getProductGradient(item?.productName, item?.planName || item?.productName);
  }, [item?.countryProductId, item?.productName, item?.planName]);

  // Handle card press - navigate to detail screen
  const handleCardPress = useCallback(() => {
    if (onPress) {
      onPress(item);
    }
  }, [navigation, item]);

  // Render policy detail row
  const renderDetailRow = useCallback((detail, detailIndex) => {
    const isStatus = detail?.title?.toLowerCase() === 'status';

    return (
      <View key={detailIndex} style={style.detailRow}>
        <Text style={style.detailLabel}>{detail.title}</Text>
        <Text style={[style.detailValue, isStatus && style.statusText]}>
          {detail.value}
        </Text>
      </View>
    );
  }, [style.detailRow, style.detailLabel, style.detailValue, style.statusText]);

  // Early return if no item
  if (!item) return null;

  const logoUrl = item?.providerLogo || item?.supplierLogo;
  const providerName = item?.supplierName || item?.providerName;
  const productName = item?.productName;

  return (
    <View style={style.cardWrapper}>
      {/* Category Tag */}
      <LinearGradientView colors={categoryTag.colors} style={style.categoryTag}>
        <Text style={style.categoryTagText}>{categoryTag.label}</Text>
      </LinearGradientView>

      {/* Main Card */}
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={showArrow ? handleCardPress : null}
        style={[style.cardContainer]}>

        {/* Arrow Button - Top Right */}
        {showArrow ? <View style={style.arrowContainer}>
          <Text style={style.arrowIcon}>›</Text>
        </View> : null}

        {/* Policy Title */}
        <Text style={style.policyTitleText} numberOfLines={2}>
          {productName || ''}
        </Text>

        {/* Logo and Details Container */}
        <View style={style.logoDetailsRow}>
          {/* Provider Logo Section */}
          <View style={style.providerSection}>
            <ImageBg
              logoUrl={logoUrl}
              logoSkeletonStyle={style.logoSkeleton}
              imageLogoStyle={style.providerLogo}
            />
          </View>

          {/* Details Section */}
          <View style={style.detailsSection}>
            {/* Provider Name */}
            <Text style={style.providerNameText} numberOfLines={1}>
              {providerName || ''}
            </Text>

            {/* Policy Details */}
            {renderRowData?.length > 0 && (
              <View>
                {renderRowData.map(renderDetailRow)}
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

RaiseQueryPolicyCard.displayName = 'RaiseQueryPolicyCard';

export default memo(RaiseQueryPolicyCard);
