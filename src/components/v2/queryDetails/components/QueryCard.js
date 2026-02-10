import React from 'react';
import {View, Text, Image} from 'react-native';
import LinearGradientView from '../../../../common/LinearGradientView';
import {
  getQueryIssue,
  getPlanName,
  getTicketId,
  getQueryStatus,
  getProviderLogo,
} from '../utils/queryDetailsUtils';
import Strings from '../../../../utilities/Strings';
import ImageBg from '../../../../common/v2/fields/customImage/ImageBg';

export const QueryCard = ({queryDetailsData, categoryTag, style}) => {
  const issue = getQueryIssue(queryDetailsData);
  const planName = getPlanName(queryDetailsData);
  const ticketId = getTicketId(queryDetailsData);
  const status = getQueryStatus(queryDetailsData, Strings.PENDING);
  const providerLogo = getProviderLogo(queryDetailsData);

  const logoUrl = (queryDetailsData?.supplierLogo || queryDetailsData?.providerLogo || queryDetailsData?.insurerLogo);

  return (
    <View style={style.cardWrapper}>
      <LinearGradientView colors={categoryTag.colors} style={style.categoryBadge}>
        <Text style={style.categoryBadgeText}>{categoryTag.label}</Text>
      </LinearGradientView>

      <View style={style.mainQueryCard}>
        <Text style={style.queryTitle}>
          {issue || Strings.QUERY_DETAILS}
        </Text>

        <View style={style.queryCardContent}>
          {providerLogo && (
             <View style={style.providerSection}>
             <ImageBg logoUrl={logoUrl} logoSkeletonStyle={style.logoSkeleton} imageLogoStyle={style.providerLogo} />
           </View>
          )}

          <View style={style.detailsSection}>
            <View style={style.detailsContent}>
              {planName && (
                <Text style={style.planNameText}>{planName}</Text>
              )}
              {ticketId && (
                <Text style={style.ticketIdText}>
                  {Strings.TICKET_ID} {ticketId}
                </Text>
              )}
              {status && (
                <View style={style.statusButtonContainer}>
                  <Text style={style.statusButtonText}>{status}</Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

