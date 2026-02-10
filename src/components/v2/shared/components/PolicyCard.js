import React, {useMemo, useCallback} from 'react';
import {View, Text, TouchableOpacity, Image, StyleSheet, Platform} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import getColors from '../../../../utilities/Color';
import RouteKeys from '../../../../utilities/keys/RouteKeys';
import Strings from '../../../../utilities/Strings';
import {isClaimDisabled, isValueAvailable} from '../../claims/utils/claimUtils';
import {CLAIM_FIELDS} from '../../claims/constants';

// Detail row component
const DetailRow = React.memo(({label, value, isLast}) => {
  const styles = useStyles();
  return (
    <View style={[styles.detailRow, isLast && styles.detailRowLast]}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue} numberOfLines={2}>{value}</Text>
    </View>
  );
});

// Main PolicyCard component
const PolicyCard = ({
  item,
  showArrow = false,
  navigateOnPress = false,
  disabled: disabledProp,
}) => {
  const styles = useStyles();
  const navigation = useNavigation();

  // Determine disabled state
  const isDisabled = disabledProp !== undefined ? disabledProp : isClaimDisabled(item);

  // Check eligibility
  const isEligible = item?.isEligible || item?.[CLAIM_FIELDS?.IS_ELIGIBLE];

  // Get logo URL
  const logoUrl = item?.supplierLogo || item?.insurerLogo || item?.providerLogo;
  const trimmedLogo = typeof logoUrl === 'string' ? logoUrl.trim() : '';
  const hasLogo = trimmedLogo && trimmedLogo !== '' && trimmedLogo !== 'null' && trimmedLogo !== 'undefined';

  // Get ticketDetailsId for header display
  const ticketDetails = item?.ticketDetails || [];
  const [{ ticketDetailsId = null } = {}] = ticketDetails || [];
  const hasTicketDetailsId = ticketDetailsId && isValueAvailable(String(ticketDetailsId));

  // Build details array from grid data only (ticketDetailsId shown in header)
  const details = useMemo(() => {
    const gridData = item?.grid || item?.[CLAIM_FIELDS?.GRID];
    
    if (Array.isArray(gridData) && gridData.length > 0) {
      return gridData
        .filter(gridItem => gridItem?.label && isValueAvailable(String(gridItem?.value || '')))
        .map(gridItem => ({
          label: gridItem.label,
          value: String(gridItem.value || ''),
        }));
    }
    
    return [];
  }, [item?.grid, item?.[CLAIM_FIELDS?.GRID]]);

  // Handle press
  const handlePress = useCallback(() => {
    if (navigateOnPress) {
      navigateOnPress(item)
    }
  }, [navigateOnPress, navigation, item]);

  const CardWrapper = (showArrow || navigateOnPress) ? TouchableOpacity : View;
  const wrapperProps = (showArrow || navigateOnPress) ? {
    onPress: handlePress,
    disabled: isDisabled,
    activeOpacity: 0.7,
  } : {};

  return (
    <CardWrapper
      style={[styles.card, isDisabled && styles.cardDisabled]}
      {...wrapperProps}>
      {/* Header: Badge + Logo + Arrow */}
      <View style={styles.cardHeader}>
        <View style={styles.cardHeaderLeft}>
          {/* Eligible Badge */}
          {isEligible && (
            <View style={styles.eligibleBadge}>
              <Text style={styles.eligibleBadgeText}>
                {Strings.ELIGIBLE_FOR_EXCESS_WAIVER_CAMPAIGN}
              </Text>
            </View>
          )}

          {/* Logo */}
          {hasLogo && (
            <View style={styles.logoContainer}>
              <Image
                source={{uri: trimmedLogo}}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>
          )}
        </View>

        {/* Arrow and Ticket Details ID */}
        <View style={styles.headerRight}>
          {showArrow && (
            <View style={[styles.chevronContainer, isDisabled && styles.chevronContainerDisabled]}>
              <Text style={[styles.chevronIcon, isDisabled && styles.chevronDisabled]}>›</Text>
            </View>
          )}
          {hasTicketDetailsId && (
            <View style={styles.ticketIdContainer}>
              <Text style={styles.ticketIdLabel}>Ticket ID</Text>
              <Text style={[styles.ticketIdValue, isDisabled && styles.ticketIdDisabled]}>
                {ticketDetailsId}
              </Text>
            </View>
          )}
        </View>
      </View>

      {/* Divider */}
      {details.length > 0 && <View style={styles.divider} />}

      {/* Details */}
      {details.length > 0 && (
        <View style={styles.detailsSection}>
          {details.map((detail, index) => (
            <DetailRow
              key={detail.label}
              label={detail.label}
              value={detail.value}
              isLast={index === details.length - 1}
            />
          ))}
        </View>
      )}
    </CardWrapper>
  );
};

// Styles hook
const useStyles = () => {
  const Colors = getColors();

  return useMemo(() => StyleSheet.create({
    card: {
      backgroundColor: Colors.WHITE,
      borderRadius: 12,
      padding: 12,
      marginBottom: 8,
      borderWidth: 1,
      borderColor: '#E8EDF5',
      ...Platform.select({
        ios: {
          shadowColor: '#000',
          shadowOffset: {width: 0, height: 2},
          shadowOpacity: 0.06,
          shadowRadius: 8,
        },
        android: {
          elevation: 2,
        },
      }),
    },
    cardDisabled: {
      backgroundColor: '#F8FAFC',
      borderColor: '#E2E8F0',
      opacity: 0.85,
    },
    cardHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 0,
    },
    cardHeaderLeft: {
      flex: 1,
    },
    eligibleBadge: {
      backgroundColor: '#3B82F6',
      alignSelf: 'flex-start',
      borderRadius: 6,
      marginBottom: 8,
      paddingVertical: 4,
      paddingHorizontal: 10,
      ...Platform.select({
        ios: {
          shadowColor: '#3B82F6',
          shadowOffset: {width: 0, height: 1},
          shadowOpacity: 0.15,
          shadowRadius: 3,
        },
        android: {
          elevation: 1,
        },
      }),
    },
    eligibleBadgeText: {
      fontSize: 11,
      fontWeight: '700',
      color: Colors.WHITE,
    },
    logoContainer: {
      marginTop: 2,
    },
    logo: {
      width: 80,
      height: 32,
    },
    divider: {
      height: 1,
      backgroundColor: '#F1F5F9',
      marginVertical: 8,
      marginHorizontal: -4,
    },
    detailsSection: {
      paddingTop: 0,
    },
    detailRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      paddingVertical: 4,
    },
    detailRowLast: {
      paddingBottom: 0,
    },
    detailLabel: {
      fontSize: 13,
      fontWeight: '600',
      color: '#64748B',
      minWidth: 90,
      letterSpacing: -0.2,
    },
    detailValue: {
      fontSize: 13,
      fontWeight: '700',
      color: '#0F172A',
      flex: 1,
      textAlign: 'right',
      marginLeft: 16,
      lineHeight: 18,
      letterSpacing: -0.1,
    },
    chevronContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      width: 32,
      height: 32,
      backgroundColor: '#EFF6FF',
      borderRadius: 8,
      borderWidth: 1,
      borderColor: '#DBEAFE',
      ...Platform.select({
        ios: {
          shadowColor: '#3B82F6',
          shadowOffset: {width: 0, height: 1},
          shadowOpacity: 0.08,
          shadowRadius: 3,
        },
        android: {
          elevation: 1,
        },
      }),
    },
    chevronContainerDisabled: {
      backgroundColor: '#F1F5F9',
      borderColor: '#E2E8F0',
    },
    chevronIcon: {
      fontSize: 20,
      color: '#3B82F6',
      fontWeight: '700',
      marginLeft: 2,
    },
    chevronDisabled: {
      color: '#94A3B8',
    },
    headerRight: {
      flexDirection: 'column',
      alignItems: 'flex-end',
    },
    ticketIdContainer: {
      alignItems: 'flex-end',
      justifyContent: 'flex-start',
      marginTop: 6,
    },
    ticketIdLabel: {
      fontSize: 10,
      fontWeight: '600',
      color: '#94A3B8',
      marginBottom: 2,
      letterSpacing: 0.2,
      textTransform: 'uppercase',
    },
    ticketIdValue: {
      fontSize: 12,
      fontWeight: '700',
      color: '#3B82F6',
      letterSpacing: 0.3,
    },
    ticketIdDisabled: {
      color: '#94A3B8',
    },
  }), [Colors]);
};

export default React.memo(PolicyCard);

