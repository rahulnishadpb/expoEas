import React, {useMemo, useState, useEffect} from 'react';
import {View, Text, TouchableOpacity, Image} from 'react-native';
import createStyles from './style';
import LinearGradientView from '../../../../common/LinearGradientView';
import {getProductGradient} from '../../../../utilities/GradientColors';
import ImageBg from '../../../../common/v2/fields/customImage/ImageBg';
import {getTicketId} from '../../queryDetails/utils/queryDetailsUtils';
import Strings from '../../../../utilities/Strings';

const QueryListingCard = ({
  item,
  status,
  onViewHandler = value => value,
  cardStatus,
  renderRowData = [],
  getValue = value => value,
  isViewHandlerEnable = true,
  isCircularCheckBox = false,
  from = null,
  value = null,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);

  const logoUrl = (item?.supplierLogo || item?.providerLogo || item?.insurerLogo);

  const categoryTag = getProductGradient(item?.productName, item?.issueName);
  const ticketId = getTicketId(item);

  return (
    <View style={style.cardWrapper}>
      <LinearGradientView
        colors={categoryTag.colors}
        style={style.categoryTag}>
        <Text style={style.categoryTagText}>{categoryTag.label}</Text>
      </LinearGradientView>
      <TouchableOpacity
        onPress={() => {
          isViewHandlerEnable && onViewHandler(item);
        }}
        style={style.cardContainer}>
        <Text style={style.issueNameText}>{item.issueName}</Text>
        <View style={style.logoDetailsRow}>
          <View style={style.providerSection}>
            <ImageBg logoUrl={logoUrl} logoSkeletonStyle={style.logoSkeleton} imageLogoStyle={style.providerLogo} />
          </View>
          <View style={style.detailsSection}>
            <View style={style.planNameRow}>
              <Text style={style.planNameText}>
                {item.productName}
              </Text>
              <View style={style.chevronContainer}>
                <Text style={style.chevronIcon}>›</Text>
              </View>
            </View>
            {ticketId && (
              <Text style={style.ticketIdText}>
                {Strings.TICKET_ID} {ticketId}
              </Text>
            )}
            <View style={style.statusButtonContainer}>
              <Text style={style.statusButtonText}>{item.ticketStatus}</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default QueryListingCard;
