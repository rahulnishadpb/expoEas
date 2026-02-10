import React, {useMemo} from 'react';
import {View, Text} from 'react-native';
import LinearGradientView from '../../../../common/LinearGradientView';
import {getPolicyNumber, getPlanName, getExpiryMessage} from '../utils/policyDetailsUtils';
import ImageBg from '../../../../common/v2/fields/customImage/ImageBg';
import createStyles from './style';

export const PolicyCard = ({policyDetailsData, categoryTag, policyEndDate}) => {
  const style = useMemo(() => createStyles(), []);
  const items = policyDetailsData?.policyDetails?.items || [];
  const policyNumber = getPolicyNumber(items);
  const planName = getPlanName(items);
  const expiryMessage = getExpiryMessage(policyEndDate);
  // Logo can be at multiple nested levels
  const logoUrl =
    policyDetailsData?.policyDetails?.supplierLogo ||
    policyDetailsData?.policyDetails?.providerLogo ||
    policyDetailsData?.policyDetails?.insurerLogo ||
    policyDetailsData?.supplierLogo ||
    policyDetailsData?.providerLogo ||
    policyDetailsData?.insurerLogo;

  return (
    <View style={style.policyCardWrapper}>
      <LinearGradientView colors={categoryTag.colors} style={style.categoryTag}>
        <Text style={style.categoryTagText}>{categoryTag.label}</Text>
      </LinearGradientView>
      <View style={style.policyCard}>
        <View style={style.mainContentRow}>
          <View style={style.providerSection}>
            {logoUrl && (
             <ImageBg logoUrl={logoUrl} logoSkeletonStyle={style.logoSkeleton} imageLogoStyle={style.providerLogo} />
            )}
          </View>
          <View style={style.detailsColumn}>
            {policyNumber && <Text style={style.detailText}>{policyNumber}</Text>}
            {planName && <Text style={style.detailText}>{planName}</Text>}
            {expiryMessage && (
              <View style={style.expiryContainer}>
                <Text style={style.expiryText}>{expiryMessage}</Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </View>
  );
};

