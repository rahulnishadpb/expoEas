import { useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import RouteKeys from '../../../../utilities/keys/RouteKeys';
import { QUERY_ISSUE_TYPES } from '../../queries/constants';
import URLUtils from '../../../../utilities/URLUtils';
import AppNav from '../../../../config/AppNav';

export const useGenericNavigation = (type) => {
  const navigation = useNavigation();

  const onViewHandler = useCallback((item) => {
    if (type === 'policies') {
      navigation.navigate(RouteKeys.POLICY_DETAILS, {
        pbMatrixLeadId: item.pbMatrixLeadId,
        policyEndDate: item.policyEndDate,
        countryProductId: item.countryProductId,
      });
    } else if (type === 'recentSearch') {
      // For recent search, handle deep linking
      if (item.url) {
        URLUtils.validateDeepLinkingRedirection(navigation, AppNav, item.url, false, true);
      }
    } else if (type === 'payments') {
      // Payments don't have a detail view navigation, but this is here for consistency
      // Individual payment cards handle their own view transaction logic
    } else if (type === 'raiseQuery') {
      navigation.navigate(RouteKeys.RAISE_QUERY_DETAIL, {
        item,
      });
    } else if (type === 'advisor') {
      // const {item, productName} = params;
      navigation.navigate(RouteKeys.ADVISOR_DETAILS, {
        item: item?.item,
        productName: item?.productName,
      });
    } else if (type === 'claims') {
      navigation.navigate(RouteKeys.CLAIM_DETAILS, { item });
    } else {
      // For queries
      const {
        ticketDetailsId,
        refObjectId,
      } = item;

      console.log('item1111', item, item.issueName);
      if (item?.issueName === QUERY_ISSUE_TYPES.CLAIMS_AND_REIMBURSEMENT) {
        navigation.navigate(RouteKeys.CLAIM_DETAILS, {
          item: {
            ...item,
            ticketDetails: [
              {
                ticketDetailsId,
                refObjectId,
              },
            ],
            grid: [{ label: "Plan", value: item.planName },
            { label: "Vehicle", value: item?.vehicle },
            { label: "Premium", value: item?.totalPremium },
            { label: "Status", value: item?.ticketStatus }],
          },
        });
      } else {
        navigation.navigate(RouteKeys.QUERY_DETAILS_V2, {
          refObjectId: refObjectId,
          ticketDetailsId: ticketDetailsId,
        });
      }
    }
  }, [navigation, type]);

  const onRaiseQueryHandler = useCallback(() => {
    navigation.navigate(RouteKeys.RAISE_QUERY);
  }, [navigation]);

  const onTalkToExpertHandler = useCallback(() => {
    navigation.navigate(RouteKeys.TALK_TO_EXPERT);
  }, [navigation]);

  return {
    onViewHandler,
    onRaiseQueryHandler,
    onTalkToExpertHandler,
  };
};
