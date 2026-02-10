import React, {memo} from 'react';
import {View} from 'react-native';
import ImageBg from '../../../../../common/v2/fields/customImage/ImageBg';

/**
 * Provider logo component for payment history card
 * @param {Object} props
 * @param {string} props.logoUrl - URL of the provider logo
 * @param {Object} props.style - Style object containing logo styles
 */
const ProviderLogo = ({logoUrl, style}) => {
  return (
    <View style={style.providerSection}>
      <ImageBg
        logoUrl={logoUrl}
        logoSkeletonStyle={style.logoSkeleton}
        imageLogoStyle={style.providerLogo}
      />
    </View>
  );
};

export default memo(ProviderLogo);

