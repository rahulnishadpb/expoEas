import React, {useMemo} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native';
import moment from 'moment';
import {useSelector} from 'react-redux';
import Icons from '../../../../utilities/IconsV2';
import createStyles from './style';
import LinearGradientView from '../../../../common/LinearGradientView';
import {getProductGradient, PRODUCT_GRADIENTS} from '../../../../utilities/GradientColors';
import ImageBg from '../../../../common/v2/fields/customImage/ImageBg';


const PolicyStatusCardV3 = ({
  item,
  onViewHandler = () => {},
}) => {
  const style = useMemo(() => createStyles(), []);

  const logoUrl = (item?.supplierLogo || item?.providerLogo || item?.insurerLogo);

  // Calculate days until expiry
  const getExpiryInfo = (endDate) => {
    const today = moment();
    const expiryDate = moment(endDate);
    const daysUntilExpiry = expiryDate.diff(today, 'days');

    if (daysUntilExpiry <= 0) {
      return {
        text: 'Expired',
        isUrgent: true,
        color: '#EF4444',
        bgColor: '#FEE2E2',
      };
    } else if (daysUntilExpiry <= 30) {
      return {
        text: `Your plan is Expiring in ${daysUntilExpiry} days`,
        isUrgent: true,
        color: '#EF4444',
        bgColor: '#FEE2E2',
      };
    } else {
      return {
        text: `Expires on ${expiryDate.format('Do MMM.YYYY')}`,
        isUrgent: false,
        color: '#6B7280',
        bgColor: '#F3F4F6',
      };
    }
  };

  const expiryInfo = getExpiryInfo(item.policyEndDate);

  // Helper function to get gradient directly from category
  const getGradientFromCategory = (category) => {
    const categoryUpper = category?.toUpperCase();
    return PRODUCT_GRADIENTS[categoryUpper] || PRODUCT_GRADIENTS.DEFAULT;
  };

  // Get gradient colors for category tag - use productType (derived from countryProductId) as source of truth
  const categoryTag = useMemo(() => {
    if (item.productType && item.productType !== 'Other') {
      return getGradientFromCategory(item.productType);
    }
    // Fallback to API data if productType is not available
    return getProductGradient(item?.productName, item?.planName);
  }, [item.productType, item.productName, item.planName]);

  return (
    <View style={style.cardWrapper}>
      <LinearGradientView
        colors={categoryTag.colors}
        style={style.categoryTag}>
        <Text style={style.categoryTagText}>{categoryTag.label}</Text>
      </LinearGradientView>
      <TouchableOpacity
        style={style.cardContainer}
        onPress={() => onViewHandler(item)}
        activeOpacity={0.8}
      >
        {/* Policy Name */}
        <Text style={style.policyName}>{item.planName || item.productName}</Text>

        {/* Main Content Row */}
        <View style={style.mainContentRow}>
          {/* Left Side - Provider Logo */}
          <View style={style.providerSection}>
            <ImageBg logoUrl={logoUrl} logoSkeletonStyle={style.logoSkeleton} imageLogoStyle={style.providerLogo} />
          </View>

          {/* Right Side - Policy Details */}
          <View style={style.detailsColumn}>
            {item.vehicle && (
              <Text style={style.detailText}>Vehicle: {item.vehicle}</Text>
            )}
            {item.cover && (
              <View style={style.coverRow}>
                <Text style={style.detailText}>Cover: {item.cover}</Text>
                <View style={style.coverArrowContainer}>
                  <Image
                    source={Icons.IC_BLUERIGHT_CHEVRON}
                    style={style.coverArrowImage}
                    resizeMode="contain"
                  />
                </View>
              </View>
            )}
            <Text style={style.detailText}>
              Premium: {item.premium}
            </Text>

            {/* Expiry Warning/Info */}
            <View style={[style.expiryContainer, { backgroundColor: expiryInfo.bgColor }]}>
              <Text style={[style.expiryText, { color: expiryInfo.color }]}>
                {expiryInfo.text}
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default React.memo(PolicyStatusCardV3);
